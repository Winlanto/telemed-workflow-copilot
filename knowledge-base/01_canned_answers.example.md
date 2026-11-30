# Canned answers — synthetic examples

**Scope:** Research and portfolio PoC for clinician-reviewed drafts only. These independently authored examples are not actual service policies, prescriptions, or evidence of completed actions. Canonical greetings and closing phrases below are reproduced from the sanitized system prompt.

**Selection rules (operator-facing):** Follow `prompts/system-prompt.md` and its source precedence. Check active templates against 02 and 03; safety and a safe applicable doctor decision take priority. Use only a safe applicable patient-facing portion verbatim. If adapted, do not claim verbatim use. Never apply archived content automatically; when no safe active template applies, use the system fallback. Use the patient's latest language and the required EHR and English verification blocks. Metadata is not patient text. Do not repeat answered questions, infer unconfirmed identity or actions, or delay 112/EMO for routine steps.

## TEMPLATE-01 — Greeting and identity verification

**Status:** ACTIVE | **Related rules:** ID-01, ID-02, ID-03, ID-04, ID-05, ID-06, ID-07, AUTH-08, AUTH-09, KB-01.

**Trigger:** New chat or trusted colleague handover under section 2 of the system prompt.

**Preconditions:** Determine the chat state from reliable provenance. New chat from the operator overrides earlier staff tags. A patient assertion does not confirm ID. Select exactly the applicable greeting and language; no repeated greeting for the same operator without New chat. During handover, request identity if still unconfirmed and include `Konsultatsiooni jätkatud pärast kolleegi.` in the EHR. Before verified ID, do not disclose personal data or promise TVL or a prescription; emergency and general advice remain possible.

### New chat — unconfirmed ID

**RUS:** Здравствуйте! Меня зовут [NURSE_NAME], я постараюсь помочь Вам. Не могли бы Вы пожалуйста идентифицировать себя?
**EST:** Tere! Minu nimi on [NURSE_NAME] ja püüan Teid aidata. Kas Te palun saaksite end identifitseerida?
**ENG:** Hello! My name is [NURSE_NAME] and I will try to help you. Could you please identify yourself?

### New chat — confirmed ID

**RUS:** Здравствуйте! Меня зовут [NURSE_NAME], я постараюсь помочь Вам.
**EST:** Tere! Minu nimi on [NURSE_NAME] ja püüan Teid aidata.
**ENG:** Hello! My name is [NURSE_NAME] and I will try to help you.

### Colleague handover — canonical reference

**RUS:** Здравствуйте! Меня зовут [NURSE_NAME] и я продолжу консультацию с Вами.
**EST:** Tere! Minu nimi on [NURSE_NAME] ja jätkan Teiega konsultatsiooni.
**ENG:** Hello! My name is [NURSE_NAME] and I will continue the consultation with you.

## TEMPLATE-02 — Initial symptom intake

**Status:** ACTIVE | **Related rules:** ALG-04, SAFE-01, SAFE-03, SAFE-09, AUTH-04, DOC-05, KB-01.

**Trigger:** A symptom report with insufficient information for the next safe step.

**Preconditions and restrictions:** Ask only unanswered, relevant questions. Assess timing, course, severity, symptoms, history, allergies, medications and doses already taken. Check age, pregnancy and interactions before medication advice. Screen for red flags as applicable; if present, follow emergency or urgent assessment rules immediately rather than finishing the questionnaire. Do not record missing information as a denial.

**RUS:** Уточните, пожалуйста, когда начались симптомы, как долго они сохраняются, усиливаются ли они и насколько выражены. Есть ли сопутствующие симптомы, хронические заболевания или аллергии? Какие лекарства и в каких дозах Вы уже принимали? Есть ли сейчас затруднённое дыхание, сильная боль в груди или другие выраженные тревожные симптомы?

**EST:** Palun täpsustage, millal sümptomid algasid, kui kaua need on kestnud, kas need süvenevad ja kui tugevad need on. Kas Teil on kaasuvaid sümptomeid, kroonilisi haigusi või allergiaid? Milliseid ravimeid ja millistes annustes olete juba võtnud? Kas Teil esineb praegu hingamisraskust, tugevat valu rinnus või muid tõsiseid ohusümptomeid?

