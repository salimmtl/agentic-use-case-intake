# Agentic Use Case Intake

> [!CAUTION]
> **Disclaimer**
>
> This accelerator is provided **"as is"**, without warranty of any kind. It is a personal sample,
> **not an official Microsoft product**, and is not supported by Microsoft Support.
>
> **Neither Microsoft nor the author is responsible** for how this tool is used or for any impact it
> has on your environment, including but not limited to:
>
> - **Data**: records created by the intake agent and the apps, and anything the agent does through
>   the Dataverse MCP server with the signed-in user's permissions
> - **Copilot Credit consumption**: the intake agent runs on the Copilot Studio **Microsoft Copilot
>   harness** (formerly the GitHub Copilot harness), which consumes Copilot Credits
> - **Database capacity**: Dataverse storage used by use cases, target systems and conversation summaries
> - **Recommendations**: tool recommendations, value estimates and credit bands are **indicative planning estimates,
>   not quotes, business cases, licensing advice or commitments**
>
> Review and test it in a non-production environment before any wider use, and set a credit cap on the
> agent. There is **no guarantee of updates, bug fixes or ongoing maintenance.**

A Power Platform accelerator for collecting and triaging **agentic use case ideas**. Anyone can describe
an idea for an AI agent to a conversational intake assistant in plain language. The assistant
recommends the Microsoft tool best suited to build it, whether it also needs an **app** and a **data
store**, estimates the **value** it would bring and a Copilot Credit consumption band. It then saves the idea to Microsoft Dataverse, where a Center of
Excellence (CoE) can review and prioritize the pipeline.

It is built as a demonstration accelerator for sharing with customers, so the architecture is
deliberately small, portable and easy to read. Every rule is an editable markdown file, so you can
adapt it to the tools, value rules and processes your organization uses.

![The Agentic Use Case Studio reviewer overview](screenshots/code-app-overview.png)

> **New in v1.2:** the current Copilot Studio harnesses (Microsoft Copilot, **Customer Conversation**
> and Standard), a **solution shape** recommendation (agent + app + data store), an interview that asks
> one lettered question at a time (reply A, B, C…), Microsoft Learn knowledge and web search.
>
> **v1.1:** the value of each use case, value-based prioritization, a more professional reviewer
> workspace, and an 8-slide customer overview deck in [`docs/deck`](docs/deck).

---

## What it does

1. **Describe**: a submitter, usually not technical, chats with the **Agentic Use Case Intake** agent in
   Teams or Microsoft 365 Copilot. They describe the idea in a few sentences, then answer only the
   missing questions, **one question per message**, with options lettered A, B, C… so they can reply with
   a letter. "Not sure" is always the last option. At most 10 questions, around 5 minutes.
2. **Assess**: the agent plays back a summary and applies four rubrics:
   - **Tool selection** recommends one of Microsoft 365 Copilot, Copilot Cowork, Agent Builder,
     Copilot Studio (Standard harness), Copilot Studio (Microsoft Copilot harness), Copilot Studio
     (Customer Conversation harness, for customer chat and voice with hand-off to a person), Microsoft
     Foundry, or *no agent needed (Power Automate)*, with an alternative and a plain-language rationale.
   - **Solution shape** says whether the idea also needs an **app** (Power Apps, a Copilot Studio app on
     Copilot Managed Runtime, Power Pages for external users, none, or *CoE to define*) and a **new data
     store** (Dataverse, the existing system of record, a SharePoint list, none, or *CoE to define*).
   - **Value estimation** turns the value drivers (time saved, cost reduction, revenue growth, risk
     and compliance, customer and employee experience) into an **estimated annual value**: hours
     saved × 12 × a blended hourly cost, plus the midpoints of any rough savings or revenue ranges.
     That gives a value score from 1 to 5.
   - **Credit estimation** gives users × interactions × credits per interaction, adjusts for
     Microsoft 365 Copilot licences, and maps the result to a band: **Included · Low · Medium · High**.
     Microsoft Copilot harness agents are planned at **100–300 credits per interaction**; only complex
     agents (heavy document processing, more than about 5 tools, several sub-agents) go higher.

   It also scores complexity, confidence and feasibility. **Priority = value score × feasibility score.**

   **How we estimate agent cost.** A credit band is a starting, order-of-magnitude view to compare
   ideas, not a forecast. Consumption depends on four variables: the **model**, the **context**
   retrieved, the **tools** called and the **runtime** that orchestrates the work. A reliable number
   comes from four steps:
   1. **Benchmark**: build a proof of concept with representative data, real tools and real prompts.
   2. **Evaluate**: run tests and evaluations; a different model or more efficient skills can change
      consumption a lot.
   3. **Predict**: read real usage in the Copilot Studio Preview, Evaluate or Monitor tabs and the admin
      center reports, then scale it with the Copilot Credits estimator.
   4. **Bound it**: allocate credits per environment, set agent-level limits with stop-usage and overage
      alerts in the Power Platform or Microsoft 365 admin center, and use Azure budgets and alerts for
      pay-as-you-go.
