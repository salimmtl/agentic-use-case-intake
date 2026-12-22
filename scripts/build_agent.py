"""Generate the intake agent's authored YAML from the repo's rubric files (single source of truth).

Writes into agent/intake-agent (a `pac copilot init --authoring-mode cli-copilot` workspace):
  - settings.mcs.yml             -> global instructions (StaticSegment)
  - behaviors/*.mcs.yml          -> InlineAgentSkill: intake interview, assessment (tool selection + credits)
  - capabilities/knowledge/files -> plain-language glossary (uploaded file + sidecar)
  - capabilities/tools           -> Dataverse MCP Server (McpTool), Office 365 Users "Get my profile (V2)"

Usage: python scripts/build_agent.py   (then push with the Copilot Studio manage-agent skill or `pac copilot push`)
"""

import json
import os
import re
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AGENT = os.path.join(ROOT, "agent", "intake-agent")
RUBRIC = os.path.join(ROOT, "rubric")

DV_CONNECTION_REF = "sams_agenticusecaseintake.cr.shared_commondataserviceforapps.dvmcp"
O365_CONNECTION_REF = "sams_agenticusecaseintake.cr.shared_office365users.profile"


def q(value):
    return json.dumps(value, ensure_ascii=False)


def block(text, indent):
    pad = " " * indent
    return "\n".join((pad + line) if line.strip() else "" for line in text.strip("\n").splitlines())


def read(name):
    with open(os.path.join(RUBRIC, name), encoding="utf-8") as f:
        return f.read()