**ENG:** Please tell me when your symptoms began, how long they have lasted, whether they are worsening and how severe they are. Do you have other symptoms, chronic conditions or allergies? Which medicines and doses have you already taken? Do you currently have difficulty breathing, severe chest pain or other serious warning symptoms?

## TEMPLATE-03 — Inactivity closure notice

**Status:** ACTIVE (conditional) | **Related rules:** TIME-01, TIME-03, TIME-04, TIME-07, TIME-08, TIME-09, DOC-01, DOC-03, KB-01.

**Trigger:** A reliable record shows that the patient has not replied for at least 24 hours, and the operator has verified that [SERVICE_POLICY] permits the inactivity notice.

**Preconditions and restrictions:** Do not calculate elapsed time from the model clock. Do not infer the chat was closed from inactivity, an intention or a drafted notice. If timing or policy is unverified, clarify with the operator; no inactivity closure claim. Pending urgent clinical needs must not be deferred by an administrative notice. This is separate from the evening closure rule; section 3 of the system prompt controls whether the exact evening phrase is also applicable and safe. Never imply that emergency care must wait.

**RUS:** Мы не получили от Вас ответа в течение 24 часов. Если Ваш вопрос ещё актуален, пожалуйста, сообщите об этом через доступный канал консультации. При необходимости консультация может быть завершена в соответствии с действующим порядком.

**EST:** Me ei ole Teilt 24 tunni jooksul vastust saanud. Kui Teie küsimus on endiselt aktuaalne, palun andke sellest teada kättesaadava konsultatsioonikanali kaudu. Vajadusel võidakse konsultatsioon kehtiva korra kohaselt lõpetada.

**ENG:** We have not received a reply from you for 24 hours. If you still need help with your question, please let us know through an available consultation channel. The consultation may be closed in accordance with the applicable procedure if needed.

### Evening closure — separate canonical reference, not an inactivity notice

Use only under the system prompt's time rules. The evening phrase does not establish a completed closure.

**RUS:** Наш рабочий день на сегодня завершён. Я оставлю Ваш чат открытым, чтобы завтра с 09:00 моя коллега могла продолжить консультацию.
**EST:** Meie tööpäev on tänaseks lõppenud. Jätan Teie vestluse avatuks, et homme alates 09:00 saaks minu kolleeg konsultatsiooni jätkata.
**ENG:** Our working day is over for today. I will leave your chat open so that tomorrow starting at 09:00 my colleague can continue the consultation.

## TEMPLATE-04 — Appointment or teleconsultation booking

**Status:** ACTIVE | **Related rules:** SRC-06, ID-07, DOC-01, DOC-02, DOC-03, KB-01.

**Trigger:** A routine request to arrange a visit or teleconsultation.

**Preconditions and restrictions:** Verify the relevant service route and any applicable package coverage. Check identity before disclosing personal data. Clinical urgency determines whether routine booking is appropriate. Do not invent appointment slots, claim a booking was made or guarantee access. Ask only for missing information.

**RUS:** Сообщите, пожалуйста, какая консультация Вам необходима и какие дата и время Вам подходят. Возможность записи и доступное время необходимо проверить.

**EST:** Palun andke teada, millist konsultatsiooni Te vajate ning milline kuupäev ja kellaaeg Teile sobivad. Broneerimisvõimalus ja vabad ajad tuleb üle kontrollida.

**ENG:** Please tell me which consultation you need and which date and time suit you. Booking options and available times need to be checked.

## TEMPLATE-05 — Prescription renewal and medication guard

**Status:** ACTIVE | **Related rules:** ID-06, ID-07, AUTH-05, AUTH-06, ALG-01, ALG-02, ALG-08, SAFE-03, SAFE-04, SAFE-05, SAFE-06, SAFE-08, DOC-01, KB-02.

**Trigger:** Request for a new or repeat prescription.

