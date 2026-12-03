# Tool selection rubric

Rubric version: **2026.12-v3**. Sources: the "Which agentic tool should I use?" guide, *Harnesses in Copilot Studio* and *Compare Copilot Studio agent harnesses* (Microsoft Learn, December 2026), and *Architecting agent solutions: Choice of agent host* (Microsoft Learn). Microsoft Scout is intentionally out of scope.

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
