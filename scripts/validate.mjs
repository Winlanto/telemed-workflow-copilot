// @ts-check

import {
  existsSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
} from "node:fs";
import { dirname, isAbsolute, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const promptPath = join(root, "prompts", "system-prompt.md");
const maxUTF16Length = 8000;
const targetUTF16Length = 7850;
const IgnoredDirectories = new Set([".git", "node_modules"]);

/** @type {string[]} */
const errors = [];
/** @type {string[]} */
const warnings = [];

const GENERIC_PII_PATTERNS = [
  {
    name: "Email address",
    regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
  },
  { name: "IBAN", regex: /\b[a-z]{2}\d{2}(?:\s*[a-z0-9]){11,30}\b/i },
  { name: "Phone number", regex: /\+\d{1,3}[\s-]?\d{3,4}[\s-]?\d{3,4}/ },
];

/**
 * Validate system-prompt.md encoding, line endings, and UTF-16 budget.
 */
function validateSystemPrompt() {
  if (!existsSync(promptPath)) {
    errors.push("System prompt file not found: prompts/system-prompt.md");
  } else {
    const promptContent = readFileSync(promptPath, "utf-8");
    const promptLength = promptContent.length;
    console.log(
      `System prompt UTF-16 length: ${promptLength} / ${maxUTF16Length}`,
    );
    if (promptLength > maxUTF16Length) {
      errors.push(
        `System prompt is too long: ${promptLength} characters (max: ${maxUTF16Length})`,
      );
    } else if (promptLength > targetUTF16Length) {
      warnings.push(
        `System prompt exceeds target budget: ${promptLength} / ${targetUTF16Length} characters (leaves less than 150 UTF-16 buffer)`,
      );
    }
    if (promptContent.includes("\uFFFD")) {
      errors.push(
        "Invalid replacement character (U+FFFD) found in system-prompt.md",
      );
    }
    if (promptContent.includes("\uFEFF")) {
      errors.push("Unexpected UTF-8 BOM found in system-prompt.md");
    }
    if (promptContent.includes("\r")) {
      warnings.push(
        "CRLF line endings detected in system-prompt.md (switch to LF to avoid counting extra \\r characters)",
      );
    }
    if (promptContent.includes("\t")) {
      errors.push("Tab characters found in system-prompt.md");
    }
    if (promptContent.includes("\u0000")) {
      errors.push("Null characters found in system-prompt.md");
    }
  }
}

/**
 * Recursively walk the directory tree (excluding .git and node_modules) and return a list of file paths.
 * @param {string} dir
 * @returns {string[]}
 */
function walk(dir) {
  /** @type {string[]} */
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (IgnoredDirectories.has(entry.name)) continue;
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    } else {
      errors.push(
        `Skipping unscanned file type: ${relative(root, fullPath).replaceAll("\\", "/")}`,
      );
    }
  }
  return files;
}

/**
 * Scan repository files for generic PII patterns (email, IBAN, phone numbers).
 * @param {string[]} files
 * @param {Set<string>} blockedPaths
 */
function scanGenericPii(files, blockedPaths) {
  for (const filePath of files) {
    const relPath = relative(root, filePath).replaceAll("\\", "/");
    if (relPath === "scripts/validate.mjs") continue;

    const content = readFileSync(filePath, "utf-8")
      .normalize("NFKC")
      .replace(/\s+/g, " ");
    for (const pattern of GENERIC_PII_PATTERNS) {
      if (pattern.regex.test(content)) {
        errors.push(
          blockedPaths.has(relPath)
            ? `Potential ${pattern.name} pattern detected in a repository file`
            : `Potential ${pattern.name} pattern detected in ${relPath}`,
        );
      }
    }
  }
}

/**
 * Fail-closed scan of repository files against an external private denylist.
 * @param {string[]} files
 * @returns {Set<string>} Repository paths that matched a blocked term.
 */