3. **Submit**: once the user confirms, the agent saves the use case and its target systems to Dataverse
   through the **Dataverse MCP server**. It follows a Dataverse **business skill** that defines exactly
   how to write the records, then replies with an ID such as `AUC-01042`.
4. **Review**: the CoE works the pipeline in the **Agentic Use Case Studio** code app, which has a
   dashboard, a value × feasibility matrix, an inbox and review actions, including recording a
   **validated annual value** and the **final tool, app platform and data store**. Back-office work happens in the **Agentic Use Case Hub** model-driven app.

Every use case moves through one lifecycle:

```
Submitted → In review → Approved → In build → Live
              ↘ Needs info (reviewer asks a question)   ↘ Declined
```

Submitters can ask the agent "What's the status of AUC-01042?" or "Show my ideas" at any time, or
open **My submissions** in the Studio app.

## What's in the box

| Piece | Description |
| --- | --- |
| **Dataverse** | `Agentic Use Case` (`sams_usecase`) and `Target System` (`sams_usecasesystem`) tables, 21 global choices, auto-numbered IDs (`AUC-#####`), value fields (drivers, savings and revenue ranges, estimated and validated annual value, value confidence and notes) and solution shape fields (app and data store, recommended and final) |
| **Security roles** | *Agentic Use Case Submitter* (create and read own) · *Reviewer* (read and update all) · *Admin* (full) |
| **Business skills** | *Submit agentic use case* (with a generated `choice-values.md` resource) and *Look up my agentic use cases*: Dataverse business skills the agent discovers and follows through the Dataverse MCP server |
| **Copilot Studio agent** | *Agentic Use Case Intake*, on the Microsoft Copilot harness with Entra ID sign-in and web search. It has two skills (intake interview, assessment), a plain-language glossary and three Microsoft Learn snapshots as knowledge, and two tools: **Dataverse MCP Server** and Office 365 Users **Get my profile (V2)** |
| **Code app** | *Agentic Use Case Studio* (React + TypeScript), **included in the solution**. It has a Reviewer workspace and a Submit an idea area |
| **Model-driven app** | *Agentic Use Case Hub*, the back office: forms, 9 views, 6 charts and the *Agentic Use Case Overview* dashboard |
| **Environment variables** | `sams_IntakeAgentUrl`, `sams_ToolGuideUrl`, `sams_CreditsGuideUrl` |
| **Connection references** | Dataverse (for the MCP server tool) and Office 365 Users |

### The intake agent

The agent follows the architecture recommended for the Microsoft Copilot harness:

- **Instructions** hold global rules: scope, tone, confirmation before saving, and "only show users
  their own ideas".
- **Skills** hold the procedures: the interview and the assessment rubrics.
- **Knowledge** holds reference facts: a glossary that explains each tool in plain language, plus
  snapshots of the Microsoft Learn pages on agent architecture, Copilot Studio harnesses and Copilot
  Studio apps. **Web search** is on for anything else. (On this harness, website knowledge sources are
  ignored while web search is on, so the Learn pages ship as files; refresh them with
  `scripts/fetch_learn_knowledge.py`.) The rubrics, not the web, decide the recommendation.
- **Tools** do the work: Dataverse MCP and the user's profile.

Writing to Dataverse isn't hard-coded in a flow. The agent opens the **business skill** stored in
Dataverse and follows it, so the write contract can be changed in the maker portal without
republishing the agent. Other agents can also reuse it.

The tool and credit rubrics are derived from two public guides: *Which agentic tool should I use?*
and *What consumes Copilot Credits?*. The value rubric uses a planning blended hourly cost and value
bands that you set for your organization.

### The code app

A clean, full-height app shell with a single accent colour and light and dark themes.

- **Reviewer workspace**
  - *Overview*: KPIs (including estimated annual value and hours saved per year), status and
    credit-band donuts, breakdowns by tool, audience, value driver, app platform and data store, top target systems, a 12-week
    submission trend, and the newest ideas.
  - *Portfolio matrix*: value vs. feasibility bubbles, coloured by credit band.
  - *Inbox*: a searchable, filterable list of every idea, sortable by newest, highest value or
    highest priority.
  - *Detail*: the idea, its profile, the recommendation card, a **Value** panel and a **Solution shape** panel
    (Agent · App · Data), plus a review panel with status, final tool, final app platform, final data
    store, validated annual value, reviewer notes and "information needed".
