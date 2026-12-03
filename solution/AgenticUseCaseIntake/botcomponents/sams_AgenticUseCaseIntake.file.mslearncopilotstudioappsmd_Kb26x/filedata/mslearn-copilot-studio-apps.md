# Microsoft Learn - Copilot Studio apps and Copilot Managed Runtime

Building apps in Copilot Studio and how Copilot Managed Runtime hosts and governs them.

Snapshot of Microsoft Learn pages retrieved 2026-12-03 (CC BY 4.0). Sources:
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/apps-overview
- https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/overview


---

Source: https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/apps-overview

# Apps overview - Microsoft Copilot Studio | Microsoft Learn

The app creation experience in Microsoft Copilot Studio helps you build functional apps that solve business problems. Describe your requirements in natural language to get started. Copilot Studio might ask clarifying questions and propose an approach before generating an interactive app preview. You can then refine the app through conversation, publish it, and share it.

Apps created in Copilot Studio use Microsoft-hosted infrastructure that supports identity, governance, approved connectivity, and app inventory for administrators.

## Prerequisites

- Get access to Microsoft Copilot Studio.

Note

- App creation is powered by the Microsoft Copilot harness. Usage-based billing applies to using, building, previewing, and testing apps. These actions might consume Copilot Credits. Learn more in [Overview of usage-based billing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview).
- For the most complete and up-to-date Copilot Credits licensing and billing information, refer to the [Copilot Credits Guide](https://go.microsoft.com/fwlink/?linkid=2368800).

## Benefits of building apps in Copilot Studio

| Benefit | What it means |
| --- | --- |
| **Start with a description** | Describe your business need in plain language. The agent generates a working app that includes a data model, logic, and user interface. |
| **Preview as you build** | Use the interactive preview while the app takes shape. |
| **Work in one place** | Build the app, talk to the agent, and manage data and connections in the same experience. Changes stay synchronized across the app. |
| **Get AI assistance** | Use suggestions, code generation, and guided problem-solving based on your business context. |
| **Connect to approved data sources** | Data access uses the signed-in user's existing permissions. |
| **Publish and share** | Publish a stable version of the app and share it with selected people and groups. |

## App authoring surface

App creation begins as a conversation. After the agent has enough information to produce a first draft, the experience presents the app preview along with the available editing, publish, and share actions.

| Number | Purpose |
| --- | --- |
| 1 | Answer questions, request app changes, and attach files for context in the conversation area. |
| 2 | Select the dropdown menu to view the app's metadata and settings, and access the **Data** and **Connections** views. |
| 3 | Validate app features, behavior, and connected data in the interactive app preview. |
| 4 | Switch between the app preview and the underlying code. |
| 5 | Play, share, and publish the app. |



Learn how to [create an app](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/create-app) and [publish and share an app](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/publish-share-app).

## Environments and app governance

By default, Copilot Studio creates your app in your personal environment, so you can start building without choosing or managing an environment. Your app follows the data and sharing policies of the environment it's built in set by your admin.

Published apps use Microsoft-hosted infrastructure and approved application dependencies. Copilot Studio also provides app inventory and policy information to administrators.

When an app connects to organizational data, it uses the signed-in user's identity. Publishing or sharing an app doesn't give users permission to data that they couldn't otherwise access.

## Related information

- [Create an app in Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/create-app)
- [Publish and share an app in Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/publish-share-app)
- [FAQ for apps in Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/faq-apps)

---

Source: https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/overview

# What is Microsoft Copilot Managed Runtime | Microsoft Learn

Copilot Managed Runtime hosts Microsoft 365 line-of-business applications that automatically inherit organizational governance, security, and compliance controls from the moment they're created. Whether you build an app through Copilot Cowork, Microsoft Copilot Studio, Copilot Code, or the Copilot Managed Runtime SDK, the resulting app runs in a Microsoft-hosted environment, uses Microsoft Entra authentication, follows tenant governance policies, and is visible to admins in the Microsoft 365 admin center for monitoring and management.

Copilot Managed Runtime provides a unified experience for makers, developers, admins, and users. Organizations can accelerate app creation while maintaining centralized oversight, security, lifecycle management, and compliance controls.

This article explains the entry points where you can **create** apps, the unified location where you can **find and run** apps already available to you, and further resources for Copilot Managed Runtime users, makers, developers, and administrators.

## Four ways to create an app

| Entry point | Who it's for | How it works |
| --- | --- | --- |
| **Build apps in Cowork** | Business users who want to describe an app in a chat and keep working | From a Cowork session, ask for an app (or use the App skill). Cowork builds the app, lets you preview it, and helps you publish and share it. |
| **Create apps in Microsoft Copilot Studio** | Makers who want more control over the build, preview, and publish steps | Sign in to Copilot Studio, turn on the **Preview** experience, and select **Apps** in the navigation. Describe the app in natural language or start from existing data; Copilot Studio proposes a plan, generates a draft, and lets you refine it in an interactive preview before you publish and share. More information: [Create an app in Microsoft Copilot Studio (preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/create-app). |
| **Build apps with Copilot Code** | Business users and professional developers who want to build and publish an app with an AI coding agent | Start a cloud session for a maker experience similar to Cowork, or use Copilot Code locally for a more code-oriented workflow. More information: [Build and publish apps to Copilot Managed Runtime](https://learn.microsoft.com/en-us/copilot/code/use-code#build-and-publish-apps-to-copilot-managed-runtime). |
| **Develop with the Copilot Managed Runtime SDK and CLI** | Professional developers who want a code-first workflow | Install the `ms` CLI (`@microsoft/cmr-cli`) and the `@microsoft/cmr-apps` SDK to scaffold, build, and deploy an app from the command line, manually or with the coding agent plugin. More information: [Copilot Managed Runtime SDK overview](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/apps/). |

All four paths produce the same kind of artifact: an app that runs in Copilot Managed Runtime, inherits your tenant's default governance policy (approved connectors, sharing rules, content security policy), and shows up in the admin inventory described below.

Teams that use GitHub Enterprise Cloud can keep their source, reviews, and repository policies in GitHub while using platform-managed builds. See [Integrate Copilot Managed Runtime apps with GitHub](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/apps/github-integration) for repository choices and administrator and developer setup.

## One place to find and run your apps

Regardless of how an app was created, people go to one place to see the apps they have access to and open them: the **Copilot Managed Runtime portal** at [`https://managedapps.cloud.microsoft`](https://managedapps.cloud.microsoft/). This portal is the day-to-day landing page for app users, separate from the developer tools used to build an app and separate from the admin center used to govern it.

## Roles and experiences

The following table summarizes the roles and Microsoft surfaces involved in creating, developing, using, and governing apps in Copilot Managed Runtime.

| Role | Where they work | What they do |
| --- | --- | --- |
| **User** | [managedapps.cloud.microsoft](https://managedapps.cloud.microsoft/) | Finds and opens the apps they can access. |
| **Maker/business user** | [Copilot Cowork](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/use-cowork#build-apps-with-app-builder-frontier) or [Copilot Code cloud sessions](https://learn.microsoft.com/en-us/copilot/code/use-code#build-and-publish-apps-to-copilot-managed-runtime) | Describes an app in chat and lets the coding agent create it. |
| **[Maker](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/apps-overview)** | Microsoft Copilot Studio | Uses the **Create apps** tile to build an app from natural language or existing data, then previews, publishes, and shares it. |
| [**Professional developer**](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/apps/) | CLI/SDK (`ms` CLI, `@microsoft/cmr-apps`) | Scaffolds, codes, and deploys an app, optionally with an AI coding agent. |
| **[Admin](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/apps/)** | Microsoft 365 admin center (**Apps &gt; All apps**) | Sees every app built with Copilot Managed Runtime across the tenant, reviews governance defaults, monitors health, and manages security and compliance - no matter which surface built the app. |

For the full picture of concepts, governance, and administration, start with [Copilot Managed Runtime overview](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/apps/), which provides further technical details for admins and developers.

## Related information

- [Copilot Managed Runtime overview and key concepts for admins](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/apps/)
- [Copilot Managed Runtime SDK overview](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/apps/)
- [Build apps with app builder (Frontier)](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/use-cowork#build-apps-with-app-builder-frontier)
- [Create an app in Microsoft Copilot Studio (preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/create-app)
- [Build and publish apps to Copilot Managed Runtime with Copilot Code](https://learn.microsoft.com/en-us/copilot/code/use-code#build-and-publish-apps-to-copilot-managed-runtime)
