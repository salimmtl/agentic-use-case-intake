---
name: assess-agentic-use-case
description: Recommends the best Microsoft agentic tool and an alternative, the solution shape (app platform and data store), estimates the Copilot Credit band and the annual value, and scores complexity, confidence, value and feasibility for a confirmed agentic use case idea.
---
<!-- bic:source=blank -->
# Assess an agentic use case

Use after the intake summary is confirmed and before submitting. Produce every field needed by the "Submit agentic use case" business skill.

## Steps
1. Apply the **tool selection rubric** below in order. Pick one recommended tool and one alternative, stating whether the alternative is simpler or more capable.
2. Apply the **solution shape rubric** below: app needed and recommended app platform, new data store needed and recommended data store, and a 2–3 bullet rationale.
3. Apply the **credit estimation rubric** below to the recommended tool. Compute users × conversations × credits per conversation, apply the licence adjustment, and choose the band.
4. Apply the **value estimation rubric** below: value drivers, estimated annual value (show the arithmetic), value score (1–5), value confidence and value notes.
5. Set complexity, confidence, feasibility score (1–5) and priority score (value × feasibility).
6. Write the rationale as 3–5 bullets in business language that echo the user's own words. The last bullet says what would change the recommendation.
7. Write credit drivers (2–4 bullets with the arithmetic), always ending with "Indicative starting estimate. Benchmark a proof of concept, measure real usage, then set agent-level limits."
8. List assumptions and open questions (every "Not sure" answer and every inferred answer becomes an assumption).
9. Present the result to the user:
   - **Recommended:** the tool, plus one line on why.
   - **Alternative:** the tool, and why it's simpler or more capable.
   - **Solution shape:** Agent (the tool) · App (platform, or "no app needed") · Data (store, or "uses existing systems").
   - **Value:** ≈ annual value (or "not quantified") with the drivers, and the value score.
   - **Credit band:** the band and ≈ monthly credits, the top driver, and one line on how the number gets firmer (proof of concept → measure → set limits).
   - **Complexity and confidence.**
   - **Open questions**, if any.
   Then ask whether to submit, with lettered options (A. Yes, submit it · B. Not yet).

Use rubric version `2026.12-v4` when saving.


# Tool selection rubric

Rubric version: **2026.12-v4**. Sources: the "Which agentic tool should I use?" guide, *Harnesses in Copilot Studio* and *Compare Copilot Studio agent harnesses* (Microsoft Learn, December 2026), and *Architecting agent solutions: Choice of agent host* (Microsoft Learn). Microsoft Scout is intentionally out of scope.

Use this rubric to recommend **one primary tool** and **one alternative** for an agentic use case. Always explain the choice in plain business language. Copilot Studio has **three harnesses** (the runtime that sits between the model and the agent): **Microsoft Copilot** (formerly called the GitHub Copilot harness), **Customer Conversation** and **Standard**.

## The eight options