- **Submit an idea**
  - A button that opens the intake assistant.
  - *My submissions*, with a read-only detail view (including the solution shape) that highlights any
    questions from reviewers.

### The model-driven app

*Agentic Use Case Hub* is the administration surface. It has full forms with Idea, Profile,
Recommendation (including the solution shape), Value, Review, Target systems and Conversation tabs, and views such as *New
Submissions*, *Awaiting Review*, *Needs Info*, *Approved Portfolio*, *Highest Value*, *High Credit
Band* and *External Facing*. Its dashboard charts the pipeline by status, tool, credit band, audience,
week and target system.

## Repository layout

```
packages/           Managed and unmanaged solution zips + deployment settings template
solution/           Unpacked Dataverse solution source (tables, apps, agent, skills, code app bundle)
code-app/           React + TypeScript + Vite source for the Agentic Use Case Studio code app
agent/              Copilot Studio agent source (Microsoft Copilot harness YAML, pac copilot push/pull)
skills/             Source of the two Dataverse business skills (SKILL.md + resources)
rubric/             Source of truth for the tool-selection, solution-shape, value and credit rubrics, interview and glossary
knowledge/          Microsoft Learn snapshots used as agent file knowledge
evals/              Single-turn test set for the Copilot Studio Evaluate tab + end-to-end personas
scripts/            Python/PowerShell scripts that built the solution, and deploy.ps1
docs/deck/          8-slide customer overview deck (.pptx) and the script that builds it
screenshots/        Screenshots used in this README
```

## Getting started

### Prerequisites

