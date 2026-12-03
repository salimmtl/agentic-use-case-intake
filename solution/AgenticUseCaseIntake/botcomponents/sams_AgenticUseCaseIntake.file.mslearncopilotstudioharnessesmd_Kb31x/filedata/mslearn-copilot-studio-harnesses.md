# Microsoft Learn - Copilot Studio harnesses

The three Copilot Studio harnesses (Microsoft Copilot, Customer Conversation, Standard), how to choose between them, the Customer Conversation harness, and usage-based billing.

Snapshot of Microsoft Learn pages retrieved 2026-12-03 (CC BY 4.0). Sources:
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/choose-harness
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview-customer-conversation
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview


---

Source: https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview

# Harnesses in Copilot Studio - Microsoft Copilot Studio | Microsoft Learn

Whatever you build in Microsoft Copilot Studio, a harness powers it behind the scenes. You design your agent or workflow, while the model you select supplies the reasoning and generation. The harness is a *runtime* that exists between the two: it determines when to call the model, what components to send it, interprets what comes back, and calls the right tools.

Note

This article applies to multiple [harnesses](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview). The harness you use affects the billing, features, and capabilities of what you build.

## What runs on a harness

Everything you build in Copilot Studio runs on a harness:

- The **Microsoft Copilot harness** powers agents and workflows built for reasoning-heavy, multi-step work.
- The **Customer Conversation harness** powers agents that answer questions and resolve issues for customers over voice and chat.
- The **standard harness** powers rule-based agents and agent flows.

The rest of this article focuses on how the three harnesses differ so you can choose the right one for what you're building.

## Why the harness matters

The harness you build on affects several things you care about as a builder:

- **How your work gets done.** Some harnesses follow the rules, branches, and steps you define in an agent or workflow. Others can take a goal, break it into steps, and adjust as they go.
- **How much work you can automate end to end.** A more capable harness can handle longer, multistep business processes across tools, files, and intermediate decisions, and recover when something doesn't go as planned.
- **What experiences you can build out of the box.** Capabilities like creating and editing files, using skills, remembering context, and orchestrating tool calls depend on the harness.
- **How your usage is billed.** Different harnesses use different pricing. Learn more in [Usage-based billing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview) and [Licensing for agents powered by the standard harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing).

## Microsoft Copilot harness

The Microsoft Copilot harness is the most capable option, built for reasoning-heavy agents and workflows that need to complete complex business processes. Instead of following only a fixed script, it can take a goal, break it into steps, call the right tools across connectors, knowledge, MCP, and [connected agents](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-add-other-agents), and adjust when a step fails or a request changes. It natively creates and edits Word, Excel, PowerPoint, and PDF files, supports [skills](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-overview) and [memory](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/memory-overview), and runs each task in a secure sandbox governed by Copilot Studio. Agents and workflows on this harness use Copilot Credits. It's the best fit for scenarios such as an accounts payable process, where an agent or workflow reads invoices, matches them to purchase orders, and routes exceptions for approval.

## Customer Conversation harness

The Customer Conversation harness is best when your agent needs predictable responses for defined topics while still providing a fluid, natural-language conversation over voice or chat. It uses a multi-agent architecture with specialized sub-agents that can each have their own escalation path to reach human representatives, like in contact centers or customer service. The harness can call tools across connectors, knowledge, MCP, and connected agents, and it supports skills and memory. Use it when you want to publish an agent on a website so customers can chat with it, or assign it a phone number so customers can call it. If the agent can't resolve a customer's question or issue, it can route the conversation to a human representative through the appropriate escalation path. Agents on this harness use [Copilot Credits](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview). Learn more in [Agents powered by the Customer Conversation harness overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview-customer-conversation).

## Standard harness

The standard harness is a dependable option for rule-based agents and structured, repeatable workflows or conversations, where you want predictable behavior for well-understood requests. You define the topics, prompts, and paths so the experience responds consistently, and it can draw on your existing prompt library and enterprise knowledge. It's a good fit for scenarios such as an internal help-desk experience that answers common questions and routes simple requests through a workflow.