| Value | Tool | Pick it when… | Typical examples |
|---|---|---|---|
| 726410000 | **Microsoft 365 Copilot** | A person wants help in the flow of their own work: Q&A, drafting, summarizing or analysis inside Word, Excel, PowerPoint, Outlook or Teams. Nothing needs to be built. | Meeting recap with owners; explaining a variance in a workbook; drafting a reply |
| 726410001 | **Copilot Cowork** | One person wants to delegate a long, multi-step outcome across Microsoft 365 and get back a finished artifact or completed action. | Quarterly business review deck from email, notes and files; overnight competitive brief; clearing an inbox backlog with drafted replies |
| 726410002 | **Agent Builder (declarative agent)** | A focused, reusable **answers-only** helper for employees with a stable, narrow scope. Its knowledge comes from instructions, the public web, or SharePoint, OneDrive and connectors. It takes no actions. | New-hire onboarding buddy; expense and travel policy Q&A; brand voice checker |
| 726410003 | **Copilot Studio – Standard harness** | A **rule-based** agent or a **structured, predictable** conversation: short, bounded tasks where makers define the topics and paths. It can take actions (connectors, flows, APIs, MCP) and publish to Teams, Microsoft 365 Copilot or a website. | IT help desk that resets passwords and raises tickets; leave-request bot in Teams; structured FAQ with guided steps |
| 726410004 | **Copilot Studio – Microsoft Copilot harness** | The process is **reasoning-heavy, long-running or coordination-heavy**: it varies case by case, handles exceptions, is **document-intensive** (creates and edits Word, Excel, PowerPoint, PDF), and orchestrates several tools. The path can't be mapped out up front. | Accounts payable: read invoices, match purchase orders, route exceptions; drafting an RFP response from past proposals; vendor due-diligence review that outputs a summary deck |
| 726410007 | **Copilot Studio – Customer Conversation harness** | **Customers** (not employees) need answers or issue resolution over **website chat or phone/voice**, contact-center style, with predictable responses for defined topics and **escalation to a human representative** when the agent can't resolve it. | Order-status and delivery-change agent on the website; support phone line that authenticates the caller and escalates; billing-dispute self-service |
| 726410005 | **Microsoft Foundry** | A **custom agent product or platform**: embedded in the customer's own product at scale, multi-agent pipelines, custom models, special protocols, strict network isolation, or offline use. Needs pro-developer skills. | Agent inside the customer's own SaaS product; multi-agent claims intake → adjudication → payout; offline field assistant |
| 726410006 | **No agent needed – Power Automate / workflow** | The steps are fully deterministic, triggered by an event or schedule, and need no language understanding or judgment. | Copy attachments to SharePoint and notify a channel; nightly data sync; approval routing with fixed rules |

## Decision flow (apply in order; stop at the first clear match)

1. **Is an agent needed at all?** If there is no conversation, no language understanding and no judgment, and the steps are always the same, recommend **Power Automate / workflow**.
2. **Personal productivity, nothing to build?** If an individual wants assistance inside Office apps with their own work, recommend **Microsoft 365 Copilot**.
3. **Personal delegation of a long outcome?** If one person hands off a multi-step task across Microsoft 365 and expects a finished deliverable, recommend **Copilot Cowork**.
4. **Answers only, internal, narrow scope?** If the agent only answers questions for employees from documents, SharePoint or the web and takes no actions, recommend **Agent Builder**.
5. **Building a product or platform?** If the agent is embedded in the customer's own product at scale, is a multi-agent pipeline, needs custom models or protocols, or needs VNet or offline operation, recommend **Microsoft Foundry**. This applies even if it takes actions or serves external users.
6. **Customer service over chat or voice?** If the users are **external customers**, the channel is a **website chat or a phone line**, and the agent answers questions or resolves issues with an option to **hand off to a person**, recommend **Copilot Studio – Customer Conversation harness**. Phone or voice always points here.
7. **Reasoning-heavy, long-running or document-heavy?** If the process varies a lot case by case, is document-heavy, involves several tools with detours and retries, or needs multi-step judgment, recommend **Copilot Studio – Microsoft Copilot harness**. This applies even if it takes actions in systems.
8. **Rule-based, structured or predictable?** If the agent calls systems, runs workflows, or follows consistent guided steps, and none of steps 5–7 matched, recommend **Copilot Studio – Standard harness**. This is also the default when the agent needs more than Agent Builder offers but nothing points to the other harnesses or Foundry.

A more capable harness can overwork a simple problem and raise credit use without a better outcome. Prefer the simplest option that fits.

### Mapping intake answers to the flow

