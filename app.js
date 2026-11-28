/* Kiana Peiro Ahmady — portfolio. Vanilla JS, no dependencies. */

/* ---------------- data ---------------- */
const GH = "https://github.com/kianapeiro/";

const FEATURED = [
  { t: "mytorch — NN framework from scratch", c: "Computational Intelligence", lang: "Python · NumPy",
    d: "A mini deep-learning framework (tensor, layers, CNN, optimizers, losses) built from scratch — trained on WDBC and FER2013 facial-expression data, plus an evolutionary-algorithm Tetris agent.",
    repo: "computational-intelligence-projects", badges: ["Python", "CNN", "Genetic Algorithm"] },
  { t: "Two-phase flow numerical simulator", c: "Reservoir Modeling & Simulation", lang: "Python · NumPy",
    d: "Numerical simulation of water–oil two-phase flow in porous media — pressure and saturation solvers with versioned notebooks, sensitivity runs, and ECLIPSE deck exercises.",
    repo: "reservoir-modeling-homeworks", badges: ["NumPy", "Porous Media", "ECLIPSE"] },
  { t: "TurtleBot3 maze solver", c: "Robotics", lang: "ROS · Python · Gazebo",
    d: "A full ROS package: simulated maze world, launch pipeline, and navigation logic for an autonomous TurtleBot3 — plus multi-robot control and vision-based object tracking homeworks.",
    repo: "robotics-course-projects", badges: ["ROS", "Gazebo", "Autonomy"] },
  { t: "Petrophysical well-log evaluation", c: "Well Log Interpretation", lang: "Geolog 8",
    d: "Complete petrophysical evaluation of two field wells — log QC, lithology cross-plots, VSH estimation and net-pay calculation from raw LAS data.",
    repo: "well-log-interpretation-project", badges: ["Petrophysics", "LAS", "Net Pay"] },
  { t: "ESP32 Modbus ↔ MQTT bridge", c: "Internet of Things", lang: "Embedded C++ · Arduino",
    d: "Progressive IoT chain on ESP32: MQTT basics → Modbus RTU master/slave → a full gateway translating between industrial field devices and an MQTT broker.",
    repo: "internet-of-things-esp32", badges: ["ESP32", "MQTT", "Modbus"] },
  { t: "Listening-exam microservice", c: "Software Engineering", lang: "Django · Docker",
    d: "A Django microservice for managing listening exams — audio upload, question banks, student records and filtering — deployed with Docker Compose.",
    repo: "software-engineering-microservice", badges: ["Django", "Docker", "Microservice"] },
];

const GROUPS = [
  ["Petroleum Engineering — MSc", [
    ["reservoir-modeling-homeworks", "two-phase flow solvers · ECLIPSE decks", "Python"],
    ["advanced-formation-evaluation-project", "ML formation evaluation from logs", "Jupyter"],
    ["fractured-reservoir-course-project", "enhanced-ROI well placement · Petrel model", "Petrel"],
    ["pvt-properties-correlations", "15-property PVT correlation study · PVTSim", "Excel"],
    ["msc-petroleum-coursework", "production · petrophysics · eng. math · TA handouts", "Python"],
    ["fracture-network-msc", "MSc thesis — private", "Python · private"],
  ]],
  ["Petroleum Engineering — BSc", [
    ["well-log-interpretation-project", "Geolog petrophysical evaluation of two wells", "Geolog 8"],
    ["drilling-engineering-coursework", "drilling lab reports · casing design · corrosion", "Reports"],
    ["reservoir-simulation-eclipse-petrel", "internship: ECLIPSE · Petrel · Excel VBA · 10 reports", "ECLIPSE"],
    ["well-planning-landmark-training", "directional planning with COMPASS/Wellplan", "Landmark"],
  ]],
  ["AI & Data", [
    ["computational-intelligence-projects", "mytorch · FER2013 CNN · GA Tetris", "Python"],
    ["ai-minor-projects", "search-algorithm game · Taxi-v3 DP/RL", "Python"],
  ]],
  ["Systems & Low-level", [
    ["computer-architecture-labs", "VHDL basic computer: ALU · CU · memory", "VHDL"],
    ["logic-circuits-labs", "Verilog: adders · BCD · FSMs · registers", "Verilog"],
    ["microprocessors-projects", "Proteus/Arduino project · x86 assembly · labs", "Arduino"],
    ["internet-of-things-esp32", "MQTT · Modbus RTU · full bridge + TA lecture", "C++"],
    ["operating-systems-lab", "C: schedulers · pipes · reader-writer", "C"],
    ["electric-circuits-labs", "LTspice design & simulation sessions", "LTspice"],
  ]],
  ["Software & Algorithms", [
    ["software-engineering-microservice", "Django + Docker exam microservice", "Django"],
    ["robotics-course-projects", "TurtleBot3 ROS homeworks + maze final", "ROS"],
    ["algorithm-design-homeworks", "7 assignments of C++ solutions", "C++"],
    ["applied-linear-algebra-homeworks", "NumPy/SciPy notebooks (TA'd course)", "Jupyter"],
    ["c-programming-workshop", "13 weekly C assignments + sets (TA'd course)", "C"],
    ["web-programming-projects", "Sudoku · weather app · early portfolio", "JavaScript"],
    ["signals-and-systems-coursework", "homework solutions + digital radio project", "MATLAB"],
    ["theory-of-languages-projects", "regex→NFA · CFG→NPDA · Turing machines", "Python"],
    ["multimedia-final-project", "Flask streaming catalog: DASH · HLS · CDN", "Python"],
    ["multimedia-minor-projects", "dithering · Huffman · RLE · OpenCV", "Jupyter"],
    ["kianapeiro.github.io", "this website", "HTML/CSS/JS"],
  ]],
];