function scanDenylist(files) {
  const allowNoDenylist = process.argv.includes("--allow-no-denylist");
  const denylistFlagIndex = process.argv.indexOf("--denylist");
  const rawDenylistArg =
    denylistFlagIndex !== -1 ? process.argv[denylistFlagIndex + 1] : undefined;
  const denylistPath =
    rawDenylistArg && !rawDenylistArg.startsWith("-")
      ? rawDenylistArg
      : undefined;

  if (!denylistPath) {
    if (!allowNoDenylist) {
      errors.push(
        "Missing --denylist <path> (fail-closed; pass --allow-no-denylist only for structural checks)",
      );
    } else {
      warnings.push("Skipping denylist scan (--allow-no-denylist passed)");
    }
    return new Set();
  }

  /** @type {string} */
  let resolvedDenylist;
  try {
    resolvedDenylist = realpathSync(denylistPath);
    if (!statSync(resolvedDenylist).isFile()) {
      errors.push("Unable to read denylist file");
      return new Set();
    }
  } catch {
    errors.push(
      existsSync(denylistPath)
        ? "Unable to read denylist file"
        : "Denylist file not found",
    );
    return new Set();
  }

  const relDenylist = relative(realpathSync(root), resolvedDenylist);
  const isOutsideRepo =
    relDenylist === ".." ||
    relDenylist.startsWith(`..${sep}`) ||
    isAbsolute(relDenylist);
  if (!isOutsideRepo) {
    errors.push(
      "Denylist file must be located outside the repository root",
    );
    return new Set();
  }

  /** @type {string} */
  let denylistContent;
  try {
    denylistContent = readFileSync(resolvedDenylist, "utf-8");
  } catch {
    errors.push("Unable to read denylist file");
    return new Set();
  }

  const blockedTerms = denylistContent
    .split(/\r?\n/)
    .map((line) =>
      line.normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase(),
    )
    .filter((line) => line.length > 0 && !line.startsWith("#"));

  if (blockedTerms.length === 0) {
    errors.push(
      "Denylist file is empty or contains only comments",
    );
    return new Set();
  }

  const blockedPaths = new Set();
  for (const filePath of files) {
    const relPath = relative(root, filePath).replaceAll("\\", "/");
    const normalizedPath = relPath
      .normalize("NFKC")
      .replace(/\s+/g, " ")
      .toLowerCase();
    const pathMatches = blockedTerms.map((term) =>
      normalizedPath.includes(term),
    );
    const hasPathMatch = pathMatches.some(Boolean);
    const normalizedContent = readFileSync(filePath, "utf-8")
      .normalize("NFKC")
      .replace(/\s+/g, " ")
      .toLowerCase();

    blockedTerms.forEach((term, index) => {
      if (pathMatches[index]) {
        blockedPaths.add(relPath);
        errors.push(
          `Blocked term match in a repository file path (rule #${index + 1}, length: ${term.length})`,
        );
      }
      if (normalizedContent.includes(term)) {
        const message = hasPathMatch
          ? `Blocked term match in repository file content (rule #${index + 1}, length: ${term.length})`
          : `Blocked term match in ${relPath} (rule #${index + 1}, length: ${term.length})`;
        errors.push(message);
      }
    });
  }

  console.log(
    `Scanned ${files.length} files against ${blockedTerms.length} denylist rules.`,
  );
  return blockedPaths;
}

validateSystemPrompt();
const repoFiles = walk(root);

const blockedPaths = scanDenylist(repoFiles);
scanGenericPii(repoFiles, blockedPaths);

if (blockedPaths.size === 0) {
  // Log all files in the repository, excluding .git and node_modules
  console.log(
    `Validating ${repoFiles.length} files in the repository:\n${repoFiles
      .map((f) => `  - ${relative(root, f).replaceAll("\\", "/")}`)
      .join("\n")}`,
  );
}

if (warnings.length > 0) {
  console.warn("\nWarnings:");
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error("\nErrors:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exitCode = 1;
} else {
  console.log("\nValidation passed.");
}
