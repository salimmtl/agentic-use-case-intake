"""Refresh the Microsoft Learn knowledge snapshots used by the intake agent.

On the Microsoft Copilot harness, public-website knowledge is ignored while web search is on, so the key
Learn pages are kept as file knowledge (always used) and web search covers everything else.
Writes knowledge/*.md; build_agent.py copies them into the agent. Learn content is CC BY 4.0, so each file
keeps its source URLs and retrieval date.

Usage: python scripts/fetch_learn_knowledge.py
"""

import datetime
import os
import re
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "knowledge")
LEARN = "https://learn.microsoft.com/en-us/"

# file name -> (title, description, [page paths])
SNAPSHOTS = {
    "mslearn-agent-architecture.md": (
        "Microsoft Learn - Architecting agent solutions and choice of agent host",
        "Microsoft guidance on agent architecture principles, agent hosts (Microsoft Copilot, Copilot Studio, Azure), "
        "orchestration harnesses, model choice and cost optimization.",
        ["agents/architecture/", "agents/architecture/host-platform"]),
    "mslearn-copilot-studio-harnesses.md": (
        "Microsoft Learn - Copilot Studio harnesses",
        "The three Copilot Studio harnesses (Microsoft Copilot, Customer Conversation, Standard), how to choose "
        "between them, the Customer Conversation harness, and usage-based billing.",
        ["microsoft-copilot-studio/harnesses-overview", "microsoft-copilot-studio/guidance/choose-harness",
         "microsoft-copilot-studio/agents-experience/overview-customer-conversation",
         "microsoft-copilot-studio/agents-experience/billing-credit-overview"]),
    "mslearn-copilot-studio-apps.md": (
        "Microsoft Learn - Copilot Studio apps and Copilot Managed Runtime",
        "Building apps in Copilot Studio and how Copilot Managed Runtime hosts and governs them.",
        ["microsoft-copilot-studio/apps-experience/apps-overview", "microsoft-365/copilot-managed-runtime/overview"]),
}


def fetch(path):
    url = LEARN + path
    req = urllib.request.Request(url, headers={"Accept": "text/markdown", "User-Agent": "intake-kb/1.0"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        text = resp.read().decode("utf-8")
    text = re.sub(r"\A---\n.*?\n---\n", "", text, flags=re.S)  # front matter
    text = re.sub(r"\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)", "", text)  # linked images
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)  # images (diagrams can't be read from a file)
    # relative links -> absolute, so the agent can cite them
    text = re.sub(r"\]\((?!https?://|#)([^)\s]+)\)", lambda m: "](" + urllib.parse.urljoin(url, m.group(1)) + ")", text)
    return text.strip()


def main():
    os.makedirs(OUT, exist_ok=True)
    today = datetime.date.today().isoformat()
    for name, (title, description, pages) in SNAPSHOTS.items():
        parts = [f"# {title}", "", f"{description}", "",
                 f"Snapshot of Microsoft Learn pages retrieved {today} (CC BY 4.0). Sources:",
                 *[f"- {LEARN}{p}" for p in pages], ""]
        for p in pages:
            parts += ["", "---", "", f"Source: {LEARN}{p}", "", fetch(p)]
        with open(os.path.join(OUT, name), "w", encoding="utf-8", newline="\n") as f:
            f.write("\n".join(parts) + "\n")
        print(f"[OK]   knowledge/{name}")


if __name__ == "__main__":
    main()