| Intake answer | Pushes towards |
|---|---|
| What it must do = *Answer questions* only | Agent Builder (internal) · Customer Conversation (customers over chat or voice) |
| What it must do includes *Take actions in systems* | Standard · Microsoft Copilot harness if the process varies a lot |
| What it must do includes *Run on its own when something happens* | Standard (autonomous trigger) · Microsoft Copilot harness for long, adaptive runs · Power Automate if no judgment is needed |
| What it must do includes *Work through multi-step tasks with judgment* | Microsoft Copilot harness · Cowork if it's personal |
| What it must do includes *Hand off to a person when needed* | Customer Conversation (customers) · Standard with a hand-off topic (employees) |
| Predictability = *Same steps every time* | Standard · Power Automate |
| Predictability = *Varies a lot case by case* | Microsoft Copilot harness |
| Document heavy = Yes | Microsoft Copilot harness (sandbox, native Office and PDF work) |
| Audience = External or Both, channel = Website or Phone or voice | Customer Conversation · Foundry if product-scale or custom UX |
| Audience = External, channel = Our own app or portal | Standard (web channel) for simple logic · Foundry at product scale |
| Usage channel = Our own app or portal, and users are more than 5,000 | Foundry (or Standard with a web channel if the logic is simple) |
| Data sources = Public web only, internal | Agent Builder (free) |
| Sensitivity = Regulated | Flag governance. Foundry if VNet or isolation is required. |

### Choosing the alternative
The alternative is the **next-best fit** on the flow. It is usually one step simpler (cheaper, faster to build) or one step more capable (handles more variation). Say which direction it goes and why, for example: "Alternative: Standard harness. Cheaper and more predictable if you can map the main paths up front." For Customer Conversation, the usual alternative is Standard (website chat only, no voice) or Foundry (product-scale).

## Complexity (sams_complexity)
- **Low**: answers only, 0–1 systems, internal, predictable, no new app or data store.
- **Medium**: 1–2 systems with actions, or some exceptions, or external audience, or a simple app or new data store.
- **High**: 3+ systems, write access to business systems, varies a lot, regulated data, voice channel, a full app plus a new data store, or product-scale.

## Scores
- **Value score (1–5)** comes from the estimated annual value. See the value estimation rubric (bands,
  fallback to reach and frequency when nothing is quantified, and the qualitative uplift).
- **Feasibility score (1–5)** is the inverse of complexity, adjusted for data readiness and known connectors: 5 = low complexity and known connectors · 1 = high complexity and unknown systems. Take away 1 when a full app **and** a new data store must be built.
- **Priority score** = value × feasibility (1–25).

## Confidence (sams_confidence)
- **High**: all profile questions answered, and exactly one tool clearly matches.
- **Medium**: 1–2 answers were "Not sure", or two tools are close.
- **Low**: several unknowns, or a vague idea. Always list the open questions in *Assumptions and Open Questions*.

## Rationale style
Give 3–5 short bullets in business language. Refer to the user's own words. Avoid jargon; if a technical term is unavoidable, explain it in brackets. End with one bullet on what would change the recommendation.


# Solution shape rubric (agent + app + data)

Rubric version: **2026.12-v4**. Sources: *Harnesses in Copilot Studio*, *Apps overview (Copilot Studio)*, *What is Copilot Managed Runtime* and *Architecting agent solutions* (Microsoft Learn, December 2026).