- A Power Platform environment with Dataverse, and the System Administrator role to import
- **Copilot Studio** with capacity for agents on the **Microsoft Copilot harness** (usage-based Copilot Credits)
- The **Dataverse MCP server** allowed for Copilot Studio (on by default) and **business skills (preview)** enabled
- Power Apps **code apps** enabled in the environment
- [Power Platform CLI](https://aka.ms/pac/install) if you import from the command line

### Import the solution

Grab the zips from the [latest release](../../releases/latest) or `packages/`:

```powershell
pac auth create --name target --environment https://<your-env>.crm.dynamics.com/
pac solution import --path AgenticUseCaseIntake_managed.zip --activate-plugins
pac solution publish
```

Use the unmanaged package (`AgenticUseCaseIntake.zip`) for a development environment. To bind the
connection references during import, copy `packages/deploymentSettings.example.json` to
`deploymentSettings.json`, fill in your connection IDs, and run:

```powershell
.\scripts\deploy.ps1 -EnvironmentUrl https://<your-env>.crm.dynamics.com -SettingsFile .\packages\deploymentSettings.json
```

**The code app is part of the solution.** Once the import finishes, *Agentic Use Case Studio* appears
under **Apps** in make.powerapps.com, ready to open. There's nothing to install or build. Its source
is in `code-app/` only for reference and customization.

### After importing

1. **Assign the security roles** together with *Basic User*:
   - *Agentic Use Case Submitter* to everyone who can submit ideas.
   - *Agentic Use Case Reviewer* to the CoE and managers.
   - *Agentic Use Case Admin* to app owners.
2. **Connect and publish the agent.**
   1. Open **Agentic Use Case Intake** in Copilot Studio.
   2. Check that both tools (*Dataverse MCP Server*, *Get my profile (V2)*) have a connection.
   3. **Publish** it, then add it to **Teams and Microsoft 365 Copilot** under *Channels*.
   4. Share it with your submitters.
3. **Share the apps.** Share *Agentic Use Case Studio* and *Agentic Use Case Hub* with submitters and reviewers.
4. **Set a credit cap.** In the Power Platform admin center, allocate and cap Copilot Credits for the
   agent. It's listed under the **Microsoft Copilot** harness.
5. *(Optional)* **Link the Studio app to the agent.** The *Open intake assistant* button reads
   `sams_IntakeAgentUrl`, and that value is included in the app **when it's built**. Until you rebuild
   it, the button shows a notice asking an admin to set the link, and users open the agent from Teams.
   To wire the button up, set the variable to the agent's Teams link and redeploy the code app from
   source (see [`code-app/README.md`](code-app/README.md)).

## Using it

**As a submitter**
- **Start**: open *Agentic Use Case Intake* in Teams or Microsoft 365 Copilot and say *"I have an
  idea for an agent"*.
- **Answer**: reply in your own words. Choose "Not sure" whenever you don't know.
- **Confirm**: check the summary and the recommendation, then say *yes* to submit.
- **Follow up**: ask *"What's the status of AUC-01042?"*, or open **My submissions** in the Studio app.

**As a reviewer**
- **Triage**: open *Agentic Use Case Studio*, then work through the **Inbox**, filtering by status,
  tool, credit band and audience, and sorting by value or priority.
- **Review**: open an idea to see the rationale, the solution shape, the value estimate and its
  drivers, credit drivers, assumptions and target systems.
- **Decide**: set the status, record the **final tool, app platform and data store** when they
  differ from the agent's recommendation, record the **validated annual value**, and ask for information when needed.
- **Prioritize**: use the **Overview** and the **Portfolio matrix**.

**Presenting it**: [`docs/deck/Agentic-Use-Case-Intake.pptx`](docs/deck/Agentic-Use-Case-Intake.pptx)
is an 8-slide overview for customers: the problem, how it works, what's in the box, value and cost, and
how to make it yours.

## Customizing

| To change | Edit | Then |
| --- | --- | --- |
| Tool selection, solution shape, value or credit rules, interview questions, glossary | `rubric/*.md` | `python scripts/build_agent.py`, then `pac copilot push` from `agent/intake-agent` and publish the agent |
| How use cases are saved or looked up | `skills/*/SKILL.md` | `python scripts/sync_skills.py` (no agent republish needed) |
| Credit band thresholds | `rubric/credit-estimation.md` | as for the rubrics |
| Blended hourly cost, value bands, value score | `rubric/value-estimation.md` | as for the rubrics |
| App platforms and data stores you standardize on | `rubric/solution-shape.md` (and the `sams_appplatform` / `sams_datastore` choices in `scripts/schema_def.py`) | as for the rubrics; run `scripts/create_schema.py` for new choice options |
| Microsoft Learn knowledge snapshots | `scripts/fetch_learn_knowledge.py` | then `build_agent.py`, push and publish |
| The code app | `code-app/src` | see [`code-app/README.md`](code-app/README.md) |

The scripts read `DATAVERSE_URL` and `TENANT_ID` from a `.env` file (see `.env.example`), sign in once
with a device code, and reuse the cached token. `scripts/schema_def.py` is the single definition of the
tables and choices, and `scripts/create_schema.py`, `create_roles.py` and `create_mda.py` rebuild the
Dataverse side idempotently.

## Testing

- **Evaluate tab**: import [`evals/intake-agent-single-turn.csv`](evals/intake-agent-single-turn.csv) in
  Copilot Studio → agent → **Evaluate** → *New evaluation* → *Single response*.
- **End to end**: run the 12 personas in [`evals/intake-agent-personas.md`](evals/intake-agent-personas.md).
  They cover an HR FAQ, an IT help desk, invoice exceptions, a public website bot, a pure workflow, a
  SaaS product, a vague idea and guardrail cases. Include a run as a **Submitter-only** test user,
  because System Administrators bypass the role boundary.

## Notes and limitations

- **This harness charges for every turn.** Agents on the Microsoft Copilot harness consume Copilot
  Credits for build, test, evaluation and every conversation, for licensed and unlicensed users alike.
  A structured interview on its own would fit the Standard harness; this harness is used for the
  reasoning and recommendation step. Cap the agent.
- **Security relies on the Submitter role.** The agent's Dataverse MCP tool is limited to an allowed
  list of tools (no delete or schema tools), and it calls Dataverse **as the signed-in user**, so the
  *Submitter* role is the real boundary: users can only create and read their own use cases.
- **Business skills are in preview.** If they're not available in your environment, copy
  `skills/*/SKILL.md` into the agent as inline skills (`behaviors/`) and remove the "open the business
  skill" step from its instructions.
- **"My submissions" matches on the sign-in address (UPN).** The agent saves the address it gets from
  *Get my profile (V2)*. Ideas submitted under a different email typed into the chat won't show there,
  but reviewers still see them.
- **The intake agent link is set at build time.** Code apps can't read environment variables at
  runtime here, so see *After importing*, step 5.
- **Quick find** on use cases searches the title only.
- **Amounts use the environment's base currency.** The agent sends plain numbers and Dataverse applies
  the default currency. Portfolio totals in the Studio app use the base-currency values.
- **Recommendations and value estimates are indicative.** The CoE records the final decision in *Final
  Tool* and *Validated Annual Value*, and *Rubric Version* records which rubric produced each
  assessment.

Out of scope by design: building the recommended agent, pricing quotes, approval workflows,
notifications, and duplicate-idea detection. The data model leaves room for them later.

## License

[MIT](LICENSE). Provided as is: see the [disclaimer](#agentic-use-case-intake) at the top of this page.
