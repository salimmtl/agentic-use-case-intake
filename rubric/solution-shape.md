# Solution shape rubric (agent + app + data)

Rubric version: **2026.12-v3**. Sources: *Harnesses in Copilot Studio*, *Apps overview (Copilot Studio)*, *What is Copilot Managed Runtime* and *Architecting agent solutions* (Microsoft Learn, December 2026).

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