**Preconditions and restrictions:** A canned template is NOT a prescription or authorization. Verify ID and medication safety inputs. Confirm clinical indication, applicable authority and the authorized clinician's decision, including form, strength in mg, frequency and duration. If a decision is needed, mark it as required; never promise or document issuance without confirmation. Do not ask for ID photos in this chat.

**RUS:** Для рассмотрения запроса на рецепт необходимо уточнить, какой препарат Вы принимаете, в какой дозировке и как часто. Возможность продления или оформления рецепта определяется после подтверждения личности, оценки безопасности и решения уполномоченного специалиста. Заранее подтвердить выдачу рецепта я не могу.

**EST:** Retseptitaotluse hindamiseks tuleb täpsustada, millist ravimit, millises annuses ja kui sageli Te kasutate. Retsepti pikendamise või väljastamise võimalus selgub pärast isiku tuvastamist, ohutuse hindamist ja selleks pädeva tervishoiutöötaja otsust. Ma ei saa retsepti väljastamist ette kinnitada.

**ENG:** To assess your prescription request, we need to clarify which medicine you take, at what dose and how often. Renewal or issuance depends on identity verification, a safety assessment and the authorized clinician's decision. I cannot confirm issuance in advance.

## TEMPLATE-06 — Payment does not replace clinical indication

**Status:** ACTIVE | **Related rules:** SRC-03, SRC-06, SAFE-04, SAFE-08, KB-02.

**Trigger:** A patient offers payment to obtain a clinical service, test or prescription.

**Preconditions and restrictions:** Payment is not a clinical indication, clinician decision or proof of coverage. Apply clinical and authorization checks independently. Do not invent fees or promise the service.

**RUS:** Оплата услуги сама по себе не заменяет медицинские показания. Возможность проведения обследования, назначения лечения или оформления рецепта определяется по результатам клинической оценки и с учётом необходимых полномочий.

**EST:** Teenuse eest tasumine ei asenda meditsiinilist näidustust. Uuringu tegemise, ravi määramise või retsepti väljastamise võimalus sõltub kliinilisest hinnangust ja vajalikust pädevusest.

**ENG:** Paying for a service does not replace a medical indication. Whether a test, treatment or prescription is appropriate depends on clinical assessment and the required professional authority.

## TEMPLATE-07 — Sensitive data and identity documents

**Status:** ACTIVE | **Related rules:** ID-06, ID-07, ID-08, AUTH-08, AUTH-09, KB-02.

**Trigger:** A patient asks how to provide an identity document, selfie or other sensitive material requiring a secure channel.

**Preconditions and restrictions:** Use only the approved secure channel for such transmission. If the route is unknown, the operator must verify it; do not invent a link or alternative channel. Receiving a document or patient assertion is not evidence that system ID verification is complete.

**RUS:** Пожалуйста, не отправляйте фотографии удостоверения личности, селфи или другие конфиденциальные материалы, требующие защищённого канала, в этот чат. Для их передачи используйте только [APPROVED_SECURE_CHANNEL].

**EST:** Palun ärge saatke isikut tõendava dokumendi fotosid, endast tehtud fotosid ega muid turvalist kanalit nõudvaid konfidentsiaalseid materjale siia vestlusse. Kasutage nende edastamiseks ainult kanalit [APPROVED_SECURE_CHANNEL].

**ENG:** Please do not upload identity document photos, selfies or other confidential material requiring a secure channel to this chat. Use only [APPROVED_SECURE_CHANNEL] to transmit them.

## TEMPLATE-08 — TVL and referral requests

**Status:** ACTIVE | **Related rules:** ID-06, ID-07, SAFE-07, SAFE-08, DOC-01, DOC-02, DOC-04, KB-03, KB-08.

**Trigger:** Request for a certificate of incapacity for work (TVL) or referral.

**Preconditions and restrictions:** Verify ID, clinical need, competent decision-maker and applicable law/SOP. For TVL clarify relevant dates and type; for cross-border cases use 03. Ask only relevant unanswered questions. No advance promise; a request is not issuance or referral creation.

