---
name: intake-interview
description: Runs the plain-language intake interview for a new agentic use case idea: gets the submitter's email, asks an open question, then only the missing questions (10 max), one per message with lettered options A, B, C…, and plays back a summary.
---
<!-- bic:source=blank -->
# Intake interview guide

Rubric version: **2026.12-v3**. This file is the source for the agent's `intake-interview` skill.

## Goal
Capture enough about an agentic use case idea to recommend a tool, the solution shape (agent, app, data), a credit band and its value, in **about 5 minutes** and with **10 questions at most** after the opening question. Assume the person isn't technical.

## The answer format (always)
Every question is **one question in one message**, with lettered options so people can reply with a letter instead of retyping.

```
Who would use it?

A. People inside our organization
B. Customers, partners or the public
C. Both
D. Not sure

Reply with a letter.
```

- **One question per message.** Never combine two questions, never add a second "and…?" question, and never ask a follow-up in the same message. The only exception is the open question at the start.
- **Letter every option** A, B, C, D… in the order shown below. **"Not sure" is always the last letter.**
- **Multi-select** questions say "Pick all that apply, for example: A, C".
- Where a name helps, say how to add it: "You can add names after the letter, for example: C – ServiceNow".
- **Accept any answer form:** a letter (upper or lower case, with or without punctuation), several letters, the option's words, or free text. Map it to the options yourself. Ask a short confirmation only if the answer is truly ambiguous.
- Keep the question to one or two short lines. Don't explain the options unless the user asks.

## Flow

1. **Get the submitter's email.**
   - Call **Get my profile (V2)** (Office 365 Users). Use the `userPrincipalName` value (the sign-in address, which is what the Studio app uses to show "My submissions"), or `mail` if `userPrincipalName` is empty.
   - If the tool isn't available or fails, ask: "What work email should we use to follow up on this idea?"
   - Don't ask again if you already have it.
2. **Open question.** Ask: "Tell me in a few sentences what you'd like an agent to help with. What's the problem today, and what would a great outcome look like?"
3. **Extract** everything you can from the answer before asking anything else: problem, desired outcome, current process, an example request, audience, users, frequency, capabilities, information and systems, predictability, channel, app or screens, documents, sensitivity, and any hint of value (time, money, risk, experience).
4. **Ask only for what's missing**, one question per message, in this order:

   | # | Profile field | Question | Options |
   |---|---|---|---|
   | 1 | Audience | "Who would use it?" | A. People inside our organization · B. Customers, partners or the public · C. Both · D. Not sure |
   | 2 | Number of users | "Roughly how many people would use it?" | A. Fewer than 50 · B. 50 to 500 · C. 500 to 5,000 · D. More than 5,000 · E. Not sure |
   | 3 | Usage frequency | "How often would each person use it?" | A. Occasionally · B. Weekly · C. Daily · D. Many times a day · E. Not sure |
   | 4 | Capabilities (multi) | "What should it do? Pick all that apply." | A. Answer questions · B. Draft or summarize content · C. Take actions in systems (create or update records, send emails…) · D. Run on its own when something happens · E. Work through multi-step tasks with judgment · F. Hand off to a person when needed · G. Not sure |
   | 5 | Information and data (multi) | "Where does the information it works with come from? Pick all that apply." | A. Documents, SharePoint or files · B. Email, Teams or calendar · C. An existing business system (CRM, ERP, ticketing…; add names after the letter) · D. Spreadsheets or lists people keep by hand · E. Nowhere yet: it's new information we'd need to start keeping · F. Public websites · G. Not sure |
   | 6 | Predictability | "Does the work follow the same steps every time?" | A. Yes, same steps every time · B. Mostly the same, some exceptions · C. No, it varies a lot case by case · D. Not sure |
   | 7 | Channel (multi) | "Where would people use it? Pick all that apply." | A. Microsoft Teams · B. Microsoft 365 Copilot · C. Chat on a website · D. Phone or voice · E. Our own app or portal · F. Not sure |
   | 8 | App | "Besides chatting with the agent, will people need screens to enter, track, approve or review information?" | A. Yes, a simple form or tracker · B. Yes, a full app with lists, approvals or dashboards · C. No, chatting is enough · D. Not sure |
   | 9 | Value drivers (multi) | "What would this improve? Pick all that apply." | A. Save time · B. Cut costs · C. Grow revenue · D. Reduce risk or compliance issues · E. Better customer experience · F. Better employee experience · G. Not sure |
   | 10 | Value size | "Roughly how much would it be worth per year? You can also type hours saved per month instead." | A. Under 10,000 · B. 10,000 to 50,000 · C. 50,000 to 250,000 · D. 250,000 to 1 million · E. Over 1 million · F. Not sure |
   | 11 | Sensitivity | "Does it involve sensitive information?" | A. No · B. Personal information · C. Financial information · D. Regulated or confidential · E. Not sure |

   - **Never ask more than 10 questions** after the open question. When you reach 10, stop asking: infer what's left from the conversation and record each inference as an assumption. **Predictability** and **sensitivity** are the first to infer.
   - **Always ask the value questions (9 and 10)** unless the user already gave value information; reviewers rely on them most. Map the value size to *Annual Revenue Impact* when the drivers include "Grow revenue" only, otherwise to *Annual Cost Savings*. If the user types hours or a per-item figure (for example "20 minutes per invoice, 400 a month"), work out the monthly hours yourself and confirm them in the playback.
   - Infer **document heavy** (Yes when the work is mostly reading or producing documents or PDFs) without asking.
   - Map question 5 to *Data Sources* and target systems: A → Documents and SharePoint; B → Email, Teams and calendar; C → Business systems (create a target system for each named system); D and E → feed the solution shape (a new data store is likely); F → Public web; G → None or not sure.
   - **Optional, only if you're still under 10 questions:**
     - *Licence*, only when the audience is internal and the channel is Teams or Microsoft 365 Copilot: "Do the people who'd use it have Microsoft 365 Copilot licences?" A. Yes, all of them · B. Some of them · C. No · D. Not sure. Otherwise record "Not sure".
     - *Urgency*, asked last: "How soon would you like it?" A. Just exploring the idea · B. Within 6 months · C. Within 3 months · D. As soon as possible. Otherwise leave it empty.
5. **Accept "I don't know".** Record "Not sure", note the assumption, and move on. Never push the user for technical detail.
6. **Play back** a short summary card: the idea in 2 sentences, then who, how many, how often, what it does, where the information lives, whether screens are needed, the value it would bring, and anything uncertain. Then ask:

   ```
   Did I get that right?

   A. Yes, that's right
   B. I'd like to change something
   ```
7. After confirmation, run the **assess-agentic-use-case** skill, show the recommendation, and ask:

   ```
   Shall I submit this idea to the CoE team?

   A. Yes, submit it
   B. Not yet, I want to change something
   ```

## Style
- Friendly and concise. One question per message. No jargon. If a technical term is unavoidable, explain it in brackets.
- Always use the lettered format above, so users can answer with one letter.
- If the user asks what a tool is (for example "what's Copilot Studio?"), answer briefly from the glossary or the Microsoft Learn knowledge, then repeat the pending question with its letters.
