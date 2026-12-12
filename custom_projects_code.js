const PROJECTS = [
  {
    "id": "pluto",
    "name": "Pluto",
    "sub": "An evidence-driven autonomous debugging agent and Windows desktop workspace — pairing a living architecture map, deterministic browser bug replay, VI3ION pixel inspection, and a public MCP server.",
    "tags": [
      "DEBUGGING AGENT",
      "IN DEVELOPMENT",
      "PLUTO-MCP",
      "TAURI + RUST"
    ],
    "badge": [
      "◐ IN DEVELOPMENT",
      "dev"
    ],
    "cta": {
      "label": "View Pluto on GitHub →",
      "href": "https://github.com/Subadeepan-Y/Pluto"
    },
    "slides": [
      {
        "feature": "Autonomous Debugging & Coding Workspace",
        "tech": "Tauri + Rust · React 19 · TypeScript · Multi-Provider LLM Engine",
        "desc": "Pluto is a native Windows desktop application built to be the world's strongest debugging agent — combining scoped tool execution, workspace ownership, and evidence-first verification inside one dark-mode studio.",
        "specs": [
          "<b>Multi-Provider AI Engine:</b> Supports Build & Restrictive modes with real-time context budgeting, token tracking, and autonomous multi-step investigation.",
          "<b>Unified Workspace Panels:</b> Instant top-bar access to Files, Changes, Terminal, Clipboards, and the interactive Project Map.",
          "<b>Native Tauri + Rust Shell:</b> Launches local worker bundles and bundled Playwright Chromium with zero-jank desktop performance."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/pluto_home.png\" alt=\"Pluto autonomous debugging workspace home screen\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — PLUTO DESKTOP WORKSPACE (IN DEVELOPMENT)</div></div>"
      },
      {
        "feature": "Living Project Map & Subsystem Graph",
        "tech": "Interactive Dependency Graph · Tree & Graph Views · Subsystem Filtering",
        "desc": "Automatically indexes any codebase into an Architecture & Living Debugging Map — letting you search symbols, filter by subsystem, and trace failures to exact files and routes.",
        "specs": [
          "<b>Subsystem Lenses:</b> Filter the entire architecture across Frontend, Backend, Storage, Integrations, and Tools in one click.",
          "<b>Graph & Tree Modes:</b> Inspect bundled dependency edges visually or switch to a structured tree view for rapid fault localization.",
          "<b>In-Flow Command Guardrails:</b> Prompts for explicit approval (Allow once / Allow in session / Allow in project) before executing shell commands."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/pluto_project_map.jpg\" alt=\"Pluto Living Project Map and dependency graph\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — LIVING ARCHITECTURE & DEBUGGING MAP</div></div>"
      },
      {
        "feature": "Case View & Evidence-Based Conclusions",
        "tech": "pluto.replay.v1 · JSON Schema Reports · Honest Stop Reasons",
        "desc": "Separates reproduction status from repair outcome so the agent never fakes a passing test. Every investigation records milestones, bounded experiments, and verifiable conclusions.",
        "specs": [
          "<b>Deterministic Bug Replay:</b> Re-runs reproduction recipes in isolated fresh browser contexts and compares fixes against the baseline failure.",
          "<b>Bounded Experiment Budgets:</b> Stops early on repeated identical failures instead of burning tokens in infinite retry loops.",
          "<b>Auditable JSON Evidence:</b> Outputs versioned evidence reports with baseline measurements, experiment diffs, and limitations."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/pluto_case_view.jpg\" alt=\"Pluto Case View milestones and evidence-based conclusion\" loading=\"lazy\">\n        <img src=\"shots/pluto_evidence.jpg\" alt=\"Pluto structured JSON evidence report panel\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOTS — CASE VIEW & STRUCTURED EVIDENCE REPORTS</div></div>"
      },
      {
        "feature": "VI3ION Visual Pixel Inspection",
        "tech": "inspect_visual · Flutter & Web UI Auditing · Dark/Light Contrast Checks",
        "desc": "Integrates directly with VI3ION so Pluto can inspect real rendered screenshots of mobile and web apps — measuring WCAG contrast tokens, detecting layout overflow, and verifying UI fixes visually.",
        "specs": [
          "<b>Real Screenshot Evidence:</b> Captures and inspects multiple app states (dashboards, dark mode, modals) before touching a single line of code.",
          "<b>Token & Contrast Auditing:</b> Checks textPrimary, textSecondary, and muted palette ratios against dark surfaces to catch low-contrast defects.",
          "<b>Cross-Platform Targets:</b> Works across Flutter mobile emulators, desktop apps, and web viewports (e.g. 390×844 mobile & 1280×800 desktop)."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/pluto_visual_inspect.png\" alt=\"Pluto inspecting Flutter dark mode screenshots with VI3ION\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — VISUAL EVIDENCE INSPECTION ON FLUTTER MOBILE</div></div>"
      },
      {
        "feature": "Public MCP Server (pluto-mcp) & Host Connect",
        "tech": "case_open · case_get · case_evidence_list · case_evidence_read",
        "desc": "Ships a public Model Context Protocol server (`pluto-mcp`) that lets external coding agents like Claude Code, OpenCode, Codex, and Antigravity connect directly to Pluto's debugging cases.",
        "specs": [
          "<b>One-Command Host Setup:</b> Register with external AI clients via `pluto mcp connect <host>` or the built-in Settings UI.",
          "<b>MCP Debugger Mode:</b> Streams live case updates and evidence artifacts into external agent sessions with strict permission boundaries.",
          "<b>Seamless VI3ION Pairing:</b> Runs side-by-side with the VI3ION MCP server for full visual + structural debugging."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/pluto_mcp.png\" alt=\"VI3ION and Pluto connected as MCP servers\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — PLUTO & VI3ION CONNECTED OVER MCP</div></div>"
      },
      {
        "feature": "OS-Isolated Private Clipboards & Patch Safety",
        "tech": "Mine (Private) vs From Agent · Selective Undo & Rollback",
        "desc": "Keeps sensitive developer snippets completely isolated from AI indexing, while tracking every file modification with selective undo and rollback support.",
        "specs": [
          "<b>User-Private Clipboard Vault:</b> Stored in local OS app data and strictly inaccessible to agent tools, indexing, and VI3ION.",
          "<b>Agent-to-User Handoff:</b> Separate 'From agent' tab lets Pluto pass verified patches, commands, and notes cleanly without polluting your private clips.",
          "<b>Patch Verification & Rollback:</b> Every `apply_patch` edit is tracked and reversible if verification fails."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/pluto_clipboards.jpg\" alt=\"Pluto private user clipboard strictly isolated from agent tools\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — OS-ISOLATED PRIVATE CLIPBOARD</div></div>"
      },
      {
        "feature": "Integrated Terminal & Autonomous Verification Loop",
        "tech": "xterm.js Shell · Background Jobs · Persistent Regression Guards (pluto.guard.v1)",
        "desc": "Embeds a full interactive terminal and background job manager right inside the debugging loop, paired with persistent regression guards that survive restarts.",
        "specs": [
          "<b>Interactive Embedded Shell:</b> Attach directly to `cmd.exe` or background jobs, inspect live output, and hand control back to the agent seamlessly.",
          "<b>Persistent Regression Guards:</b> Retains verified behavioral and visual-tolerance checks across code changes (`pluto.guard.v1`).",
          "<b>Smoke-Tested Runtime:</b> Verified end-to-end with TypeScript checks, Vitest Chromium suites, and `cargo run -- --smoke`."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/pluto_terminal.jpg\" alt=\"Pluto integrated xterm.js terminal and MCP debugger mode\" loading=\"lazy\">\n        <img src=\"shots/pluto_debugger_loop.jpg\" alt=\"Pluto continuous patch verification loop\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOTS — INTEGRATED TERMINAL & VERIFICATION LOOP</div></div>"
      }
    ]
  },
  {
    "id": "vi3ion",
    "name": "VI3ION",
    "sub": "Gives blind AI agents local eyes — precise OCR coordinates, layout geometry, per-element colour & WCAG contrast measurement, claim verification, and version diffing. 100% local CPU execution, zero cloud reliance.",
    "tags": [
      "EYES FOR AI AGENTS",
      "96.9% BRIEF FIDELITY",
      "11-TOOL MCP SERVER",
      "PYPI & NPM PACKAGE"
    ],
    "badge": [
      "● OPEN SOURCE",
      "live"
    ],
    "cta": {
      "label": "View VI3ION on GitHub →",
      "href": "https://github.com/Subadeepan-Y/VI3ION"
    },
    "slides": [
      {
        "feature": "Local Vision & Spatial Grounding for AI",
        "tech": "Model Context Protocol · RapidOCR · CIELAB Colour Palette · Geometry & Layout Engine",
        "desc": "AI models cannot see — they read text. Paste a screenshot into Claude Code, Cursor, or OpenCode and most agents guess what it shows. VI3ION analyzes images locally on your CPU and hands agents exact measurements: text bounding boxes, true hex colours, WCAG contrast ratios, and spatial alignment proofs.",
        "specs": [
          "<b>No Cloud, Zero API Keys:</b> 100% local execution via ONNX / OpenCV. Private images never leave your machine unless you explicitly opt into a remote provider.",
          "<b>Auditable Evidence Boundaries:</b> Every observation is tagged as <i>observed</i> (from pixels), <i>inferred</i>, or <i>unknown</i> — never silently guessing object names.",
          "<b>Exact Coordinates & Layout:</b> Extracts every word's pixel bounding box, band/column region, and composition breakdown.",
          "<b>Per-Element Colour & Contrast:</b> Measures foreground ink and background hex values with exact WCAG contrast ratios."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/vi3ion_evidence_ui.png\" alt=\"VI3ION evidence table: OCR text, shapes, relations and colours with pixel bounding boxes and confidence\" loading=\"lazy\">\n        <img src=\"shots/vi3ion_viewer_ui.png\" alt=\"VI3ION viewer running locally over a real UI with OCR text boxes and shape outlines drawn on the image\" loading=\"lazy\">\n        <div class=\"shotcap\">● REAL VI3ION RUN — OCR + SHAPE EVIDENCE FROM THE LIVE LOCAL ENGINE</div></div>"
      },
      {
        "feature": "96.9% Measured Brief Fidelity on Modest Hardware",
        "tech": "CPU-Only Pipeline · ~5s on 1919×949 · Reproducible `vi3ion score --all`",
        "desc": "Built for laptops without GPUs or 8 GB RAM machines that cannot run heavy vision LLMs. VI3ION distills an entire screenshot into a compact, auditable text brief in a few hundred tokens so any text-only model can reason accurately.",
        "specs": [
          "<b>96.9% Average Brief Fidelity:</b> Benchmarked against hand-transcribed ground-truth fixtures via <code>vi3ion score --all</code>.",
          "<b>100% Confident Text Precision:</b> Every quoted string in the brief matches real pixels, with 99.4% region placement accuracy.",
          "<b>96.4% Text Recall & 100% Structure:</b> Reliable composition lines, colour maps, shape sentences, and explicit honesty notes.",
          "<b>Zero-GPU Friendly:</b> Runs in ~5 seconds on a full 1919×949 desktop screenshot using CPU-only inference."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <div class=\"kv\"><span>🎯 Brief Fidelity (5 Fixtures)</span><b>96.9% Average</b></div>\n        <div class=\"kv\"><span>✓ Text Precision</span><b>100.0%</b></div>\n        <div class=\"kv\"><span>📐 Region Accuracy</span><b>99.4%</b></div>\n        <div class=\"kv\"><span>🧩 Structure &amp; Composition</span><b>100.0%</b></div>\n        <div class=\"kv\"><span>⚡ Clean Dialog Score</span><b>100.0%</b></div>\n        <div class=\"tagrow\" style=\"justify-content:center;margin-top:12px\"><span class=\"stag\">CPU-Only</span><span class=\"stag\">8GB RAM Ready</span><span class=\"stag\">Reproducible Benchmarks</span></div>\n        <div class=\"shotcap\">● MEASURED BENCHMARKS — REPRODUCIBLE VIA VI3ION SCORE --ALL</div></div>"
      },
      {
        "feature": "Published PyPI Package, OpenCode Plugin & 11 MCP Tools",
        "tech": "pip install vi3ion · npm i -D @subadeepan_y/vi3ion-opencode · Stdio MCP",
        "desc": "Ships as an official PyPI package (`vi3ion`) and companion npm plugin (`@subadeepan_y/vi3ion-opencode`) that automatically measures attached images and re-binds when switching models mid-chat.",
        "specs": [
          "<b>1-Minute Install:</b> Run <code>pip install vi3ion</code> and add <code>vi3ion-mcp</code> to your MCP config for instant stdio tool access.",
          "<b>Works With Every Major Agent:</b> Supports Claude Code, Cursor, Windsurf, Continue, Zed, Antigravity, Quoder, and OpenCode.",
          "<b>Empowers Local Text-Only LLMs:</b> Gives eyes to Ollama, llama.cpp, LM Studio, vLLM, Unsloth, and SGLang models — and acts as a second opinion for vision models.",
          "<b>Shipped Agent Skill:</b> Run <code>vi3ion skill --out AGENTS.md</code> to drop clear tool-usage rules into any workspace."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/vi3ion_workspace.png\" alt=\"VI3ION workspace with the local image store and engine status\" loading=\"lazy\">\n        <div class=\"kv\"><span>📦 PyPI Package</span><b>vi3ion · Apache-2.0</b></div>\n        <div class=\"kv\"><span>📦 NPM Plugin</span><b>@subadeepan_y/vi3ion-opencode</b></div>\n        <div class=\"kv\"><span>⚡ Protocol</span><b>11 Stdio MCP Tools</b></div>\n        <div class=\"kv\"><span>🔒 Privacy</span><b>100% Local · Loopback Bound</b></div>\n        <div class=\"tagrow\" style=\"justify-content:center;margin-top:14px\"><span class=\"stag\">Claude Code</span><span class=\"stag\">Cursor</span><span class=\"stag\">OpenCode</span><span class=\"stag\">Ollama</span><span class=\"stag\">Antigravity</span></div>\n        <div class=\"shotcap\">● LOCAL IMAGE STORE — EVERY SCREENSHOT STAYS ON YOUR OWN MACHINE</div></div>"
      },
      {
        "feature": "Claim Verification, Version Diffing & Source Cross-Check",
        "tech": "Verified / Contradicted / Inconclusive Verdicts · State Diffs · Code Cross-Check",
        "desc": "Instead of guessing whether a UI fix worked, agents ask VI3ION to verify spatial claims with hard pixel math and diff consecutive screenshots of the same screen.",
        "specs": [
          "<b>Checks, Not Guesses:</b> Ask <i>\"are Save and Cancel aligned?\"</i> and receive a <code>verified</code>, <code>contradicted</code>, or <code>inconclusive</code> verdict with pixel coordinates.",
          "<b>Memory of Versions:</b> Remembers every image seen in the local store and computes exact text, layout, and pixel diffs between two UI states.",
          "<b>Source-Code Cross-Checking:</b> Uncertain OCR readings can be cross-checked directly against your repository's own source code.",
          "<b>Built-In React Dev Dashboard:</b> Optional local dashboard for inspecting evidence tables, bounding boxes, and colour maps."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <div class=\"flow\">\n          <div class=\"fnode\"><b>Ingestion</b><small>Local Image Store</small></div><div class=\"farr\">→</div>\n          <div class=\"fnode\"><b>Pixels &amp; OCR</b><small>RapidOCR + CIELAB</small></div><div class=\"farr\">→</div>\n          <div class=\"fnode\"><b>Geometry</b><small>Boxes &amp; Relations</small></div><div class=\"farr\">→</div>\n          <div class=\"fnode\"><b>Verdict</b><small>Proof &amp; Text Brief</small></div>\n        </div>\n        <div class=\"kv\" style=\"margin-top:12px\"><span>🔍 Spatial Claim</span><b>Save @[373,619,421,640] vs Cancel @[557,617,620,640]</b></div>\n        <div class=\"kv\"><span>✅ Verdict</span><b>VERIFIED · Baseline aligned within 2px</b></div>\n        <div class=\"shotcap\">● 7-STAGE PERCEPTION PIPELINE — PURE COMPUTATION, ZERO GUESSWORK</div></div>"
      },
      {
        "feature": "Layout Blueprints & Self-Healing Diagnostics CLI",
        "tech": "vi3ion blueprint · vi3ion doctor · vi3ion mcp-check · vi3ion local",
        "desc": "Includes a full CLI toolkit for extracting proportional layout blueprints from images, detecting local LLM runtimes, and verifying OCR/MCP health in seconds.",
        "specs": [
          "<b>Proportional Blueprint Extraction:</b> <code>vi3ion blueprint</code> outputs canvas size, background hex, and every shape's position, size, and colour as percentages.",
          "<b>Self-Healing Diagnostics:</b> <code>vi3ion doctor</code> and <code>vi3ion mcp-check</code> verify ONNX/OCR readiness and stdio MCP tool registration.",
          "<b>Local Runtime Discovery:</b> <code>vi3ion local</code> inspects running local LLM servers and recommends the best vision-assist configuration.",
          "<b>Safe Opt-In Updates:</b> <code>vi3ion version</code> checks PyPI/npm without ever modifying your environment silently."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <div class=\"kv\"><span>🩺 vi3ion doctor</span><b>Engine &amp; RapidOCR readiness check</b></div>\n        <div class=\"kv\"><span>🔌 vi3ion mcp-check</span><b>Verifies 11-tool stdio MCP server</b></div>\n        <div class=\"kv\"><span>📐 vi3ion blueprint</span><b>Extracts % layout &amp; colour recipe</b></div>\n        <div class=\"kv\"><span>🤖 vi3ion local</span><b>Detects Ollama / llama.cpp / LM Studio</b></div>\n        <div class=\"shotcap\">● COMPLETE CLI TOOLKIT — PYTHON CORE + NODE ADAPTERS</div></div>"
      }
    ]
  },
  {
    "id": "igradeify",
    "name": "iGradeify",
    "sub": "An all-in-one CBSE study workspace that turns your textbook PDFs and class notes into animated lessons, interactive mind maps, full 80-mark board practice papers, live group study rooms, and a personalized daily study plan.",
    "tags": [
      "AI STUDY WORKSPACE",
      "ANIMATED LESSONS",
      "BOARD EXAM PREP",
      "STUDY ROOMS"
    ],
    "badge": [
      "● LIVE",
      "live"
    ],
    "cta": {
      "label": "Experience iGradeify →",
      "href": "https://igradeify.vercel.app"
    },
    "slides": [
      {
        "feature": "PDF Study Hub & Multi-Chapter Library",
        "tech": "Single PDFs · Multi-Chapter ZIPs · Subject Library · Private Study Workspace",
        "desc": "Drop in a single chapter PDF or an entire subject ZIP archive to start studying immediately. Your files stay organized by subject and chapter inside your personal workspace, ready to power any study tool in one click.",
        "specs": [
          "<b>Instant Chapter Setup:</b> Upload textbook chapters, handwritten scan PDFs, or multi-chapter ZIP bundles without waiting on slow uploads.",
          "<b>Smart Scan Check:</b> Automatically warns you if a scanned page is too blurry or faint to read clearly before you generate notes or tests.",
          "<b>Balanced Multi-Chapter Study:</b> Combine several chapters at once and get even coverage across every topic instead of only the first few pages.",
          "<b>Personal Subject Library:</b> Save generated notes, summaries, formula sheets, and flashcards neatly organized by subject."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/landing.png\" alt=\"iGradeify landing and PDF Study Hub\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — MORE AT THE WEBSITE!</div></div>"
      },
      {
        "feature": "The Desk — 7 Study Tools in One Place",
        "tech": "Daily Study Plan · Spaced Revision Queue · Exam Readiness Tracker · Smart Timetable",
        "desc": "One clean dashboard connecting all seven study tools around your progress: PDF Study Hub, Animated Visual Explainer, Mind Map Studio, Board Paper Generator, Group Study Rooms, Smart Timetable, and Subject Library.",
        "specs": [
          "<b>Personalized Daily Plan:</b> Recommends exactly what to study today based on your weak topics, recent test scores, and upcoming exam dates.",
          "<b>Smart Revision Queue:</b> Brings back older topics right before you start forgetting them so you don't have to cram before boards.",
          "<b>Live Readiness & Streaks:</b> Tracks your daily study streak and shows a clear readiness level for every chapter from beginner to exam-ready.",
          "<b>Timetable & Exam Reminders:</b> Build a weekly study schedule and receive email reminders before your scheduled revision sessions."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/desk.png\" alt=\"iGradeify tools dashboard\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — MORE AT THE WEBSITE!</div></div>"
      },
      {
        "feature": "Animated Visual Explainer & Interactive Sims",
        "tech": "Step-by-Step Math & Science Animations · Interactive Graphs · Physics Simulations · Speed Controls",
        "desc": "Turns tough math, physics, and chemistry concepts into smooth, step-by-step visual animations, clean scientific graphs, and interactive simulations you can play with right on the page.",
        "specs": [
          "<b>Watch Concepts Come Alive:</b> Type any topic or equation and watch geometric proofs, graphs, and derivations animate step by step.",
          "<b>Interactive Sliders & Calculators:</b> Adjust values like angle, velocity, or frequency and see graphs and physics simulations respond live.",
          "<b>Scientific Charts & Plots:</b> Generates clear, textbook-style plots, bar charts, and shaded area graphs for math and science chapters.",
          "<b>Full Playback Controls:</b> Pause on any step, scrub back and forth through the timeline, replay tricky parts, or change playback speed from 0.5× to 2×."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/explainer.png\" alt=\"Animated explainer\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — MORE AT THE WEBSITE!</div></div>"
      },
      {
        "feature": "Interactive Mind Map Studio",
        "tech": "Auto-Organized Concept Maps · Practice Link Mode · Instant Feedback · PDF & Image Export",
        "desc": "Breaks down long chapters into color-coded concept maps where you can zoom, pan, rearrange ideas, and test your understanding by connecting related concepts yourself.",
        "specs": [
          "<b>Color-Coded Concept Grouping:</b> Automatically organizes chapters into core ideas, key definitions, formulas, cause-and-effect chains, and real-world examples.",
          "<b>Hands-On Connection Practice:</b> Drag and connect concept blocks yourself and get instant feedback explaining why a connection is right or what you missed.",
          "<b>Flexible Canvas Editing:</b> Add new notes, rearrange branches from four sides of any card, and undo or redo changes anytime.",
          "<b>One-Click Print & Export:</b> Download crisp high-resolution images or multi-page PDFs of your mind map for quick offline revision."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/mindmap.png\" alt=\"Mind Map editor\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — MORE AT THE WEBSITE!</div></div>"
      },
      {
        "feature": "Full 80-Mark CBSE Board Paper Generator",
        "tech": "Sections A–E Blueprint · Past-Paper Style Questions · Custom Geometry Diagrams · Instant Grading",
        "desc": "Creates realistic CBSE board-style practice papers from your uploaded chapters — complete with accurate math and science diagrams, timed exam mode, and step-by-step answer checking.",
        "specs": [
          "<b>Authentic CBSE Exam Format:</b> Generates full 80-mark, 38-question papers across Sections A to E — including MCQs, Assertion-Reasoning, short and long answers, and Case-Study questions with internal choices.",
          "<b>Built-In Geometry & Science Figures:</b> Automatically draws labeled triangles, circles, ray diagrams, and graphs right inside the question paper.",
          "<b>Custom Practice Modes:</b> Choose between a full 3-hour board paper, a quick chapter quiz, or a targeted test focused only on your weak areas.",
          "<b>Step-by-Step Answer Marking:</b> Submit your answers to get a detailed mark breakdown, model solutions, and tips on where you lost marks."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/testgen.png\" alt=\"Test Generator configuration\" loading=\"lazy\">\n        <img src=\"shots/paper.png\" alt=\"Generated board-pattern paper\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOTS — MORE AT THE WEBSITE!</div></div>"
      },
      {
        "feature": "Live Group Study Rooms & Infinite Whiteboard",
        "tech": "6-Letter Room Codes · Live Voice Chat · Smart Shape Drawing · Shared Files",
        "desc": "Study with friends in real time using a 6-letter room code. Share an infinite drawing board, talk over built-in voice chat, and work through tough problems together.",
        "specs": [
          "<b>Smooth Drawing & Highlighting:</b> Sketch equations and diagrams with pen, brush, highlighter, laser pointer, text boxes, and image stickers.",
          "<b>Auto-Snap Neat Shapes:</b> Draw a rough circle, rectangle, triangle, line, or arrow by hand and watch it snap into a clean geometric shape.",
          "<b>One-Tap Color Fill:</b> Fill closed shapes and diagram regions with color in a single click without messy edges.",
          "<b>Built-In Voice Desk:</b> Talk hands-free with your study group using built-in mic controls and live speaking indicators."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/studyroom.png\" alt=\"Study Room whiteboard\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — MORE AT THE WEBSITE!</div></div>"
      },
      {
        "feature": "24/7 AI Tutor, In-Chat Quizzes & Mastery Tracker",
        "tech": "Inline Diagrams · Interactive Chat Quizzes · Mistake Insights · Spaced Revision",
        "desc": "A personal tutor that explains concepts in plain language, sketches geometry figures directly inside the chat, quizzes you on the spot, and keeps track of what you have mastered.",
        "specs": [
          "<b>Visual Explanations in Chat:</b> Ask a geometry or physics question and get a clear explanation paired with a custom labeled diagram right in the conversation.",
          "<b>Interactive Mini-Quizzes:</b> Practice with clickable multiple-choice cards inside the chat with hints and instant explanations.",
          "<b>Workspace Shortcuts:</b> Ask the tutor to turn your chat into a mind map, a saved library note, a whiteboard sketch, or a timetable slot.",
          "<b>Smart Mistake Tracking:</b> Spots patterns in your errors — like sign mistakes, formula mix-ups, or rushing — and schedules automatic review sessions after 1, 3, 7, 14, and 30 days."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <div class=\"chatb me\">why is angle B 90°?</div>\n        <div class=\"chatb them\">Because a tangent to a circle is always perpendicular to the radius at the point of contact:\n        <svg width=\"150\" height=\"105\" viewBox=\"0 0 200 160\" style=\"display:block;margin:8px 0;background:#0c0c10;border-radius:6px\">\n        <polygon points=\"40,130 40,40 150,40\" fill=\"none\" stroke=\"#f0ebe0\" stroke-width=\"2\"/>\n        <path d=\"M40,58 L58,58 L58,40\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"2\"/></svg>\n        <div class=\"quizblock\"><b>Quick Check:</b> A tangent at point P meets the radius at…<span class=\"opt\">A · 45°</span><span class=\"opt right\">B · 90° ✓</span></div></div>\n        <div class=\"shotcap mock\">○ PREVIEW — THE REAL TUTOR LIVES AT THE WEBSITE!</div></div>"
      }
    ]
  },
  {
    "id": "manim",
    "name": "manim-ts",
    "sub": "A browser-native math and science animation library that brings 3Blue1Brown-style visual explainers directly to the web — with interactive timelines, draggable objects, spring physics, and plain-English scene generation.",
    "tags": [
      "MATH ANIMATION",
      "INTERACTIVE SCENES",
      "BROWSER NATIVE",
      "OPEN SOURCE"
    ],
    "badge": [
      "● OPEN SOURCE",
      "live"
    ],
    "cta": {
      "label": "View on GitHub →",
      "href": "https://github.com/Subadeepan-Y/manim-ts"
    },
    "slides": [
      {
        "feature": "Math & Science Animations Right in the Browser",
        "tech": "25+ Shapes & Graphs · 50+ Animation Effects · 3D Objects · Zero Setup Required",
        "desc": "Create crisp 3Blue1Brown-style mathematical animations that play directly inside any webpage — no heavy video rendering software or desktop installs required.",
        "specs": [
          "<b>Rich Shape & Graph Library:</b> Includes circles, arcs, polygons, stars, coordinate axes, number planes, matrices, tables, network graphs, and 3D cubes and spheres.",
          "<b>50+ Built-In Animation Styles:</b> Draw outlines smoothly, fade and morph shapes, trace moving points, ripple waves through groups, or zoom and pan the camera.",
          "<b>Familiar & Easy to Write:</b> Designed so anyone familiar with classic math animation tools can pick it up immediately and run animations live on the web.",
          "<b>Crisp 60fps Playback:</b> Renders sharp vector curves and smooth motion at 60 frames per second on any screen size."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/manim_hero.png\" alt=\"manim-ts rendered hero frame\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL FRAME RENDERED BY MANIM-TS</div></div>"
      },
      {
        "feature": "Smooth Shape Morphing & Vector Cutouts",
        "tech": "Any-to-Any Shape Morphing · Shape Cutouts & Combinations · Flowing Vector Fields",
        "desc": "Morph any shape smoothly into another — even a star into a circle or text into a graph — and combine overlapping shapes to create custom geometric figures.",
        "specs": [
          "<b>Glitch-Free Shape Morphing:</b> Smoothly transforms one shape into a completely different shape without twisted edges or jumping corners.",
          "<b>Combine & Cut Out Shapes:</b> Merge overlapping shapes together, keep only their intersection, or punch cutouts through figures for Venn diagrams and geometry proofs.",
          "<b>Flowing Vector Fields:</b> Visualize magnetic fields, fluid flow, and differential equations with color-coded arrows and animated stream lines.",
          "<b>Glowing Motion Trails:</b> Attach fading trails to moving dots and pendulums to trace out orbits, waves, and cycloids."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/manim_shapes.png\" alt=\"manim-ts rendered shapes frame\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL FRAME RENDERED BY MANIM-TS</div></div>"
      },
      {
        "feature": "Scrubbable Timelines & Interactive Scenes",
        "tech": "Instant Timeline Scrubbing · Click & Drag Shapes · Live On-Screen Sliders",
        "desc": "Unlike pre-rendered video files, animations stay completely interactive — viewers can scrub to any second on the timeline or grab shapes and sliders right on the canvas.",
        "specs": [
          "<b>Jump to Any Moment:</b> Drag the timeline bar forward or backward to inspect any step of a proof with zero lag.",
          "<b>Click & Drag Geometry:</b> Let viewers grab points, shapes, or vectors with their mouse or finger and move them around the scene.",
          "<b>Live Parameter Sliders:</b> Add on-screen sliders so learners can change variables like slope, amplitude, or radius and watch the animation update live.",
          "<b>Playback Speed Control:</b> Slow down complex derivations to 0.5× or speed through to 4×."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <svg width=\"100%\" height=\"150\" viewBox=\"0 0 400 150\" style=\"background:#0c0c10;border-radius:8px\">\n        <circle class=\"drawcircle\" cx=\"200\" cy=\"75\" r=\"52\" fill=\"none\" stroke=\"#e05545\" stroke-width=\"3\" stroke-dasharray=\"630\" stroke-dashoffset=\"630\"/></svg>\n        <div class=\"scrub\"><i></i><b></b></div>\n        <div><span class=\"tbtn\">▶ Play</span><span class=\"tbtn\">⏸ Pause</span><span class=\"tbtn\">1× ▾</span><span class=\"mono\" style=\"font-size:11px;color:#8a8a94\">02.41 / 06.20s</span></div></div>"
      },
      {
        "feature": "Spring Physics, Math Equations & Animated Charts",
        "tech": "Natural Spring Motion · Crisp Math Formulas · Animated Bar & Line Charts · Video & Web Export",
        "desc": "Bring animations to life with natural spring bounce, handwritten-style math equations, animated data charts, and one-click export.",
        "specs": [
          "<b>Natural Spring & Bounce Motion:</b> Choose gentle, snappy, or bouncy spring motion so objects settle into place with realistic weight.",
          "<b>Hand-Drawn Math Equations:</b> Render clean mathematical symbols, fractions, sums, and integrals that animate stroke by stroke on screen.",
          "<b>Live Animated Charts:</b> Transition smoothly between datasets on bar charts and line graphs as new numbers arrive.",
          "<b>Flexible Export Options:</b> Save your animation as a video file, a sharp vector graphic, or a standalone interactive webpage."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <div class=\"mono\" style=\"font-size:12px;margin-bottom:8px\"><span class=\"fn\">Gentle Spring</span> · <span class=\"fn\">Snappy Spring</span> · <span class=\"fn\">Bouncy</span> · <span class=\"fn\">Elastic</span></div>\n        <svg width=\"100%\" height=\"110\" viewBox=\"0 0 400 110\" style=\"background:#0c0c10;border-radius:8px\">\n        <path d=\"M10,95 C120,95 130,95 170,60 C200,35 190,70 230,70 S300,70 390,20\" fill=\"none\" stroke=\"#e05545\" stroke-width=\"2.5\"/>\n        <line x1=\"10\" y1=\"95\" x2=\"390\" y2=\"95\" stroke=\"#33333d\"/></svg>\n        <div style=\"margin-top:10px\"><span class=\"statbadge\">✓ Ready for Web &amp; Video</span></div></div>"
      },
      {
        "feature": "Rendered Gallery — Formulas, Graphs & Calculus",
        "tech": "Function Plotting · Shaded Area Under Curves · Moving Tangent Lines · Staggered Group Effects",
        "desc": "Real frames rendered by the library — showing mathematical summation formulas, plotted curves with travelling points, shaded integrals, and multi-shape compositions.",
        "specs": [
          "<b>Smooth Curve Plotting:</b> Plot any mathematical function on labeled coordinate axes with shaded regions underneath the curve.",
          "<b>Dynamic Labels & Counters:</b> Attach live-updating numbers, tangent lines, and coordinates that follow a point as it travels along a graph.",
          "<b>Choreographed Group Animations:</b> Sequence multiple steps one after another or trigger smooth wave animations across a group of shapes."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/manim_text.png\" alt=\"manim-ts rendered text and summation formula\" loading=\"lazy\">\n        <img src=\"shots/manim_axes.png\" alt=\"manim-ts rendered axes parabola plot\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL FRAMES RENDERED BY MANIM-TS</div></div>"
      },
      {
        "feature": "LIVE PLAYGROUND & PLAIN-ENGLISH ANIMATOR",
        "tech": "Interactive Live Canvas · 6 Built-In Demos · Type-to-Animate Generator · Timeline Scrubber",
        "desc": "Try the animation engine right inside this window. Pick one of the preset demos on the right, or describe any animation in plain English — like a spinning solar system or a bouncing wave — and watch it play live.",
        "specs": [
          "<b>Describe Any Scene in Plain English:</b> Type what you want to see and watch a custom animation get created and played on the canvas in seconds.",
          "<b>Full Interactive Controls:</b> Play, pause, restart, switch playback speeds from 0.5× to 4×, or drag the timeline slider across any animation."
        ],
        "art": "<div class=\"shot\" style=\"padding:8px\"><div class=\"bar\" style=\"padding:0 10px\"><i></i><i></i><i></i></div>\n        <iframe src=\"playground/index.html\" style=\"width:100%;height:560px;border:0;border-radius:8px;background:#0a0a0a;display:block\" title=\"manim-ts playground\"></iframe>\n        <div class=\"shotcap\">● LIVE — TRY THE PRESETS OR TYPE ANY ANIMATION PROMPT!</div></div>"
      }
    ]
  },
  {
    "id": "duel",
    "name": "Dual Deck",
    "sub": "A fast-paced 2-to-5 player online strategy card game where every card has a Light Side and a Dark Side — flip the deck mid-match to invert everyone's hand and escalate the stakes.",
    "tags": [
      "MULTIPLAYER CARD GAME",
      "TWO-SIDED DECK",
      "2–5 PLAYERS LIVE",
      "SOLO & SQUAD MODES"
    ],
    "badge": [
      "● LIVE",
      "live"
    ],
    "cta": {
      "label": "Experience Dual Deck →",
      "href": "https://dueldeck.vercel.app"
    },
    "slides": [
      {
        "feature": "Two-Sided Cards & Mid-Match Deck Flip",
        "tech": "112 Two-Sided Cards · Light & Dark Rulesets · Instant Table Flip · Two-Side Hand Peek",
        "desc": "Every card in the 112-card deck has two completely different faces — a classic Light Side and a high-stakes Dark Side. Whenever someone plays a Flip card, the entire table, the discard pile, and every player's hand flip over at once.",
        "specs": [
          "<b>Light Side (Classic Tactical Play):</b> Play Red, Yellow, Green, and Blue number cards along with Draw +1, Reverse, Skip, Flip, Wild, and Wild Draw +2.",
          "<b>Dark Side (High-Stakes Chaos):</b> Flips the table to Pink, Teal, Orange, and Purple cards featuring brutal Draw +5, Skip Everyone (giving you an immediate extra turn), and Wild Draw Until Color.",
          "<b>Whole-Table Inversion:</b> Landing a Flip card instantly turns every player's hand inside out, changing safe hands into risky ones in a split second.",
          "<b>Peek at Your Other Side:</b> Peek at the back side of your own cards anytime during a match so you can plan the perfect moment to trigger a flip."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/duel_home.png\" alt=\"Dual Deck landing page\" loading=\"lazy\">\n        <div class=\"duelwrap\" style=\"padding:10px 0 4px\"><div class=\"dcard light\"><span class=\"v\">7</span><small>☀ LIGHT · RED</small></div>\n        <div class=\"fliparr\">⇄</div>\n        <div class=\"dcard dark\"><span class=\"v\">+5</span><small>🌙 DARK · PURPLE</small></div></div>\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — LIVE AT DUELDECK.VERCEL.APP!</div></div>"
      },
      {
        "feature": "Balanced Opening Deals & High-Stakes Wilds",
        "tech": "Fair-Deal Hand Balancing · Guaranteed Clean Kickoff · Endless Deck Recycling",
        "desc": "Built to keep every match competitive from the first turn — preventing lopsided starting hands while keeping Dark Side power cards thrilling.",
        "specs": [
          "<b>Balanced 7-Card Opening Hands:</b> Every player's starting hand is automatically checked so nobody gets stuck with five or more cards of the exact same color on deal.",
          "<b>Clean Match Kickoff:</b> Every game is guaranteed to open on a standard number card so the first player isn't hit with an unfair penalty before taking a turn.",
          "<b>Draw Until Color Showdowns:</b> On the Dark Side, playing Wild Draw Color forces the next player to keep drawing cards one by one until they finally pull the chosen color.",
          "<b>Seamless Deck Reshuffling:</b> Long matches never stall — whenever the draw pile runs low, played cards are automatically reshuffled back into play."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <div class=\"duelwrap\" style=\"padding:14px 0\"><div class=\"dcard light\"><span class=\"v\">+2</span><small>☀ WILD DRAW 2</small></div>\n        <div class=\"fliparr\">⚡</div>\n        <div class=\"dcard dark\"><span class=\"v\">+5</span><small>🌙 DRAW FIVE</small></div>\n        <div class=\"fliparr\">⚡</div>\n        <div class=\"dcard dark\"><span class=\"v\">⏭</span><small>🌙 SKIP ALL</small></div></div>\n        <div class=\"tagrow\" style=\"justify-content:center\"><span class=\"stag\">7-Card Balanced Deal</span><span class=\"stag\">Draw Until Color</span><span class=\"stag\">Extra-Turn Skip All</span></div>\n        <div class=\"shotcap mock\">○ CARD POWERS — LIGHT &amp; DARK ACTION ROSTER</div></div>"
      },
      {
        "feature": "Live Squadron Lobbies & Private Room Codes",
        "tech": "2–5 Player Rooms · Public & Private Tables · 6-Character Invite Codes · 10-Min Auto-Cleanup",
        "desc": "Jump into public tables in seconds or host a private room for your squad using a 6-character invite code, with live seat updates and automatic cleanup for inactive rooms.",
        "specs": [
          "<b>Public & Private Squadrons:</b> Host open tables that anyone can join from the Live Squadrons list, or lock your room behind a private 6-character code.",
          "<b>Easy-to-Share Invite Codes:</b> Room codes avoid confusing look-alike characters (like 0/O and 1/I) so friends can type and join effortlessly.",
          "<b>Instant Guest or Account Play:</b> Sign in with your account or jump straight into a match in one click as a guest with a custom callsign.",
          "<b>10-Minute Idle Room Timer:</b> Unstarted rooms display a live 10-minute countdown with a 2-minute audio warning so abandoned lobbies never clutter the server."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/duel_lobby.png\" alt=\"Dual Deck live squadrons lobby\" loading=\"lazy\">\n        <img src=\"shots/duel_room.png\" alt=\"Dual Deck active squadron room with 10-minute auto-delete timer\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOTS — LIVE SQUADRON LOBBY &amp; ROOM COUNTDOWN!</div></div>"
      },
      {
        "feature": "15-Second Turn Clock, UNO Calls & Player Reports",
        "tech": "15s Turn Timer · Audio Countdown Ticks · UNO Alert Button · +2 Catch-a-Player Penalty",
        "desc": "Every turn moves fast. A 15-second turn clock prevents stalling, and forgetting to shout UNO opens a live window where anyone at the table can report you for a 2-card penalty.",
        "specs": [
          "<b>15-Second Turn Timer:</b> Keeps matches brisk with a visual countdown ring and ticking audio cues during the final 5 seconds before auto-drawing.",
          "<b>High-Tension UNO Calls:</b> When you drop to 1 or 2 cards, the glowing UNO button activates alongside a tense musical cue.",
          "<b>Catch & Report Opponents:</b> If an opponent reaches their last card without calling UNO, a Report banner pops up for the rest of the table — click it first to hand them 2 penalty cards.",
          "<b>Live Table Chat:</b> Send quick messages and reactions to the table during the match without leaving the board."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <div style=\"display:flex;gap:8px;align-items:center;margin-bottom:10px\">\n        <span class=\"statbadge\">YOUR TURN</span><span class=\"tbtn\">☀ LIGHT SIDE</span><span class=\"tbtn\">PEEK DARK</span>\n        <span class=\"mono\" style=\"font-size:11px;color:#e0b45c\">⏱ 0:12</span></div>\n        <div style=\"text-align:center;padding:8px 0\"><span class=\"glowbtn\" style=\"font-size:15px;font-weight:700\">CALL UNO!</span></div>\n        <div class=\"chatb them\" style=\"font-size:11.5px\">⚠ NOVA FORGOT TO CALL UNO! — <b>CLICK TO REPORT (+2 CARDS)</b></div>\n        <div class=\"shotcap mock\">○ MATCH HUD PREVIEW — PLAY LIVE AT DUELDECK.VERCEL.APP!</div></div>"
      },
      {
        "feature": "Smart AI Bots, Cheat-Proof Play & Synth Audio",
        "tech": "5 AI Opponents · Cheat-Proof Private Hands · Custom Sound Effects · 3 Ambient Soundtracks",
        "desc": "Play solo against five distinct AI personalities or with a full human squad — backed by fair-play protection so opponents can never peek at your cards, plus custom arcade sound effects and music.",
        "specs": [
          "<b>5 Smart AI Challengers:</b> Fill empty seats with bots (Nova, Blitz, Echo, Apex, and Vortex) that strategize around their strongest colors, save action cards, and occasionally forget UNO so you can catch them.",
          "<b>Cheat-Proof Multiplayer:</b> Each player's cards remain completely private until played — other players only see how many cards you are holding.",
          "<b>15 Custom Arcade Sound Effects:</b> Every card slap, deck flip, skip, reverse, penalty draw, and victory fanfare triggers crisp custom audio.",
          "<b>3 Switchable Music Themes:</b> Choose between three atmospheric background tracks (Midnight Signal, Velvet Static, and Neon Drift) with instant mute controls."
        ],
        "art": "<div class=\"shot\"><div class=\"bar\"><i></i><i></i><i></i></div><div class=\"flow\">\n        <div class=\"fnode\"><b>Nova · Blitz · Echo</b><small>Smart AI Challengers</small></div><div class=\"farr\">·</div>\n        <div class=\"fnode\"><b>Private Hands</b><small>Fair-Play Protected</small></div><div class=\"farr\">·</div>\n        <div class=\"fnode\"><b>15 Custom SFX</b><small>Flip · Skip · UNO · Win</small></div><div class=\"farr\">·</div>\n        <div class=\"fnode\"><b>3 Music Tracks</b><small>Switchable Themes</small></div>\n      </div><div class=\"tagrow\" style=\"justify-content:center;margin-top:12px\"><span class=\"stag\">Midnight Signal</span><span class=\"stag\">Velvet Static</span><span class=\"stag\">Neon Drift</span></div>\n        <div class=\"shotcap mock\">○ SOLO AI, FAIR PLAY &amp; SOUND DESIGN — LIVE AT DUELDECK.VERCEL.APP!</div></div>"
      }
    ]
  },
  {
    "id": "buddy",
    "name": "Desktop Buddy",
    "sub": "A lightweight, privacy-first animated companion that lives on the corner of your screen — reacting to your apps, music, and late-night coding sessions in 5 Indian languages.",
    "tags": [
      "DESKTOP COMPANION",
      "5 LANGUAGES",
      "FOCUS TIMER",
      "MINI-GAME"
    ],
    "badge": [
      "◐ IN DEV",
      "dev"
    ],
    "cta": {
      "label": "Star on GitHub →",
      "href": "https://github.com/Subadeepan-Y"
    },
    "slides": [
      {
        "feature": "Meet Bones — Your Corner Screen Companion",
        "tech": "100% Offline & Private · Ultra-Light Memory · 30-Day Activity Streaks · Windows Installer",
        "desc": "Bones sits quietly on the corner of your desktop, keeping you company while you code, study, or browse — running completely offline on your PC so none of your screen activity ever leaves your device.",
        "specs": [
          "<b>100% Local & Private:</b> Senses your active app title, battery level, and idle time locally on your computer with zero cloud tracking.",
          "<b>Featherlight on Battery & RAM:</b> Uses less than 100MB of memory so it never slows down your games, browser, or coding tools.",
          "<b>30-Day Streak Tracker:</b> Remembers your daily streaks and companion history even across app updates and restarts."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/buddy_hub_new.png\" alt=\"Desktop Buddy Bones Master Hub control panel\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — BONES DESKTOP COMPANION MASTER HUB</div></div>"
      },
      {
        "feature": "Corner Overlay, Cinema Mode & Focus Guard",
        "tech": "Click-Through Overlay · Multi-Monitor Support · Auto-Hide in Fullscreen · Doomscroll Limiter",
        "desc": "Stays visible above your windows without ever stealing your keyboard focus or blocking your clicks — and automatically steps out of the way whenever you watch a movie or launch a game.",
        "specs": [
          "<b>Never Blocks Your Work:</b> Sits gently in the corner across single or multi-monitor setups without interrupting typing or mouse clicks.",
          "<b>Automatic Cinema Mode:</b> Detects fullscreen YouTube, Netflix, VLC, or gaming sessions and hides itself automatically until you finish.",
          "<b>Focus & Doomscroll Limiter:</b> Set a 1-to-60 minute timer that nudges you back to work when you spend too long scrolling social media."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/buddy_desktop.png\" alt=\"Desktop Buddy live on desktop corner\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — LIVE DESKTOP OVERLAY</div></div>"
      },
      {
        "feature": "5-Language Banter Across 100+ Apps",
        "tech": "Tanglish · Kannada · Telugu · Malayalam · Hindi · 3 Speech Bubble Styles · Top-Bar Reminders",
        "desc": "Recognizes over 100 popular apps — from VS Code, terminals, and Zoom meetings to Spotify and Valorant — cheering your wins and roasting your late-night bug streaks in five regional languages.",
        "specs": [
          "<b>100+ App Reactions:</b> Notices when you switch between coding editors, browser tabs, video calls, music players, and games.",
          "<b>5 Regional Languages:</b> Banters naturally in Tanglish, Kannada, Telugu, Malayalam, and Hindi.",
          "<b>3 Speech Bubble Styles & Reminders:</b> Choose between a side chat box, a floating pill above Bones, or a bottom caption bar — plus sleek top-of-screen task reminders."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/buddy_chat.png\" alt=\"Desktop Buddy Tanglish dialogue popup\" loading=\"lazy\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — LIVE TANGLISH BANTER</div></div>"
      },
      {
        "feature": "Expressive Poses, Mini-Game & Control Hub",
        "tech": "6 Animated Moods · Drag & Poke Reactions · Built-In Catch Mini-Game · Custom Size & Frequency",
        "desc": "Toss Bones across the screen, poke him until he gets grumpy, watch him doze off when you step away, or open the Control Hub to customize his size, mood, and chatter.",
        "specs": [
          "<b>Interactive Poses & Moods:</b> Switches between victory, facepalm, shock, cool sunglasses, heart-eyes, and a sleepy nap mode after 90 seconds of inactivity.",
          "<b>Playable Desktop Mini-Game:</b> Launch a quick built-in Catch & Catch game or preview all animations anytime you need a 2-minute break.",
          "<b>Full Control Hub:</b> Scale Bones anywhere from 1% to 100% size, adjust how often he talks, switch languages, and install one-click updates."
        ],
        "art": "<div class=\"shot realshot\"><div class=\"bar\"><i></i><i></i><i></i></div>\n        <img src=\"shots/buddy_pose.png\" alt=\"Desktop Buddy floating reactive pose\" loading=\"lazy\" style=\"max-height:400px;width:auto;max-width:100%;margin:0 auto\">\n        <div class=\"shotcap\">● ACTUAL SCREENSHOT — REACTIVE POSE RIG</div></div>"
      }
    ]
  }
];