Learn more in [Access standard agents and agent flows](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/switch-experiences).

## Compare harnesses

Choose the harness based on what you're building:

- **Microsoft Copilot harness** when your agent needs to reason through longer tasks, work across several tools, handle files, or automate a real business process end to end.
- **Customer Conversation harness** when your agent needs to answer questions and resolve issues for your customers over voice and chat, with the option to escalate to a human representative.
- **Standard harness** when your scenario is well-defined and rule-based, and you want consistent, predictable answers.

| Considerations | Microsoft Copilot harness | Customer Conversation harness | Standard harness |
| --- | --- | --- | --- |
| **Best for** | Complex, multi-step business processes | Customer-facing, contact-center-style scenarios over voice and chat | Rule-based agents and structured conversations |
| **How it works** | Reasons through a goal on its own, step by step | Multi-agent architecture that can escalate to a human representative | Follows the topics and rules you define |
| **Recovers from problems** | Retries and finds alternative paths automatically | Escalates to a human representative through a defined path | Follows the paths you built |
| **Works with files** | Creates, edits, and reasons over Word, Excel, PowerPoint, and PDF files | Not a focus | Not a focus |
| **Skills and memory** | Yes | Yes | Not a focus |
| **Publishing** | Internal teams or external customers | Website chat or a phone number | Internal teams or external customers |
| **Billing** | [Overview of billing for agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview) | [Copilot Credits](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview) (usage-based) | Described in [Licensing for agents powered by the standard harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing) |

## Related information

