// Builds docs/deck/Agentic-Use-Case-Intake.pptx (8 slides) with pptxgenjs.
// Usage: node docs/deck/build_deck.js   (global modules: pptxgenjs, react, react-dom, react-icons, sharp)
const path = require("path");
const gmods = require("child_process").execSync("npm root -g").toString().trim();
const req = (m) => require(path.join(gmods, m));
const pptxgen = req("pptxgenjs");
const React = req("react");
const ReactDOMServer = req("react-dom/server");
const sharp = req("sharp");
const fa = req("react-icons/fa");

const HERE = __dirname;
const SHOTS = path.join(HERE, "screenshots");
const OUT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(HERE, "Agentic-Use-Case-Intake.pptx");

// Palette: deep navy dominates, Microsoft blue as the single accent, amber for value highlights.
const C = {
  navy: "14213D", navy2: "1F3A5F", ink: "1F2937", muted: "5B6472", line: "D9DEE5",
  paper: "F6F7F9", white: "FFFFFF", accent: "0F6CBD", accentSoft: "E7F0FA", amber: "B7791F", green: "107C10",
};
const HEAD = "Segoe UI Semibold";
const BODY = "Segoe UI";

async function icon(Comp, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + png.toString("base64");
}
const shadow = () => ({ type: "outer", color: "000000", blur: 6, offset: 1, angle: 90, opacity: 0.12 });

function title(slide, text, sub) {
  slide.addText(text, { x: 0.5, y: 0.32, w: 9, h: 0.62, fontFace: HEAD, fontSize: 28, color: C.navy, margin: 0 });
  if (sub) slide.addText(sub, { x: 0.5, y: 0.94, w: 9, h: 0.4, fontFace: BODY, fontSize: 13, color: C.muted, margin: 0 });
}
function footer(slide, n) {
  slide.addText("Agentic Use Case Intake  ·  Power Platform accelerator", {
    x: 0.5, y: 5.25, w: 6, h: 0.25, fontFace: BODY, fontSize: 9, color: C.muted, margin: 0,
  });
  slide.addText(String(n), { x: 8.9, y: 5.25, w: 0.6, h: 0.25, fontFace: BODY, fontSize: 9, color: C.muted, align: "right", margin: 0 });
}
async function iconCircle(pres, slide, Comp, x, y, d = 0.5, bg = C.accentSoft, fg = C.accent) {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bg }, line: { color: bg } });
  slide.addImage({ data: await icon(Comp, fg), x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5 });
}

