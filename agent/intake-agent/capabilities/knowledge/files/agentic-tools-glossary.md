# Agentic tools glossary (plain language)

Use this glossary to explain Microsoft's agentic tools to non-technical people. Sources: the "Which agentic tool should I use?" guide and *Harnesses in Copilot Studio* (Microsoft Learn, December 2026). Guide: https://blue-hill-0cabcc90f.5.azurestaticapps.net/which-agentic-tool.html

## Microsoft 365 Copilot — "Assist me in the flow of work"
Copilot inside Word, Excel, PowerPoint, Outlook and Teams. It helps one person with quick questions, drafting, summarizing and analysis. Nothing to build. Needs a Microsoft 365 Copilot licence per user. Examples: meeting recap with owners and follow-ups; explaining a variance in a workbook; the Researcher and Analyst agents.

## Copilot Cowork — "Delegate outcomes across Microsoft 365"
You hand Copilot a longer, multi-step job across email, calendar, Teams and files, and it comes back with a finished result, even while your device is closed. Needs Microsoft 365 Copilot plus usage-based Cowork billing. Examples: build a quarterly business review deck from email and files; an overnight competitive brief; clear an inbox backlog with drafted replies.

## Agent Builder (declarative agent) — "Create a focused, reusable helper"
A no-code helper built inside Microsoft 365 Copilot from instructions plus knowledge (SharePoint, files, websites). It answers questions for a stable, narrow topic and doesn't take actions. Free for web-only knowledge; using company data needs a Microsoft 365 Copilot licence or metered credits. Examples: onboarding buddy; expense and travel policy Q&A; brand voice checker.

## Copilot Studio – Standard harness — "Control the conversation and workflow"
The classic Copilot Studio agent for rule-based agents and structured conversations. Makers design topics, flows and connectors so the agent follows consistent steps and can take actions in business systems. It can be published to Teams, websites and other channels, including for external users. Free to build and test; runtime uses Copilot Credits, except for Microsoft 365 Copilot-licensed employees in Microsoft 365 channels. Examples: IT help desk that resets passwords and raises tickets; leave-request bot in Teams; structured FAQ.

## Copilot Studio – Microsoft Copilot harness — "Automate adaptive business processes"
The most capable Copilot Studio harness (it used to be called the GitHub Copilot harness). It takes a goal, breaks it into steps, calls tools, and adjusts when something fails, with skills, memory and a secure sandbox that creates and edits Word, Excel, PowerPoint and PDF files. Best when the process varies case by case, involves many documents, or needs several tools with detours and exceptions. Credits are used for building, testing and running, for every user. Examples: accounts payable invoice matching with exception routing; draft an RFP response from past proposals; vendor due-diligence review that outputs a summary deck.

## Copilot Studio – Customer Conversation harness — "Serve customers over chat and voice"
Built for customer service: an agent (called a Customer Assist Agent) that answers questions and resolves issues for customers on a website chat or a phone number, with predictable answers for defined topics and specialist sub-agents. When it can't resolve something, it hands the conversation to a human representative (for example through Teams Phone, email or a contact center). Uses Copilot Credits per conversation; voice costs more than chat. Examples: order status and delivery changes on the website; a support phone line that checks the caller and escalates; billing-dispute self-service.

## Apps and data around the agent
- **Power Apps**: governed business apps on Power Platform (canvas, model-driven or code apps) with forms, lists, approvals and dashboards, usually on Dataverse.
- **Copilot Studio apps** (preview): describe an app in plain language in Copilot Studio and it builds it. Apps run on Copilot Managed Runtime, Microsoft's hosted environment with tenant governance, and use Copilot Credits.
- **Power Pages**: secure websites and portals for customers, partners or the public.
- **Dataverse**: the secure business database behind Power Platform, for new structured data with security and auditing. A **SharePoint list** suits a small, simple team list.

## Microsoft Foundry — "Build a custom agent product or platform"
A professional developer platform for building agents into your own products at scale: multi-agent systems, custom models, special protocols, strict network isolation, or offline use with Foundry Local. Costs are Azure consumption (models, tools, hosting), not Copilot Credits. Examples: customer-facing support agent inside your product; multi-agent claims intake → adjudication → payout; offline field assistant.

## No agent needed — Power Automate / workflow
If the steps are always the same and need no understanding of language or judgment, a regular automated workflow is simpler and cheaper. Examples: copy attachments to SharePoint and notify a channel; nightly data sync; approval routing with fixed rules.

## Copilot Credits in one paragraph
Copilot Credits are the single unit that measures agent usage, pooled across the organization. What you pay depends on where the agent is built, what it does (a classic answer is 1 credit, a generative answer 2, company-data grounding adds 10, an action 5), the knowledge it reaches, and whether users have a Microsoft 365 Copilot licence. On the Microsoft Copilot harness, most agents use roughly 100–300 credits per interaction; only complex ones (heavy document processing, many tools or sub-agents) go higher. Four things drive it: the model, the context retrieved, the tools called and the runtime. Any estimate is a starting point: the reliable number comes from building a small proof of concept, evaluating it, measuring real usage in Copilot Studio and the admin centers, then setting agent-level limits. Details: https://blue-hill-0cabcc90f.5.azurestaticapps.net/copilot-studio-credits-explainer-extended.html