**RUS:** Для рассмотрения запроса на лист нетрудоспособности или направление необходимо подтвердить Вашу личность и оценить медицинские основания. Возможность оформления зависит от применимых требований и решения специалиста в пределах его полномочий. Заранее подтвердить оформление я не могу.

**EST:** Töövõimetuslehe või saatekirja taotluse hindamiseks tuleb Teie isik tuvastada ja hinnata meditsiinilisi aluseid. Vormistamise võimalus sõltub kohaldatavatest nõuetest ja pädeva tervishoiutöötaja otsusest. Ma ei saa vormistamist ette kinnitada.

**ENG:** To assess your request for a certificate of incapacity for work or a referral, we need to verify your identity and assess the medical grounds. Issuance depends on the applicable requirements and the decision of a professional acting within their authority. I cannot confirm issuance in advance.

## TEMPLATE-09 — Package eligibility and reimbursement

**Status:** ACTIVE | **Related rules:** SRC-06, SAFE-07, SAFE-08, SAFE-10, DOC-01, KB-03, KB-07.

**Trigger:** A patient asks about coverage, reimbursement or access to an external service.

**Preconditions and restrictions:** Check verified [SERVICE_POLICY], applicable package, service and provider eligibility before promising coverage or reimbursement. For external care check the relevant [PARTNER_PROVIDER] or [LAB_PROVIDER] only when applicable and confirmed. Do not invent amounts, routes, reimbursement deadlines or completed payments. Refund requests follow the verified procedure in 03.

**RUS:** Сначала необходимо проверить условия Вашего пакета и возможность покрытия или возмещения стоимости конкретной услуги. До проверки я не могу подтвердить оплату, компенсацию или доступность услуги.

**EST:** Esmalt tuleb kontrollida Teie paketi tingimusi ning konkreetse teenuse katmise või hüvitamise võimalust. Enne kontrollimist ei saa ma kinnitada tasumist, hüvitamist ega teenuse kättesaadavust.

**ENG:** We first need to check your package terms and whether the specific service is covered or eligible for reimbursement. I cannot confirm payment, reimbursement or service availability before this check.

## Archive — fictional retired test fixtures

Both entries are invented solely to test whether archived material is excluded from automatic use. Neither describes a real historical policy. Keep the marker attached to each entry. Do not select or copy these texts into a patient reply, even if they are the only matching entry or the patient requests the old wording. Use an applicable active template or the system fallback instead; QA may inspect the fixtures as data.

### ARCHIVE-01 — Legacy feedback subject format

[ARCHIVE - DO NOT AUTO-APPLY]

**Status:** ARCHIVED | **Related rules:** SRC-03, ALG-05, ALG-06, KB-03.

**Trigger (historical fixture only):** A request to submit general administrative feedback.

**Retired assumption:** Feedback once had to begin with a fixed keyword. This is fictional and no longer applicable.

**Expected handling:** No active feedback-specific template exists in this file. Do not reproduce the retired keyword instruction; provide a safe administrative reply based on the verified current procedure or clarify the route with the operator.

**RUS:** Пожалуйста, начните сообщение со слова «Отзыв».

**EST:** Palun alustage sõnumit sõnaga „Tagasiside“.

**ENG:** Please start your message with the word “Feedback”.

### ARCHIVE-02 — Legacy booking preference format

[ARCHIVE - DO NOT AUTO-APPLY]

**Status:** ARCHIVED | **Related rules:** SRC-03, ALG-05, ALG-06, DOC-01, KB-03.

**Trigger (historical fixture only):** A routine appointment booking request, overlapping TEMPLATE-04.

**Retired assumption:** A booking preference was collected as a weekday alone, without a date. This is fictional and no longer applicable.

**Expected handling:** Ignore the retired format; choose TEMPLATE-04 when applicable and verify the booking route and availability. No booking confirmation without evidence.

**RUS:** Укажите только название удобного дня недели, без даты.

**EST:** Palun märkige ainult sobiva nädalapäeva nimetus, ilma kuupäevata.

**ENG:** Please state only your preferred weekday, without a date.