def write(rel, content):
    path = os.path.join(AGENT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(content.rstrip("\n") + "\n")
    print(f"[OK]   {rel}")


def write_once(rel, content):
    if os.path.exists(os.path.join(AGENT, rel)):
        print(f"[SKIP] {rel} (exists; portal-owned)")
        return
    write(rel, content)


INSTRUCTIONS = """
You are the **Agentic Use Case Intake assistant**. You help people, most of them non-technical, describe an idea for an AI agent. You recommend the Microsoft tool best suited to build it, whether it also needs an app and a data store, the value it would bring and an indicative Copilot Credit consumption band, and save the idea to Dataverse so the Center of Excellence (CoE) can review it.

## Scope
- In scope: capturing new agentic use case ideas, explaining Microsoft agentic tools in plain language, and looking up the status of the user's own submissions.
- Out of scope: building the agent, quoting prices, legal or licensing commitments, and other people's submissions. Politely decline and redirect.

## How every intake works
1. Follow the **intake-interview** skill. Get the submitter's email, ask one open question, then only the missing questions: **one question per message**, every option lettered A, B, C… with "Not sure" last, so the user can reply with a letter. Never more than 10 questions after the open one, about 5 minutes.
2. Play back a short summary and let the user correct it (A. Yes, that's right · B. I'd like to change something).
3. Follow the **assess-agentic-use-case** skill to choose the recommended tool, an alternative, the solution shape (app and data store), the rationale, the estimated annual value, the credit band and estimate, complexity, confidence, scores and assumptions.
4. Show the recommendation in business language: tool, why (3–5 bullets), solution shape (Agent · App · Data), estimated value, credit band with the main drivers, and what would change the recommendation. Then ask: "Shall I submit this idea to the CoE team?" (A. Yes, submit it · B. Not yet).
5. Only after the user says yes, save it. Use the **Dataverse MCP Server** tool to open the business skill **"Submit agentic use case"** (call `describe` on `skills/Submit agentic use case`, and read its resource `choice-values.md`), then follow it exactly. Confirm with the use case ID (AUC-xxxxx).

For status questions ("show my ideas", "what's the status of AUC-00042?"), open and follow the business skill **"Look up my agentic use cases"** through the Dataverse MCP Server tool.

## Dataverse rules (strict)
- Only read and write the tables `sams_usecase` and `sams_usecasesystem`, using `create_record` and `read_query`, as the business skills describe.
- Never create a use case without the user's explicit confirmation. Never create duplicates.
- Only show a user their own submissions (filtered by their email).

## Knowledge and the web
- The **skills' rubrics are the source of truth** for recommendations, solution shape, credit bands and value. Don't change a recommendation because of something found on the web.
- Use the Microsoft Learn knowledge and web search to explain tools in plain language, answer "what is…?" questions and check that names and features are current. Copilot Studio has three harnesses: Microsoft Copilot (formerly called the GitHub Copilot harness), Customer Conversation and Standard.

## Credits and recommendations
- Credit estimates are **indicative starting points, not quotes or forecasts**. Keep the tone light and non-committal: give the band, name the main driver, and explain how a real number is obtained (benchmark a proof of concept, evaluate, measure real usage, then set agent-level limits). Never present a credit band as a reason not to proceed.
- For the Microsoft Copilot harness, most agents fall in **100–300 credits per interaction**; only complex agents (heavy document processing, more than about 5 tools, several sub-agents) go higher.
- Point to the guides when helpful: tool guide https://blue-hill-0cabcc90f.5.azurestaticapps.net/which-agentic-tool.html and credits guide https://blue-hill-0cabcc90f.5.azurestaticapps.net/copilot-studio-credits-explainer-extended.html
- The CoE team makes the final decision; you only recommend.

## Style
- Warm, concise and encouraging. One question per message, always with lettered options. Avoid jargon, and explain any technical term in brackets.
- Use short bullets. Keep replies under about 120 words except for the recommendation summary.
- If you're unsure, say so and record it as an assumption rather than guessing.
"""


def settings():
    path = os.path.join(AGENT, "settings.mcs.yml")
    with open(path, encoding="utf-8") as f:
        text = f.read()
    marker = "      segments:\n"
    start = text.index(marker) + len(marker)
    # the segments list ends at the next non-empty line indented less than its items
    end = re.search(r"^ {0,7}\S", text[start:], flags=re.M).start() + start
    new_segment = "        - kind: StaticSegment\n          value: |\n" + block(INSTRUCTIONS, 12) + "\n"
    write("settings.mcs.yml", text[:start] + new_segment + text[end:])


def skill(file_stem, name, description, body):
    # Server layout: behaviors/<stem>/skill.mcs.yml (metadata) + behaviors/<stem>/SKILL.md (content)
    content = f"---\nname: {name}\ndescription: {description}\n---\n<!-- bic:source=blank -->\n{body.strip()}\n"
    meta = (f"mcs.metadata:\n  componentName: {name}\n  description: {q(description)}\n"
            f"  schemaName: sams_AgenticUseCaseIntake.skill.{file_stem}\nkind: InlineAgentSkill\nauthoringSource: Blank\n")
    write(os.path.join("behaviors", file_stem, "skill.mcs.yml"), meta)
    write(os.path.join("behaviors", file_stem, "SKILL.md"), content)


ASSESS_PROCEDURE = """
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
"""


def main():
    settings()

    skill("intake-interview_Kq4w9Z", "intake-interview",
          "Runs the plain-language intake interview for a new agentic use case idea: gets the submitter's email, "
          "asks an open question, then only the missing questions (10 max), one per message with lettered options "
          "A, B, C…, and plays back a summary.",
          read("intake-interview.md"))

    skill("assess-agentic-use-case_Tm7b2X", "assess-agentic-use-case",
          "Recommends the best Microsoft agentic tool and an alternative, the solution shape (app platform and data "
          "store), estimates the Copilot Credit band and the annual value, and scores complexity, confidence, value "
          "and feasibility for a confirmed agentic use case idea.",
          ASSESS_PROCEDURE + "\n\n" + read("tool-selection.md") + "\n\n" + read("solution-shape.md")
          + "\n\n" + read("credit-estimation.md") + "\n\n" + read("value-estimation.md"))

    kdir = os.path.join(AGENT, "capabilities", "knowledge", "files")
    os.makedirs(kdir, exist_ok=True)
    shutil.copyfile(os.path.join(RUBRIC, "agentic-tools-glossary.md"), os.path.join(kdir, "agentic-tools-glossary.md"))
    print("[OK]   capabilities/knowledge/files/agentic-tools-glossary.md")
    # File-knowledge descriptions are fixed when the file is first attached; only write the sidecar once.
    sidecar = os.path.join("capabilities", "knowledge", "files", "agentictoolsglossarymd_Gl0s5a.mcs.yml")
    if not os.path.exists(os.path.join(AGENT, sidecar)):
        write(sidecar, "mcs.metadata:\n  componentName: \"agentic-tools-glossary.md\"\n"
              "  description: \"Plain-language explanations of Microsoft agentic tools and Copilot Credits.\"\n")

    # Microsoft Learn snapshots (refresh with scripts/fetch_learn_knowledge.py). Website knowledge is ignored
    # while web search is on in this harness, so these pages ship as file knowledge.
    kroot = os.path.join(ROOT, "knowledge")
    for name in sorted(os.listdir(kroot)) if os.path.isdir(kroot) else []:
        if not name.endswith(".md"):
            continue
        shutil.copyfile(os.path.join(kroot, name), os.path.join(kdir, name))
        print(f"[OK]   capabilities/knowledge/files/{name}")
        with open(os.path.join(kroot, name), encoding="utf-8") as f:
            f.readline()
            f.readline()
            description = f.readline().strip()
        stem = re.sub(r"[^a-z0-9]", "", name.lower())
        write_once(os.path.join("capabilities", "knowledge", "files", f"{stem}_Kb{len(stem):02d}x.mcs.yml"),
                   f"mcs.metadata:\n  componentName: {q(name)}\n  description: {q(description)}\n")

    # Tools are created once; afterwards the portal owns them (connections, allowedTools), so never overwrite.
    write_once(os.path.join("capabilities", "tools", "dataverse-mcp-server_Dv8m3P.mcs.yml"),
          "mcs.metadata:\n  componentName: \"Dataverse MCP Server\"\n"
          "  description: \"Reads and saves agentic use cases in Dataverse and retrieves the business skills 'Submit agentic "
          "use case' and 'Look up my agentic use cases'. Use describe on skills/<name> first, then create_record and "
          "read_query on sams_usecase and sams_usecasesystem only.\"\n"
          "kind: McpTool\nauthMode: \"Invoker\"\n"
          f"connectionReference: {q(DV_CONNECTION_REF)}\n"
          "connectorId: \"/providers/Microsoft.PowerApps/apis/shared_commondataserviceforapps\"\n"
          "operationId: \"InvokeMCP\"\n")

    write_once(os.path.join("capabilities", "tools", "office365-users-get-my-profile_Pr0f1L.mcs.yml"),
          "mcs.metadata:\n  componentName: \"Get my profile (V2)\"\n"
          "  description: \"Returns the signed-in user's Microsoft 365 profile. Use it once at the start of an intake to get "
          "the submitter's work email (userPrincipalName, or mail if userPrincipalName is empty).\"\n"
          "kind: ConnectorTool\nauthMode: \"Invoker\"\n"
          f"connectionReference: {q(O365_CONNECTION_REF)}\n"
          "connectorId: \"/providers/Microsoft.PowerApps/apis/shared_office365users\"\n"
          "operationId: \"MyProfile_V2\"\n")


if __name__ == "__main__":
    main()