/* ---------------- render ---------------- */
const $ = (s) => document.querySelector(s);

$("#featured").innerHTML = FEATURED.map(f => `
  <article class="fcard reveal">
    <div class="fcard-top"><h3>${f.t}</h3><span class="fclient">${f.c}</span></div>
    <p>${f.d}</p>
    <div class="fbadges">${f.badges.map(b => `<span>${b}</span>`).join("")}</div>
    <a class="flink" href="${GH}${f.repo}" target="_blank" rel="noopener">open repository ↗</a>
  </article>`).join("");

$("#works-groups").innerHTML = GROUPS.map(([title, items]) => `
  <div class="wgroup reveal">
    <h3>${title}</h3>
    <div class="wgrid">
      ${items.map(([repo, desc, lang]) => {
        const priv = (lang || "").includes("private");
        const inner = `<strong>${repo}</strong><span>${desc}</span><span class="wlang">${lang}</span>`;
        return priv
          ? `<div class="wcard" style="opacity:.55;cursor:not-allowed">${inner}</div>`
          : `<a class="wcard" href="${GH}${repo}" target="_blank" rel="noopener">${inner}</a>`;
      }).join("")}
    </div>
  </div>`).join("");

/* ---------------- typing ---------------- */
const ROLES = [
  "Petroleum Engineer (Reservoir) × Computer Engineer",
  "AI/ML for subsurface applications",
  "Fracture network modeling · DL + RL",
  "Physics-informed methods for formation evaluation",
  "MSc @ Amirkabir University of Technology",
];
const typedEl = $("#typed");
let ri = 0, ci = 0, del = false;
(function tick() {
  const word = ROLES[ri];
  typedEl.textContent = word.slice(0, ci);
  if (!del && ci < word.length) { ci++; setTimeout(tick, 42); }
  else if (!del) { del = true; setTimeout(tick, 2100); }
  else if (ci > 0) { ci--; setTimeout(tick, 18); }
  else { del = false; ri = (ri + 1) % ROLES.length; setTimeout(tick, 350); }
})();

/* ---------------- scroll reveal ---------------- */
const io = new IntersectionObserver((es) => {
  es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------------- particle field (calm = AI network, hallucination = storm) ---------------- */
const cv = document.getElementById("field");
const ctx = cv.getContext("2d");
let W, H, nodes = [], hallucination = false, mouse = { x: -9e3, y: -9e3 };
let hue = 200, flow = [];

function resize() {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  const n = Math.min(110, Math.floor((W * H) / 16000));
  nodes = Array.from({ length: n }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.8 + 0.6,
  }));
}
addEventListener("resize", resize); resize();
addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

function ensureFlow() {
  if (flow.length !== 64) {
    flow = Array.from({ length: 64 }, (_, i) =>
      Array.from({ length: 48 }, () => Math.sin(i * 0.31 + Math.random() * 6.28) * Math.cos(Math.random() * 3.14)));
  }
}

function frame(t) {
  ctx.clearRect(0, 0, W, H);
  if (hallucination) {
    hue = (hue + 0.6) % 360;
    ensureFlow();
  }
  const linkDist = hallucination ? 130 : 120;

  for (const p of nodes) {
    if (hallucination) {
      // flow-field warp: angle from a pseudo-noise grid, speed ramps up
      const gx = Math.floor((p.x / W) * 63), gy = Math.floor((p.y / H) * 47);
      const a = (flow[gy % 48]?.[gx % 64] ?? 0) * Math.PI * 1.7 + t * 0.0004;
      const sp = 1.9;
      p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp;
    }
    // gentle mouse attraction in calm mode
    const dx = mouse.x - p.x, dy = mouse.y - p.y, d2 = dx * dx + dy * dy;
    if (!hallucination && d2 < 24000) { p.vx += dx * 0.000045; p.vy += dy * 0.000045; }
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    p.x = Math.max(0, Math.min(W, p.x)); p.y = Math.max(0, Math.min(H, p.y));
  }
  // links
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
      if (d < linkDist) {
        const alpha = (1 - d / linkDist) * (hallucination ? 0.34 : 0.15);
        ctx.strokeStyle = hallucination ? `hsla(${(hue + d * 0.4) % 360},85%,62%,${alpha})` : `rgba(88,166,255,${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
  }
  // nodes
  for (const p of nodes) {
    ctx.fillStyle = hallucination ? `hsla(${(hue + p.x * 0.25) % 360},90%,65%,.85)` : "rgba(88,166,255,.7)";
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (hallucination ? 1.5 : 1), 0, 6.283); ctx.fill();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------------- hallucination toggle ---------------- */
const btn = document.getElementById("hallucinate");
btn.addEventListener("click", () => {
  hallucination = !hallucination;
  document.body.classList.toggle("hallu", hallucination);
  btn.setAttribute("aria-pressed", String(hallucination));
});