async function main() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "Agentic Use Case Intake";
  pres.title = "Agentic Use Case Intake — AI intake accelerator";

  // 1 — Title (dark)
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.18, h: 5.625, fill: { color: C.accent }, line: { color: C.accent } });
    s.addText("POWER PLATFORM ACCELERATOR", { x: 0.7, y: 1.15, w: 8, h: 0.35, fontFace: BODY, fontSize: 12, color: "9FB3C8", charSpacing: 4, margin: 0 });
    s.addText("AI use case intake,\nmade simple", { x: 0.7, y: 1.55, w: 8.3, h: 1.6, fontFace: HEAD, fontSize: 42, color: C.white, margin: 0 });
    s.addText("Capture every agentic AI idea in a five-minute conversation, get a recommended tool, an estimated value and a cost band, and give your CoE one place to prioritize.",
      { x: 0.7, y: 3.25, w: 7.6, h: 0.9, fontFace: BODY, fontSize: 15, color: "D6E0EA", margin: 0 });
    s.addText("Copilot Studio  ·  Dataverse  ·  Power Apps", { x: 0.7, y: 4.75, w: 8, h: 0.3, fontFace: BODY, fontSize: 11, color: "9FB3C8", margin: 0 });
  }

  // 2 — The challenge
  {
    const s = pres.addSlide();
    s.background = { color: C.paper };
    title(s, "AI ideas are everywhere. Intake isn't.", "Without a consistent intake, the same three problems show up in most organizations.");
    const cards = [
      [fa.FaInbox, "Ideas arrive everywhere", "Email, chats and meetings. Nothing is captured consistently, so good ideas get lost and duplicates multiply."],
      [fa.FaRandom, "Tools chosen before needs", "Teams pick a platform first. Simple FAQs get over-engineered; complex processes get under-built."],
      [fa.FaBalanceScale, "Value and cost unknown", "Nobody can compare ideas on business value, effort or consumption cost, so prioritization becomes opinion."],
    ];
    for (let i = 0; i < 3; i++) {
      const x = 0.5 + i * 3.08, y = 1.6, w = 2.84, h = 3.25;
      s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.white }, line: { color: C.line, width: 0.75 }, shadow: shadow() });
      await iconCircle(pres, s, cards[i][0], x + 0.3, y + 0.3, 0.6);
      s.addText(cards[i][1], { x: x + 0.3, y: y + 1.05, w: w - 0.6, h: 0.72, fontFace: HEAD, fontSize: 16, color: C.navy, valign: "top", margin: 0 });
      s.addText(cards[i][2], { x: x + 0.3, y: y + 1.85, w: w - 0.6, h: 1.25, fontFace: BODY, fontSize: 12, color: C.ink, valign: "top", margin: 0 });
    }
    footer(s, 2);
  }

  // 3 — How it works (process flow)
  {
    const s = pres.addSlide();
    s.background = { color: C.white };
    title(s, "How it works", "One conversation for the submitter. One workspace for the reviewers.");
    const steps = [
      [fa.FaComments, "Describe", "Submitter chats with the intake agent in Teams or Microsoft 365 Copilot. One question at a time with lettered answers (A, B, C); \"Not sure\" is fine."],
      [fa.FaClipboardCheck, "Assess", "The agent applies your rubrics: recommended tool, app and data needs, estimated annual value, credit band, scores."],
      [fa.FaDatabase, "Submit", "After the user confirms, the idea is saved to Dataverse with an ID (AUC-#####) and its target systems."],
      [fa.FaChartBar, "Review", "The CoE triages, validates value, sets the final tool, app and data, and prioritizes the portfolio."],
    ];
    for (let i = 0; i < 4; i++) {
      const x = 0.5 + i * 2.3, y = 1.95;
      s.addShape(pres.shapes.OVAL, { x: x + 0.65, y, w: 0.75, h: 0.75, fill: { color: C.navy }, line: { color: C.navy } });
      s.addImage({ data: await icon(steps[i][0], C.white), x: x + 0.84, y: y + 0.19, w: 0.37, h: 0.37 });
      if (i < 3) s.addShape(pres.shapes.LINE, { x: x + 1.52, y: y + 0.375, w: 1.31, h: 0, line: { color: C.line, width: 1.5, endArrowType: "triangle" } });
      s.addText(`${i + 1}. ${steps[i][1]}`, { x, y: y + 0.95, w: 2.05, h: 0.4, fontFace: HEAD, fontSize: 16, color: C.navy, align: "center", margin: 0 });
      s.addText(steps[i][2], { x, y: y + 1.4, w: 2.05, h: 1.6, fontFace: BODY, fontSize: 11.5, color: C.ink, align: "center", valign: "top", margin: 0 });
    }
    footer(s, 3);
  }

  // 4 — What's in the box (2x3 grid)
  {
    const s = pres.addSlide();
    s.background = { color: C.paper };
    title(s, "What's in the box", "One Power Platform solution. Import the managed package and open the apps; nothing to build.");
    const items = [
      [fa.FaRobot, "Intake agent", "Copilot Studio agent with interview and assessment skills, a plain-language glossary, and Dataverse MCP tools."],
      [fa.FaTable, "Dataverse model", "Use cases, target systems, choices, auto-numbered IDs and three security roles (submitter, reviewer, admin)."],
      [fa.FaBookOpen, "Business skills", "The save and look-up procedures live in Dataverse, so they can change without republishing the agent."],
      [fa.FaDesktop, "Studio app", "Code app for reviewers (overview, matrix, inbox, review) and submitters (My submissions)."],
      [fa.FaColumns, "Admin hub", "Model-driven app with forms, views, charts and a portfolio dashboard."],
      [fa.FaFileAlt, "Editable rubrics", "Tool, app and data, value and credit rules as markdown files. Plus tests and personas."],
    ];
    for (let i = 0; i < 6; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 0.5 + col * 3.08, y = 1.55 + row * 1.8, w = 2.84, h = 1.6;
      s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.white }, line: { color: C.line, width: 0.75 } });
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.06, h, fill: { color: C.accent }, line: { color: C.accent } });
      await iconCircle(pres, s, items[i][0], x + 0.25, y + 0.22, 0.46);
      s.addText(items[i][1], { x: x + 0.85, y: y + 0.24, w: w - 1.0, h: 0.42, fontFace: HEAD, fontSize: 14.5, color: C.navy, valign: "middle", margin: 0 });
      s.addText(items[i][2], { x: x + 0.25, y: y + 0.78, w: w - 0.45, h: 0.75, fontFace: BODY, fontSize: 10.5, color: C.ink, valign: "top", margin: 0 });
    }
    footer(s, 4);
  }

  // 5 — Reviewer workspace screenshot
  {
    const s = pres.addSlide();
    s.background = { color: C.white };
    title(s, "One workspace for the CoE", "See what people are asking for, what it's worth, and where to invest first.");
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.42, w: 6.18, h: 3.62, fill: { color: C.paper }, line: { color: C.line, width: 0.75 }, shadow: shadow() });
    s.addImage({ path: path.join(SHOTS, "overview.png"), altText: "Agentic Use Case Studio reviewer overview", x: 0.53, y: 1.45, w: 6.12, h: 3.56, sizing: { type: "contain", w: 6.12, h: 3.56 } });
    const pts = [
      ["Portfolio overview", "Volume, status, tools, credit bands, value and target systems at a glance."],
      ["Value × feasibility matrix", "Spot the quick wins and the big bets."],
      ["Inbox and review", "Filter, sort by value or priority, validate value, set the final tool."],
    ];
    pts.forEach((p, i) => {
      const y = 1.6 + i * 1.12;
      s.addText(p[0], { x: 7.0, y, w: 2.5, h: 0.35, fontFace: HEAD, fontSize: 13.5, color: C.navy, margin: 0 });
      s.addText(p[1], { x: 7.0, y: y + 0.36, w: 2.5, h: 0.7, fontFace: BODY, fontSize: 11, color: C.ink, valign: "top", margin: 0 });
    });
    footer(s, 5);
  }

  // 6 — Recommendation, value and cost (example)
  {
    const s = pres.addSlide();
    s.background = { color: C.paper };
    title(s, "A recommendation, a value and a cost band", "Example: invoice exception handling, 25 analysts, about 120 hours saved per month.");
    const stats = [
      ["Copilot Studio", "Recommended solution", "Microsoft Copilot harness agent, a Power App for approvals; invoices stay in SAP", C.accent],
      ["≈ 72K", "Estimated annual value", "120 h × 12 × 50 blended hourly cost; validated by the CoE", C.green],
      ["Medium", "Copilot Credit band", "25 users × 20 runs × ≈300 credits ≈ 150K per month; a starting estimate", C.amber],
    ];
    stats.forEach((st, i) => {
      const x = 0.5 + i * 3.08, y = 1.55, w = 2.84, h = 2.05;
      s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.white }, line: { color: C.line, width: 0.75 } });
      s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.07, fill: { color: st[3] }, line: { color: st[3] } });
      s.addText(st[0], { x: x + 0.25, y: y + 0.3, w: w - 0.5, h: 0.65, fontFace: HEAD, fontSize: 24, color: st[3], margin: 0 });
      s.addText(st[1], { x: x + 0.25, y: y + 0.98, w: w - 0.5, h: 0.35, fontFace: HEAD, fontSize: 13, color: C.navy, margin: 0 });
      s.addText(st[2], { x: x + 0.25, y: y + 1.35, w: w - 0.5, h: 0.6, fontFace: BODY, fontSize: 10.5, color: C.muted, valign: "top", margin: 0 });
    });
    s.addText([
      { text: "Value drivers captured: ", options: { bold: true, color: C.navy } },
      { text: "time · cost · revenue · risk and compliance · customer and employee experience.", options: { color: C.ink, breakLine: true } },
      { text: "Priority = value score × feasibility score.", options: { color: C.ink, breakLine: true } },
      { text: "Credit bands are starting estimates: benchmark a proof of concept, measure, then set limits.", options: { color: C.muted, italic: true } },
    ], { x: 0.5, y: 3.85, w: 9, h: 1.05, fontFace: BODY, fontSize: 12, valign: "top", margin: 0, paraSpaceAfter: 4 });
    footer(s, 6);
  }

  // 7 — Customize to your organization
  {
    const s = pres.addSlide();
    s.background = { color: C.white };
    title(s, "Make it yours", "A starting point you adapt to the tools, rules and brand your organization actually uses.");
    const rows = [
      [fa.FaToolbox, "Your technology catalog", "Edit the tool-selection rubric to list the platforms you use (Copilot Studio harnesses, Power Apps, Foundry, or others) and when to choose each."],
      [fa.FaCoins, "Your value and cost rules", "Set your blended hourly cost, value bands, credit thresholds and licence assumptions."],
      [fa.FaQuestionCircle, "Your intake questions", "Add, remove or reword questions; the agent only asks what's still missing."],
      [fa.FaUsersCog, "Your process and channels", "Statuses, roles, review steps, Teams or Microsoft 365 Copilot, and your app branding."],
    ];
    for (let i = 0; i < 4; i++) {
      const y = 1.5 + i * 0.72;
      await iconCircle(pres, s, rows[i][0], 0.5, y, 0.56);
      s.addText(rows[i][1], { x: 1.25, y: y - 0.02, w: 3.0, h: 0.6, fontFace: HEAD, fontSize: 14, color: C.navy, valign: "middle", margin: 0 });
      s.addText(rows[i][2], { x: 4.25, y: y - 0.02, w: 5.25, h: 0.6, fontFace: BODY, fontSize: 11.5, color: C.ink, valign: "middle", margin: 0 });
    }
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 4.45, w: 9, h: 0.5, fill: { color: C.accentSoft }, line: { color: C.accentSoft } });
    s.addText("Rules are plain markdown files: change them, regenerate the agent, and republish. No redesign needed.",
      { x: 0.7, y: 4.45, w: 8.6, h: 0.5, fontFace: BODY, fontSize: 12, color: C.navy, valign: "middle", margin: 0 });
    footer(s, 7);
  }

  // 8 — Getting started (dark)
  {
    const s = pres.addSlide();
    s.background = { color: C.navy };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.18, h: 5.625, fill: { color: C.accent }, line: { color: C.accent } });
    s.addText("Get started in a day", { x: 0.7, y: 0.5, w: 8.5, h: 0.7, fontFace: HEAD, fontSize: 32, color: C.white, margin: 0 });
    const steps = [
      "Import the managed solution into a Power Platform environment",
      "Assign the submitter, reviewer and admin roles",
      "Connect and publish the intake agent to Teams or Microsoft 365 Copilot",
      "Tune the rubrics to your tools, value and cost rules",
      "Pilot with one business unit and a Copilot Credit cap",
    ];
    steps.forEach((t, i) => {
      const y = 1.4 + i * 0.58;
      s.addShape(pres.shapes.OVAL, { x: 0.7, y, w: 0.42, h: 0.42, fill: { color: C.accent }, line: { color: C.accent } });
      s.addText(String(i + 1), { x: 0.7, y, w: 0.42, h: 0.42, fontFace: HEAD, fontSize: 13, color: C.white, align: "center", valign: "middle", margin: 0 });
      s.addText(t, { x: 1.3, y, w: 7.8, h: 0.42, fontFace: BODY, fontSize: 14, color: "E6EDF4", valign: "middle", margin: 0 });
    });
    s.addText("github.com/salimmtl/agentic-use-case-intake", {
      x: 0.7, y: 4.55, w: 6, h: 0.3, fontFace: HEAD, fontSize: 12, color: "9FC5F0", margin: 0,
      hyperlink: { url: "https://github.com/salimmtl/agentic-use-case-intake" },
    });
    s.addText("Provided as is: a sample accelerator, not an official Microsoft product. Recommendations, value and credit estimates are indicative.",
      { x: 0.7, y: 4.92, w: 8.6, h: 0.4, fontFace: BODY, fontSize: 10.5, color: "C9D5E1", margin: 0 });
  }

  await pres.writeFile({ fileName: OUT });
  console.log("Wrote " + OUT);
}

main().catch((e) => { console.error(e); process.exit(1); });