- [Agents overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-overview)
- [Workflows overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flows-overview)
- [Agents powered by the Customer Conversation harness overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview-customer-conversation)
- [Microsoft Copilot Plugin Catalog](https://aka.ms/plugins)
- [Copilot Studio licensing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)
- [Usage-based billing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview)
- [Compare Copilot Studio agent harnesses](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/choose-harness)

---

Source: https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/choose-harness

# Compare Copilot Studio agent harnesses - Microsoft Copilot Studio | Microsoft Learn

A harness is the operating layer between the model and the agent's configuration in Microsoft Copilot Studio. It determines how the model receives context, uses instructions and tools, interprets results, and moves through a task toward completion. Put simply, the model provides the reasoning capability, while the harness equips and directs it.

## Standard vs. Microsoft Copilot harness

The standard harness and the Microsoft Copilot harness are two authoring and runtime options in Copilot Studio. Both are built for task-based, multistep agents that create real business value.

- **Standard harness**: Supports consistent, reliable execution of multistep business processes, particularly when working with a bounded set of data, documents, and tools. Its context is distributed across topics, variables, subagents, tools, and other components, giving makers granular control but requiring them to be a little more hands-on when designing the end-to-end goal of the agent.
- **Microsoft Copilot harness**: Extends the capabilities of the standard harness to a larger operating scale. It supports longer-running tasks, larger files and datasets, agentic loops that allow for multiple AI tasks in parallel, iterative reasoning, persistent memory, and ongoing subagent conversations with shared context.

## Key principles for choosing a harness

Choose the standard harness when the work is relatively short and bounded, and when established channels and explicit control matter most. Choose the Microsoft Copilot harness when the task is long-running, coordination-heavy, reasoning-intensive, or requires the agent to iteratively evaluate and refine its work to reach an outcome. The Microsoft Copilot harness is particularly useful when the process isn't yet fully optimized, and AI can identify opportunities for improvement.

Both harnesses allow for predictable, deterministic responses through predefined topics in the standard harness or workflows in the Microsoft Copilot harness. Reasoning models and some emerging agentic capabilities are available only through the Microsoft Copilot harness.

### Start with the scenario

Start with the business process and the behavior the agent must exhibit. Both harnesses can plan, call tools, and combine AI with deterministic steps. Some agents encountering blockers today might benefit from migration to the Microsoft Copilot harness. However, without optimization, a more capable harness can overwork a simple problem, increasing Copilot Credit consumption and latency without improving the outcome. The decision is whether the task's scale, context demands, and coordination needs justify the Microsoft Copilot harness, or whether the standard harness provides the more responsive and controlled fit to achieve the desired outcome.

### Match capabilities to task weight

Consider task weight when choosing a harness. Lighter tasks typically use a bounded working set, stable action set, and have a primary outcome. Heavier work usually runs longer, spans multiple systems, requires deeper analysis and iterative looping on larger files, and produces multiple outputs. The more the work resembles the latter, the stronger the case for the Microsoft Copilot harness.

### Use agentic loops for adaptive paths

With an agentic loop, an agent evaluates its progress, interprets intermediate results, and determines whether to continue, try a different approach, delegate work, or stop. This approach is valuable when you can't fully specify the correct sequence of actions in advance or when the process might unfold differently each time you perform it.

The Microsoft Copilot harness provides the following capabilities:

- **Dynamic orchestration**: The orchestrator manages reasoning and communication throughout the task, maintaining unified context as work flows back from connected agents. Both harnesses can adapt at runtime, but the standard harness typically requires makers to explicitly design paths and context handoffs. In the Microsoft Copilot harness, the orchestrator adapts based on the results it receives.
- **Secure data processing**: A Bash container provides access to tools and libraries that aren't available in the standard harness. For example, an agent can generate or edit documents as part of completing an outcome.
- **Larger shared context**: The agent can work across large files, source data, tool results, generated outputs, and subagent work. Persistent memory can retain useful insights across runs. Together with whole-file reasoning and the Bash container's file system, these capabilities support agentic solutions that weren't previously possible.

The standard harness can still use agent flows, retries, tool chaining, and reasoning. The distinction isn't simply whether repetition is possible, but where adaptation is managed, how much data can be processed, and which tools are available. Makers define more of the path and context handoffs in the standard harness, while the Microsoft Copilot harness gives the orchestrator greater responsibility for determining the next best action.

### Consider consumption and governance

Harness selection can affect Copilot Credit consumption. Microsoft Copilot harness solutions use usage-based billing for AI-based creation and use. Standard harness agents retain the pre-existing Copilot Studio licensing model. Consider expected task volume, model and runtime needs, context breadth, tool use, consumption controls, and the organization's governance requirements.

Evaluate usage across the full agent lifecycle, including building, testing, evaluating, and running the agent. Governance shouldn't focus only on whether makers can select a harness. It should establish appropriate environments, capacity controls, architecture reviews, evaluation requirements, security guardrails, and consumption accountability as solutions move from experimentation to production.

Learn more in [Govern Copilot Credit consumption for agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/govern-credit-consumption).

### Migrate only for a scenario-level benefit

Migration of any standard harness agents to Microsoft Copilot harness agents should be driven by a clear benefit such as better quality, more efficient orchestration, long-running execution, or access to a specific reasoning model or needed new capability. A functioning standard harness agent doesn't need to move simply because another harness is available.

Treat migration as re-architecture rather than component conversion. First define the agent's required tasks, outcomes, boundaries, risks, and evaluation criteria. Then inventory the purpose of the existing topics, flows, variables, and prompts. Map the required capabilities into instructions, skills, tools, workflows, memory, code execution, and connected agents. The migration is complete when the rebuilt agent performs its core journeys successfully, not when every old component is mechanically reproduced.

## Compare harness tradeoffs

The standard harness lets architects define and inspect more of the execution path. The Microsoft Copilot harness lets them define the outcome and delegate more decisions about how to reach it. Neither is universally better—the right choice depends on the business process.

| Tradeoff | Standard harness | Microsoft Copilot harness |
| --- | --- | --- |
| Best-fit gain | An agent that tackles short, straightforward tasks, structured conversations, and bounded processes. | Advanced coordination for long-running, complex, multistep business processes across tools, systems, and outputs. |
| When the scenario is too complex | Context is distributed across topics, tools, prompts, variables, and subagents. Makers retain direct control but must reconcile more of the context and exception logic as the process grows. | Ideal for complex scenarios. Dynamically plans, selects tools, leverages memory, and recovers from exceptions, reducing overall guidance required by the maker. |
| When the scenario is too simple | Ideal for simpler scenarios. Provides a proportionate runtime for short-running, straightforward tasks. | May introduce unnecessary reasoning, latency, and Copilot Credit consumption without materially improving the result. |
| Control and adaptability | Offers tighter control, but unexpected conditions generally require additional authored logic. | Continuously reasons from the latest state and can adapt when information, requests, or intermediate results change. It might retry a failed tool call, select another path, or resume after a conversational detour, but its execution path can be less predictable for agent-only solutions. |
| Latency and consumption profile | Well suited to high-traffic, user-facing scenarios where responsive interaction is important. | Longer latency and higher Copilot Credit consumption can be justified when advanced reasoning, large file processing, and orchestration create measurable value, but might be excessive for lightweight interactions. |
| Capability and maturity | Provides established features and channels, but some advanced models and new agentic capabilities aren't available. | Provides access to the latest agentic capabilities and reasoning models, but customers should validate required features and channels as the experience matures. |

For existing agents, migration should be a business-case decision, not a default upgrade. Move only when a demonstrated improvement justifies the additional Copilot Credit consumption, testing, and governance requirements.

## Explore standard harness scenarios

These canonical scenarios show where the standard harness is the proportionate choice.

- **HR intake and routing bot.** An employee reports an HR issue, and the agent must always collect the required information, apply predefined routing logic, and hand the case to the correct process. The agent shouldn't improvise a resolution from general knowledge. This example illustrates the standard harness's current strength in rule-based, topic-driven conversations. Choose the standard harness when the ordered conversation and deterministic handoff are the product requirement.
- **An existing production agent that depends on established channels or features.** A deployed service or support agent already depends on a publishing channel, rich UI, topic structure, system variables, or another established standard harness capability that isn't yet available or fully mature in the Microsoft Copilot harness experience. The safest choice is to preserve the working implementation until the required capability and migration path are available. Choose the standard harness when continuity and validated feature coverage outweigh the potential benefit of the new orchestration stack.
- **A predictable agent or agent flow with bounded reasoning.** A maker needs an agent that answers from known business knowledge, follows explicit instructions, and invokes a small, stable set of actions. The scenario doesn't require broad source aggregation, deep analysis, or several deliverables. The standard harness can be the more proportionate choice, particularly where predictable behavior is a priority. The presence of connectors, MCP servers, or some dynamic planning doesn't by itself require the Microsoft Copilot harness. The decision should turn on whether the scenario requires continuous replanning, advanced recovery, or capabilities that are specific to the newer runtime. Choose the standard harness when the work is structured and the value comes from consistency rather than autonomous planning.

## Explore Microsoft Copilot harness scenarios

These canonical scenarios show where the scale, context, and coordination demands justify the Microsoft Copilot harness.

- **End-to-end customer meeting preparation.** An agent analyzes relevant emails, meeting notes, CRM updates, and support incidents; identifies deal status, risks, and competitive threats; creates a briefing document and client-ready presentation; and sends a concise summary with recommended actions. This task is an example of a coordinated task that combines context, models, tools, and runtime. Choose the Microsoft Copilot harness when the agent must plan and complete a multi-source, multi-output business process.
- **A deep compliance or operational audit.** An agent aggregates several years of operational records, recomputes measures, checks thresholds, correlates findings with permit or policy conditions, writes a full audit report, and distributes results through multiple channels. Internal query-type guidance classifies this task as heavy work: broad aggregation, deep reasoning, and many outputs. Choose the Microsoft Copilot harness when the process is long-running, analysis-heavy, and requires coordinated execution across tools.
- **Accounts payable reconciliation and exception handling.** An agent manages an invoice from receipt through approval. It reads the invoice, extracts key details, locates the corresponding purchase order, and verifies that the supplier, amounts, quantities, and payment terms match. It records the results in an Excel reconciliation file and prepares approval documentation. If information is missing or records don't match, the agent adapts its plan by consulting connected systems or specialized agents to resolve gaps. Skills encode the organization's procedures, while tools, workflows, and the agent sandbox provide access, repeatable execution, and exact computation. Memory can preserve relevant user-specific preferences or corrections across interactions, while the agent's working context carries information during the current process. Predictable approval, record-creation, and notification steps can remain in a deterministic workflow, while the agent reasons through discrepancies, missing information, and exceptions. Choose the Microsoft Copilot harness when an agent must take ownership of a complex business outcome, coordinate several tools, create or update business documents, and recover from exceptions that can't be fully anticipated.
- **Data curation as a joint harness experience.** An organization uses high-volume standard harness agents to support responsive, user-facing business processes, but the agents depend on large Excel workbooks and disorganized SharePoint repositories. A Microsoft Copilot harness agent runs autonomously on a schedule to analyze the files, transform workbook data into structured Dataverse tables, reorganize repository content, apply metadata and tags, prepare documents, and improve the signals used for search and retrieval. The curated information then becomes a higher-quality data foundation for the standard harness agents. This architecture applies each harness where it creates the most value. The Microsoft Copilot harness handles the large-context, long-running curation work that would otherwise require the standard harness to process smaller batches through multiple prompts, handoffs, and exception paths. The standard harness remains the responsive and controlled conversational layer serving a high volume of users. Choose this combined approach when poor data organization or retrieval quality is limiting an otherwise well-suited standard harness scenario.

## Compare harnesses at a glance

| Comparison | Standard harness | Microsoft Copilot harness |
| --- | --- | --- |
| What it is | A dependable runtime for rule-based agents, structured conversations, and agent flows. | An advanced runtime for reasoning-heavy agents and workflows that complete complex, long-running business processes. |
| Typical cadence | Usually short interactions with few steps and one primary output. | Usually long-running work with multiple steps, tools, iterative loops, parallel work, and outputs. |
| Context | Context is distributed across topics, variables, tools, and subagents, so makers manage the handoffs. | Supports a larger shared context across files, source data, tool results, generated outputs, long-running interactions, and subagent work. Persistent memory can retain useful insights across runs. |
| Control and adaptability | Offers tighter control, but unexpected conditions generally require additional authored logic. | Continuously reasons from the latest state and can adapt when information, requests, or intermediate results change. Its execution path can be less predictable for agent-only solutions. |
| Use when | Consistency, explicit control, responsive interaction, proven channels, or established features are priorities. | The agent must process large files, run for longer periods, adapt to changing information, recover from failures, create or modify documents, or own a business outcome end to end. |
| Caveats | Complex scenarios can require extensive custom routing, context handoffs, and exception logic. | Simple scenarios can incur unnecessary reasoning, latency, and Copilot Credit consumption without materially improving the result. Customers should also validate required features and channels as the experience matures. |
| Example scenarios | HR intake and routing, internal help desk, predictable support conversations, and existing production agents that depend on established features or channels. | Customer meeting preparation, accounts payable reconciliation, compliance audits, and cross-system processes that produce multiple deliverables and actions. |

Learn more:

- [Compare harnesses](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview#compare-harnesses)
- [Comparison of features: Standard vs. Microsoft Copilot harnesses](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview#comparison-of-features-standard-vs-github-copilot-harnesses)

## Related information

- [Harnesses in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)
- [Understand orchestration patterns](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/understand-harnesses)
- [Licensing for agents powered by the standard harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)
- [Overview of usage-based billing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview)
- [Agents overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-overview)
- [About agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview)

---

Source: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview-customer-conversation

# Agents powered by the Customer Conversation harness overview - Microsoft Copilot Studio | Microsoft Learn

Use the Customer Conversation harness when your agent needs to answer questions and resolve issues for your customers over voice and chat. An agent built on this harness is called a **Customer Assist Agent**.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview).

## What is the Customer Conversation harness?

The Customer Conversation harness is best when your agent needs predictable responses for defined topics while still providing a fluid, natural-language conversation over voice or chat. It uses a multi-agent architecture with specialized sub-agents, each with its own escalation path to route unresolved customer questions or issues to a human representative, like in contact centers or customer service. The harness can call tools across connectors, knowledge, Model Context Protocol (MCP), and connected agents, and it supports skills and memory. Use it when you want to publish an agent on a website so customers can chat with it, or assign it a phone number so customers can call it. Agents on this harness use [Copilot Credits](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview).

## Key concepts

Agents powered by the Customer Conversation harness are organized around their core components. You can configure the following from the **Build** tab:

- **Instructions**: Define the primary agent's identity, tone, scope, and behavior. Only the primary agent's instructions can include modality-specific guidance, separated into Speech and Chat tabs. Learn more in [Configure agent details and instructions (Customer Conversation)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-instructions-customer-conversation).
- **Knowledge**: Connected data sources ground the agent's responses in your organization's data. Speech channels don't support end-user sign-in, so knowledge sources that require end-user credentials only work for Chat conversations. Learn more in [Add knowledge to an agent (Customer Conversation)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/knowledge-add-customer-conversation).
- **Tools and skills**: Tools let the agent perform actions and connect to services, including prebuilt contact-center tools like **Escalate** (to Teams Phone, email, or a live agent through Customer Engagement) and **Biometric Authentication** (caller authentication). The **Microsoft IQ** section lets you connect the agent to **Foundry IQ**, a managed knowledge layer that gives permission-aware, cited answers from your organization's data. Learn more in [Connect to Foundry IQ (Customer Conversation)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/foundry-iq-connect-customer-conversation). Skills define reusable structured behaviors, including generative skills and deterministic skills (topics).
- **Sub-agents and connected agents**: Add specialist agents to handle focused intents. A sub-agent shares configuration, deployment, and ALM with its primary agent. A connected agent, such as an agent hosted in Azure AI Foundry, keeps independent configuration and ALM so it can be reused across multiple orchestrations. Learn more in [Connected agents overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-add-other-agents).
- **Events**: Turn built-in responses for common conversation moments on or off, such as **Conversation Start**, **End of Conversation**, and **On Error**. Learn more in [Events overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/events-overview-customer-conversation).

## Agent authoring surface

Agents powered by the Customer Conversation harness use a tab-based surface for building and managing:

| Tab | Purpose |
| --- | --- |
| **Build** | Configure the primary agent's identity, knowledge, tools, skills, and sub-agents or connected agents |
| **Preview** | Test the agent interactively in a preview chat interface |
| **Evaluate** | Create and run test sets to measure agent quality |
| **Deploy** | Deploy the agent to Speech and Chat channels |
| **Monitor** | Review recent and live conversation activity |

## Agent lifecycle

Building an agent with the Customer Conversation harness follows this general flow:

1. **Create**: Start from the Copilot Studio home page or the Agents tab, and describe your agent in natural language to generate a starting primary agent, or start from a blank agent.
2. **Build**: Configure the primary agent's instructions, knowledge, tools, and skills, then add sub-agents or connect existing agents to handle specialist intents.
3. **Test**: Use the **Preview** tab to test conversations interactively, and the **Evaluate** tab to run test sets and review pass/fail results.
4. **Publish**: Use the **Deploy** tab to publish the agent to Speech and Chat channels.
5. **Monitor**: Use the **Monitor** tab to track live and recent conversation activity after deployment.

## Related information

- [Create a new agent (Customer Conversation)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/build-new-agent-customer-conversation)
- [Configure agent details and instructions (Customer Conversation)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-instructions-customer-conversation)
- [Add knowledge to your agent (Customer Conversation)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/knowledge-add-customer-conversation)
- [Connected agents overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-add-other-agents)
- [Preview and test an agent (Customer Conversation)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/preview-test-customer-conversation)
- [Overview of usage-based billing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview)

---

Source: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview

# Overview of usage-based billing - Microsoft Copilot Studio | Microsoft Learn

Agents, workflows, and apps powered by the Microsoft Copilot harness and customer conversations handled by Microsoft Contact Center Intelligence use a usage-based billing structure. This article describes how [Copilot Credits](https://aka.ms/CopilotCredits/LicensingGuide) are measured for these experiences.

## What's new

- **Usage-based billing**: Usage is billed based on consumption and measured in Copilot Credits. Creating and using agents, workflows, and apps consumes credits based on usage and rate of consumption. Handling customer conversations also consumes credits based on conversation complexity and modality.
- **Credits cover the full experience**: For experiences powered by the Microsoft Copilot harness, Copilot Credits are charged for large language model (LLM) tokens, tools (including knowledge and MCPs), and the harness itself. Any experience that uses one of these consumes credits.
- **Billing starts when you start building**: Unlike the standard harness, which starts billing after publish, the Microsoft Copilot harness charges credits from the moment you start building. Experiences such as creating an automated solution with natural language, previewing and testing an agent, and generating and creating agent evaluations all consume credits.
- **Scope**: This article covers agents, workflows, and apps powered by the Microsoft Copilot harness and customer conversations handled by the Self-Service/Customer Assist Agent in Microsoft Contact Center Intelligence.

## How Copilot Credits are purchased and managed

Copilot Credits are managed through the [Power Platform admin center](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation). Administrators can allocate credits to environments and monitor usage to ensure that sufficient credits are available. If you need credits assigned to your environment, contact your administrator. Learn more in:

- [Purchase and manage Copilot Credits](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-manage-buy-credits)
- [Manage Copilot Credits and capacity for Copilot Studio](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity)
- [Manage costs for agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/power-platform/admin/manage-usage-github-copilot-harness).
- [Manage costs for agents powered by the Customer Conversation harness](https://learn.microsoft.com/en-us/power-platform/admin/manage-usage-customer-conversation-harness)

## How Copilot Credits are measured

Copilot Credits are the unit that measures usage across agents, workflows, apps, and customer conversations. You calculate the total cost based on the sum of the Copilot Credits your organization uses. The number of Copilot Credits these experiences consume depends on how they are designed, how often they run, and the features they use. You can estimate how much your agent's credit consumption will be by using the [Copilot Credits estimator](https://nptnlopppecostweb.azurewebsites.net/#/estimator).

### Microsoft Copilot harness

Credits charged for each task vary, but you can expect token usage to fall within the ranges shown in the following diagram, depending on task complexity.



### Customer Conversation harness

For the Self-Service/Customer Assist Agent in Microsoft Contact Center Intelligence, credit consumption varies by conversation complexity and modality. The following diagram shows estimated Copilot Credit ranges for light, medium, and heavy customer conversation scenarios across digital, GenAI voice, and premium voice modalities.



## View consumed credits

You can view the total Copilot credits an agent consumes on its **Monitor** page in Copilot Studio. When a breakdown is available, **Monitor** also shows which activities or outcomes consumed the credits. Learn more in [Monitor agent performance overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/analytics-overview).

To view credit consumption across an environment or your tenant, go to **Licensing** &gt; **Copilot Studio** in the Power Platform admin center. Learn more in [Manage Copilot Credits and capacity for Copilot Studio](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-messages-capacity).

Learn more about [how Copilot Credits consumption is enforced](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/enforcement-policy-credits). Find guidance on how to [govern Copilot Credit consumption for agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/govern-credit-consumption).