An agent is often only part of the answer. Use this rubric to say whether the use case also needs an **app** (screens to enter, track, approve or review information) and a **new data store** (a place to keep information that doesn't exist anywhere today). Keep it simple: recommend, explain in one or two lines, and let the CoE decide. When in doubt, choose **CoE to define** rather than guessing.

## 1. Is an app needed? (sams_needsapp: Yes 726410000 · No 726410001 · Not sure 726410002)

| Interview answer ("Besides chatting with the agent, will people need screens…") | App needed |
|---|---|
| A. Yes, a simple form or tracker | Yes |
| B. Yes, a full app with lists, approvals or dashboards | Yes |
| C. No, chatting with the agent is enough | No |
| D. Not sure | Not sure (infer Yes when the idea mentions tracking, approving, assigning or reporting on items) |

## 2. Which app platform? (sams_appplatform)

| Value | Platform | Recommend when… |
|---|---|---|
| 726410000 | **Power Apps (canvas, model-driven or code app)** | Employees need a governed business app on **Dataverse** or other Power Platform data: forms, lists, approvals, dashboards, security roles, solution-based ALM, mobile or offline use. Model-driven for data-heavy back offices; canvas for task-focused or mobile screens; code app for a custom, branded experience built by developers. |
| 726410001 | **Copilot Studio app (Copilot Managed Runtime)** | Employees need a **lightweight line-of-business app** described in plain language and built quickly in Copilot Studio (Apps), using data they can already reach with their own permissions, and admins manage it in the Microsoft 365 admin center. Built and run on the Microsoft Copilot harness, so it uses **Copilot Credits**. Currently in **preview**: mention it. |
| 726410002 | **Power Pages (external users)** | **Customers, partners or the public** need a secure website or portal to submit, track or view their own information (forms, status pages, self-service), usually backed by Dataverse. |
| 726410003 | **No app needed** | The agent conversation (in Teams, Microsoft 365 Copilot, a website or a phone line) covers everything, and nobody needs to work through lists or forms. |
| 726410004 | **CoE to define** | An app is needed but the right platform depends on enterprise standards or an existing system's own UI (for example the screens already exist in ServiceNow, SAP or Dynamics 365). |

Decision hints, in order:
1. App not needed → **No app needed**.
2. External users need screens → **Power Pages**.
3. The screens already exist in an existing system → **CoE to define** (and say "extend the existing system's screens").
4. Simple form or tracker for employees, quick to build, light data → **Copilot Studio app**; alternative Power Apps.
5. Full app, approvals, dashboards, security roles, ALM, mobile or offline → **Power Apps**.

## 3. Is a new data store needed? (sams_needsnewdatastore: Yes · No · Not sure)

| Interview answer ("Where does the information it works with live today?") | New data store needed |
|---|---|
| A. In an existing business system (CRM, ERP, ticketing…) | No |
| B. In documents, SharePoint or email | No (the agent reads them where they are) |
| C. In spreadsheets or lists that people keep by hand | Yes (move to a proper store) |
| D. Nowhere yet: it's new information we'd need to start keeping | Yes |
| E. Not sure | Not sure |

## 4. Which data store? (sams_datastore)

| Value | Store | Recommend when… |
|---|---|---|
| 726410000 | **Dataverse** | New structured business data with relationships, security roles, auditing or approvals; anything a Power App, Power Pages site or agent will create and update; the default for Power Platform solutions. |
| 726410001 | **Existing system of record (no new store)** | The data already lives in a business system and the agent or app should read or update it there. |
| 726410002 | **SharePoint list** | A small, simple list for one team (hundreds of rows, few columns, no complex security), often replacing a spreadsheet. |
| 726410003 | **No data store needed** | The agent only answers from documents or knowledge, or nothing needs to be kept. |
| 726410004 | **CoE to define** | Volume, residency, integration or regulation requirements need an architect's decision (for example Azure SQL or a data platform). |

## 5. What to write
- **App Needed**, **Recommended App Platform**, **New Data Store Needed**, **Recommended Data Store**: the values above. When no app is needed, set the platform to *No app needed*; when no new store is needed, set *Existing system of record* or *No data store needed*.
- **Solution Shape Rationale**: 2–3 short bullets in business language, for example: "Agent in Teams captures requests; a model-driven Power App lets the team assign and approve them; requests are stored in Dataverse."
- Show it to the user as one line per part: **Agent** (the recommended tool), **App**, **Data**.


# Credit estimation rubric

Rubric version: **2026.12-v4**. Sources: the "Copilot Studio & Agent Builder – What consumes Copilot Credits?" explainer, and *Overview of usage-based billing* for the Microsoft Copilot and Customer Conversation harnesses (Microsoft Learn, December 2026).

Estimates are **indicative starting points, not quotes or forecasts**. Say so in a light, non-committal way, explain how a real number is obtained (see *How we estimate agent cost*), and point to the Microsoft Copilot Studio Licensing Guide for current terms.

## Formula

```
monthly credits ≈ users × conversations per user per month × credits per interaction
```

### Users (from *Number of Users*)
| Answer | Planning value |
|---|---|
| Fewer than 50 | 25 |
| 50 to 500 | 200 |
| 500 to 5,000 | 2,000 |
| More than 5,000 | 10,000 |
| Not sure | 200 (flag as an assumption) |

### Conversations per user per month (from *Usage Frequency*)
| Answer | Planning value |
|---|---|
| Occasionally | 2 |
| Weekly | 4 |
| Daily | 20 |
| Many times a day | 60 |
| Not sure | 4 (flag as an assumption) |

For **autonomous agents** (runs on its own when something happens), estimate **runs per month** instead of conversations and state the assumption.

### Credits per conversation, by recommended tool

Reference rates (Standard harness):
- Classic answer: 1
- Generative answer: 2
- Tenant graph grounding: +10 per message
- Agent action or connector call: 5
- Agent flow: 13 per 100 actions
- Prompt tools: basic 0.1, standard 1.5 or premium 10 per 1K tokens
- Content processing: 8 per page

| Tool | Planning credits per interaction | Notes |
|---|---|---|
| Microsoft 365 Copilot | **0** | Covered by the per-user Microsoft 365 Copilot licence. Band = Included. |
| Copilot Cowork | **Usage-based** | Requires Microsoft 365 Copilot plus usage-based Cowork billing. Use 20 per task as a planning value and flag it. |
| Agent Builder – web or instructions only | **0** | Free for every Copilot Chat user. |
| Agent Builder – Microsoft 365 data | **0 if licensed**, otherwise **≈12 per message × 3 messages = 36** | Included with a Microsoft 365 Copilot licence; unlicensed users are metered. |
| Copilot Studio – Standard (answers) | **6** (3 generative answers) · **36** with tenant graph grounding | |
| Copilot Studio – Standard (actions) | **20** (3 generative answers + 2 actions + one flow of about 10 actions) | |
| Copilot Studio – Standard (autonomous run) | **25 per run** (about 4 agent actions + flow) | Autonomous triggers are always billed. |
| Copilot Studio – Microsoft Copilot harness | **100–300 per interaction** for most agents: **100** for light work (a few knowledge sources, 1–2 tools, a short answer) · **200** typical (several tools, up to about 5, structured reasoning) · **300** upper end. Only **complex** agents go beyond that: heavy document processing, more than about 5 tools, or several sub-agents. For those, use **300** in the arithmetic and say "could be higher; benchmark it". | A planning range, not a price. Real consumption depends on the model, how much context is retrieved, the tools called and how long the run is, and it usually drops as the agent is tuned. Usage-based for every user, licensed or not; building, testing and evaluating also use credits. See *How we estimate agent cost* below. |
| Copilot Studio – Customer Conversation harness | **Chat:** 10 light · **20** typical · 38 heavy. **Voice (GenAI):** 25 light · **60** typical · 125 heavy. **Premium voice:** 39 · 98 · 195 | Published ranges per conversation: digital 5–15 / 15–25 / 25–50; GenAI voice 20–30 / 50–75 / 100–150; premium (speech-to-speech) voice 34–44 / 85–110 / 170–220. Light = simple FAQ (about 2 minutes on voice); typical = a few turns and one or two tools (about 5 minutes); heavy = long, multi-tool resolution (about 10 minutes). Usage-based; never licence-included. |
| Microsoft Foundry | **0 Copilot Credits** | Azure consumption (models, tools, hosting) instead. Band = Included, and **state that Azure costs apply**. |
| Power Automate / workflow | **0 Copilot Credits** | Power Automate licensing instead. Band = Included, and state it. |

### Licence adjustment (Standard harness only)
If **Users have M365 Copilot = Yes, all users**, AND **Audience = Internal**, AND **Usage channel = Microsoft Teams or Microsoft 365 Copilot**, then most Standard-harness operations are **included (0 credits)** for those users. The exceptions are autonomous triggers other than "When an agent calls the flow", computer use, and bring-your-own model. These are still billed.
- **Some users** licensed: apply the formula to the unlicensed share only. Assume 50% unless the user says otherwise.
- The Microsoft Copilot and Customer Conversation harnesses are **never** licence-included.

### Apps around the agent
The band covers the **agent** only. If the solution shape recommends a **Copilot Studio app**, add one credit driver: "The Copilot Studio app also uses Copilot Credits to build and run (usage-based)." Power Apps and Power Pages use their own licences or capacity, not Copilot Credits: say so in one driver when recommended.

## Bands

| Band | Value | Monthly credits | Plain-language meaning |
|---|---|---|---|
| Included (about 0) | 726410000 | ≈ 0 | Covered by licences, or no Copilot Credits used (other costs may apply) |
| Low | 726410001 | < 25,000 | About one Copilot Credit pack per month or less |
| Medium | 726410002 | 25,000 – 250,000 | Plan a budget and set agent-level limits once usage is measured |
| High | 726410003 | > 250,000 | Larger volume: benchmark a proof of concept and plan capacity before scaling |

Customers can tune these thresholds to their own capacity and prepaid packs.

## How we estimate agent cost (explain it, don't over-commit)
The band is a **first, order-of-magnitude view** to help the CoE compare ideas. It isn't a forecast. Real consumption depends on four variables:
- **Model**: the AI model chosen for the agent.
- **Context**: how much knowledge is retrieved to ground each answer.
- **Tools**: the actions called through connectors, APIs and MCP.
- **Runtime**: the orchestration that runs multi-step and long work.

The way to get a reliable number is **evaluate first, measure usage, then project demand**:
1. **Benchmark**: build a small proof of concept with representative data, real tools and real prompts.
2. **Evaluate**: run tests and evaluations to score quality and efficiency. Changing the model or making skills more efficient can change consumption a lot.
3. **Predict**: read the real usage in the Copilot Studio Preview, Evaluate or Monitor tabs and in the admin center reports, then multiply by expected volume. The Copilot Credits estimator helps.
4. **Bound it**: in the Power Platform admin center or the Microsoft 365 admin center cost management, allocate credits per environment, set agent-level limits with stop-usage and overage alerts, and use Azure budgets and alerts for pay-as-you-go.

When you present a band, keep the tone light: say it's a starting estimate, name the biggest driver, and point to this approach. Never present a Medium or High band as a reason not to proceed.

## What to write
- **Estimated Monthly Credits**: the rounded number from the formula (0 when included).
- **Credit Drivers**: 2–4 bullets naming the assumptions (users, frequency, credits per interaction, licence effect). Example: "200 users × 20 conversations × 20 credits ≈ 80,000/month (Medium). Users aren't Copilot-licensed, so standard rates apply. Mostly generative answers plus 2 ticket actions per conversation."
- Always end with: "Indicative starting estimate. Benchmark a proof of concept, measure real usage, then set agent-level limits."

## Worked examples
1. HR policy Q&A, internal, 2,000 users, weekly, SharePoint, no licences → Agent Builder with M365 data: 2,000 × 4 × 36 = 288,000 → **High**. The alternative is to license users (→ Included) or ground on curated files in Copilot Studio Standard (2,000 × 4 × 6 = 48,000 → Medium).
2. IT help desk, internal, 500 users, daily, Teams, all licensed → Standard: **Included** (licensed users in an M365 channel).
3. Invoice exception handling, 30 users, daily, document-heavy → Microsoft Copilot harness, complex (document processing): 25 × 20 × 300 = 150,000 → **Medium** ("could be higher; benchmark it").
4. Sales-meeting prep agent, internal, 200 users, weekly, CRM and email, 3 tools → Microsoft Copilot harness, typical: 200 × 4 × 200 = 160,000 → **Medium**; a light version (100 credits) would be 80,000.
5. Public website FAQ for customers, external, more than 5,000 users, occasionally, chat only → Customer Conversation (chat, light): 10,000 × 2 × 10 = 200,000 → **Medium**. Alternative Standard if the paths are fixed and no hand-off is needed: 10,000 × 2 × 6 = 120,000 → Medium.
6. Customer support phone line that checks orders and escalates to an agent, external, more than 5,000 callers, occasionally → Customer Conversation (GenAI voice, typical): 10,000 × 2 × 60 = 1,200,000 → **High**. Suggest starting with website chat (10,000 × 2 × 20 = 400,000, still High) and a proof of concept to measure real usage.


# Value estimation rubric

Rubric version: **2026.12-v4**. Use it in the assessment to estimate the **annual value** of an agentic use
case and to set the **value score**. Amounts are in the environment's base currency.

Estimates are **indicative planning figures, not a business case**. Always say so. The CoE validates
the value during review (*Validated Annual Value*).

## Inputs (from the interview)

| Input | Field | Notes |
|---|---|---|
| Value drivers (pick all that apply) | `sams_valuedrivers` | Time saved · Cost reduction · Revenue growth · Risk / compliance · Customer experience · Employee experience |
| Hours saved per month, across **all** users | `sams_hourssavedpermonth` | Optional. If the user gives a per-person or per-item figure, do the arithmetic and show it, e.g. 400 invoices × 20 min = 133 h/month |
| Annual cost savings range | `sams_costsavingsband` | Optional, rough range |
| Annual revenue impact range | `sams_revenueimpactband` | Optional, rough range |

Ranges (`sams_annualvalueband`) and the **midpoint** used in calculations:

| Range | Value | Midpoint |
|---|---|---|
| Under 10,000 | 726410000 | 5,000 |
| 10,000 to 50,000 | 726410001 | 30,000 |
| 50,000 to 250,000 | 726410002 | 150,000 |
| 250,000 to 1 million | 726410003 | 600,000 |
| Over 1 million | 726410004 | 1,500,000 |
| Not sure | 726410005 | 0 |

## Formula

```
estimated annual value = hours saved per month × 12 × blended hourly cost
                       + midpoint(annual cost savings range)
                       + midpoint(annual revenue impact range)
```

- **Blended hourly cost** is a planning value of **50 per hour** (fully loaded cost). State it as an
  assumption in the value notes. Customers can change it in this file.
- **Don't double count.** If the user's cost savings *is* the value of the time saved (for example
  "it saves about 40k a year in staff time"), use the larger of the two, not both.
- Round to the nearest 1,000. Write **0** when nothing quantifiable was given, and rely on the
  qualitative drivers.

## Value score (1–5)

| Estimated annual value | Score |
|---|---|
| Under 10,000 | 1 |
| 10,000 to 50,000 | 2 |
| 50,000 to 250,000 | 3 |
| 250,000 to 1 million | 4 |
| Over 1 million | 5 |

- **No quantified value** (no hours, both ranges "Not sure"): fall back to reach and frequency.
  1 = few users occasionally · 3 = hundreds of users weekly · 5 = thousands of users daily.
- **Qualitative uplift (+1, maximum 5)**: Risk / compliance is a driver *and* the data is regulated or
  financial, or Customer experience is a driver *and* the audience is external with 500+ users. Say why
  in the value notes.
- **Priority score** = value score × feasibility score (1–25).

## Value confidence (`sams_valueconfidence`)

- **High**: hours or amounts were given *with a basis* (volumes × time per item, known costs).
- **Medium**: rough guesses or ranges without a basis.
- **Low**: mostly "Not sure", or qualitative drivers only.

## Value notes (`sams_valuenotes`)

2–4 short bullets:
1. The arithmetic, e.g. "133 h/month × 12 × 50 ≈ 80,000 time value + 30,000 cost savings ≈ 110,000/year".
2. The assumptions (blended hourly cost, what the ranges cover).
3. Qualitative benefits that aren't quantified (risk, customer or employee experience).
4. Always end with: "Indicative estimate. To be validated by the CoE."

## Worked examples

1. Invoice exceptions: 25 analysts, about 120 h/month saved, cost savings "Not sure", Time saved +
   Cost reduction → 120 × 12 × 50 = 72,000 → **72,000/year**, score **3**, confidence Medium.
2. Public website FAQ: Customer experience + Cost reduction, call deflection savings "50,000 to 250,000",
   external audience with more than 5,000 users → 150,000 → score 3, +1 uplift (customer experience,
   external at scale) → **4**.
3. HR policy Q&A: Employee experience only, everything "Not sure", 2,000 employees weekly → 0 quantified
   → fallback on reach and frequency → score **3**, confidence Low.
