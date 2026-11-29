/* Kiana Peiro Ahmady — portfolio. Vanilla JS, no dependencies. */

/* ---------------- works data (icon, repo, desc, lang, dot color, category) ---------------- */
const GH = "https://github.com/kianapeiro/";
const CATS = ["All", "Petroleum", "AI & Data", "Systems", "Software"];

const WORKS = [
  // Petroleum — MSc
  ["🛢", "reservoir-modeling-homeworks", "two-phase flow solvers · ECLIPSE decks · sensitivity runs", "Python", "#3572A5", "Petroleum"],
  ["🔍", "advanced-formation-evaluation-project", "ML-based formation evaluation from well logs", "Jupyter", "#DA5B0B", "Petroleum"],
  ["⛰", "fractured-reservoir-course-project", "enhanced-ROI well placement · Petrel dual-porosity model", "Petrel", "#f0883e", "Petroleum"],
  ["🌡", "pvt-properties-correlations", "15-property PVT correlation study · PVTSim finals", "Excel", "#217346", "Petroleum"],
  ["📚", "msc-petroleum-coursework", "production · petrophysics · geology · eng. math · TA handouts", "Python", "#3572A5", "Petroleum"],
  ["🔒", "fracture-network-msc", "MSc thesis — fracture networks + deep/RL (private)", "Python", "#3572A5", "Petroleum", true],
  // Petroleum — BSc
  ["📉", "well-log-interpretation-project", "Geolog petrophysical evaluation of two wells", "Geolog 8", "#1A237E", "Petroleum"],
  ["⛏", "drilling-engineering-coursework", "drilling lab reports · casing design · corrosion", "Reports", "#8b949e", "Petroleum"],
  ["🏭", "reservoir-simulation-eclipse-petrel", "internship: ECLIPSE · Petrel · Excel VBA · 10 reports", "ECLIPSE", "#4B0082", "Petroleum"],
  ["🧭", "well-planning-landmark-training", "directional planning with COMPASS/Wellplan", "Landmark", "#004B8D", "Petroleum"],
  // AI & Data
  ["🧠", "computational-intelligence-projects", "mytorch NN framework · FER2013 CNN · GA Tetris", "Python", "#3572A5", "AI & Data"],
  ["♟", "ai-minor-projects", "search-algorithm game agent · Taxi-v3 DP/RL", "Python", "#3572A5", "AI & Data"],
  // Systems & Low-level
  ["🖥", "computer-architecture-labs", "VHDL basic computer: ALU · CU · memory", "VHDL", "#c9a2f7", "Systems"],
  ["⚡", "logic-circuits-labs", "Verilog: adders · BCD counters · FSMs · registers", "Verilog", "#b2b8c9", "Systems"],
  ["🔩", "microprocessors-projects", "Proteus/Arduino project · x86 assembly · labs", "Arduino", "#00979D", "Systems"],
  ["📡", "internet-of-things-esp32", "MQTT · Modbus RTU · full bridge + TA lecture", "C++", "#f34b7d", "Systems"],
  ["🐧", "operating-systems-lab", "C: schedulers · pipes · reader-writer", "C", "#555555", "Systems"],
  ["🔌", "electric-circuits-labs", "LTspice design & simulation sessions", "LTspice", "#8B0000", "Systems"],
  // Software & Algorithms
  ["🌐", "software-engineering-microservice", "Django + Docker exam microservice", "Django", "#092E20", "Software"],
  ["🤖", "robotics-course-projects", "TurtleBot3 ROS homeworks + maze final", "ROS", "#22314E", "Software"],
  ["🧩", "algorithm-design-homeworks", "7 assignments of C++ solutions", "C++", "#f34b7d", "Software"],
  ["➗", "applied-linear-algebra-homeworks", "NumPy/SciPy notebooks (TA'd course)", "Jupyter", "#DA5B0B", "Software"],
  ["⌨", "c-programming-workshop", "13 weekly C assignments + extra sets (TA'd course)", "C", "#555555", "Software"],
  ["🎨", "web-programming-projects", "Sudoku · weather app · early portfolio", "JavaScript", "#f1e05a", "Software"],
  ["📶", "signals-and-systems-coursework", "homework solutions + digital radio project", "MATLAB", "#e16737", "Software"],
  ["🔤", "theory-of-languages-projects", "regex→NFA · CFG→NPDA · Turing machines", "Python", "#3572A5", "Software"],
  ["🎬", "multimedia-final-project", "Flask streaming catalog: DASH · HLS · CDN", "Python", "#3572A5", "Software"],
  ["🖼", "multimedia-minor-projects", "dithering · Huffman · RLE · OpenCV", "Jupyter", "#DA5B0B", "Software"],
  ["🌐", "kianapeiro.github.io", "this website", "HTML/CSS/JS", "#e34c26", "Software"],
];

/* ---------------- render works + filters ---------------- */
const $ = (s) => document.querySelector(s);
const cardHTML = ([ico, repo, desc, lang, dot, cat, locked]) => {
  const inner = `
    <div class="wico">${ico}</div>
    <strong>${repo}</strong>
    <span class="wdesc">${desc}</span>
    <span class="wmeta"><span class="wdot" style="background:${dot}"></span>${lang}${locked ? " · private" : ""}</span>`;
  return locked
    ? `<div class="wcard locked" title="private repository">${inner}</div>`
    : `<a class="wcard reveal" href="${GH}${repo}" target="_blank" rel="noopener" data-cat="${cat}">${inner}</a>`;
};

$("#works-grid").innerHTML = WORKS.map(cardHTML).join("");

const counts = CATS.map(c => [c, c === "All" ? WORKS.length : WORKS.filter(w => w[5] === c).length]);
$("#filters").innerHTML = counts.map(([c, n], i) =>
  `<button class="chip${i === 0 ? " on" : ""}" data-cat="${c}">${c}<span class="n">${n}</span></button>`).join("");

$("#filters").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === chip));
  const cat = chip.dataset.cat;
  document.querySelectorAll("#works-grid .wcard").forEach(card => {
    const show = cat === "All" || card.dataset.cat === cat || card.classList.contains("locked");
    card.classList.toggle("hidden", !show);
    if (show) card.classList.add("in");
  });
});

/* ---------------- counters (animated) ---------------- */
const counterIO = new IntersectionObserver((es) => {
  es.forEach((e) => {
    if (!e.isIntersecting) return;
    counterIO.unobserve(e.target);
    e.target.querySelectorAll(".num").forEach((num) => {
      const to = +num.dataset.to;
      const t0 = performance.now();
      (function step(t) {
        const k = Math.min(1, (t - t0) / 1200);
        num.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  });
}, { threshold: 0.3 });
counterIO.observe(document.getElementById("counters"));

/* ---------------- pixel kitten (drawn cell-by-cell) ---------------- */
(function kitten() {
  const W = 17, H = 16;
  const g = Array.from({ length: H }, () => Array(W).fill("."));
  const put = (x, y, c) => { if (y >= 0 && y < H && x >= 0 && x < W) g[y][x] = c; };
  const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(x, y, c); };

  const O = "#f5a75c";  // fur
  const P = "#ff9eb0";  // pink (inner ear, nose, blush)
  const Wm = "#fdf4e3"; // cream muzzle
  const E = "#2b2118";  // eyes / mouth
  const B = "#ff7aa2";  // bow
  const D = "#e2467e";  // bow knot
  const Gl = "#ffffff"; // eye glint

  // head
  rect(3, 6, 13, 6, O);
  rect(1, 7, 15, 13, O);
  rect(2, 14, 14, 14, O);
  // ears — tall triangles with pink inner
  rect(2, 2, 3, 2, O);
  rect(1, 3, 4, 3, O); put(2, 3, P); put(3, 3, P);
  rect(1, 4, 5, 4, O); put(2, 4, P); put(3, 4, P);
  rect(1, 5, 5, 5, O);
  rect(13, 2, 14, 2, O);
  rect(12, 3, 15, 3, O); put(13, 3, P); put(14, 3, P);
  rect(11, 4, 15, 4, O); put(13, 4, P); put(14, 4, P);
  rect(11, 5, 15, 5, O);
  // bow — two loops + knot, dark outline row
  rect(4, 0, 7, 0, B);   rect(9, 0, 12, 0, B);
  rect(3, 1, 7, 2, B);   rect(9, 1, 13, 2, B);
  put(8, 0, D);
  rect(8, 1, 8, 4, D);   rect(9, 1, 9, 4, D);
  rect(4, 3, 4, 4, B);   rect(12, 3, 13, 4, B);
  put(4, 2, D); put(12, 2, D); put(7, 3, D); put(9, 3, D);
  // muzzle
  rect(6, 11, 10, 11, Wm);
  rect(5, 12, 11, 13, Wm);
  rect(6, 14, 10, 14, Wm);
  // eyes (2 wide, 2 tall) + glints
  rect(4, 9, 5, 10, E); rect(11, 9, 12, 10, E);
  put(5, 9, Gl); put(12, 9, Gl);
  // nose + w-mouth
  rect(8, 11, 9, 11, P);
  put(7, 12, E); put(9, 12, E); put(8, 13, E);
  // blush + whiskers
  rect(2, 10, 3, 10, P); rect(13, 10, 14, 10, P);
  put(0, 10, Wm); put(16, 10, Wm); put(0, 12, Wm); put(16, 12, Wm);

  const PAL = { O, P, W: Wm, E, B, D, G: Gl };
  const px = 9;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W * px} ${H * px}" shape-rendering="crispEdges" style="width:100%;image-rendering:pixelated">`;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = g[y][x];
    if (c !== ".") svg += `<rect x="${x * px}" y="${y * px}" width="${px}" height="${px}" fill="${PAL[c] || c}"/>`;
  }
  svg += "</svg>";
  const host = document.getElementById("kitten");
  if (host) host.innerHTML = svg;
})();

/* ---------------- typing ---------------- */
const ROLES = [
  "Petroleum Engineer (Reservoir) × Computer Engineer",
  "AI/ML for subsurface applications",
  "Fracture network modeling · DL + RL",
  "Physics-informed methods for formation evaluation",
  "MSc @ Amirkabir University of Technology",
];
const typedEl = document.getElementById("typed");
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
      const gx = Math.floor((p.x / W) * 63), gy = Math.floor((p.y / H) * 47);
      const a = (flow[gy % 48]?.[gx % 64] ?? 0) * Math.PI * 1.7 + t * 0.0004;
      const sp = 1.9;
      p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp;
    }
    const dx = mouse.x - p.x, dy = mouse.y - p.y, d2 = dx * dx + dy * dy;
    if (!hallucination && d2 < 24000) { p.vx += dx * 0.000045; p.vy += dy * 0.000045; }
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    p.x = Math.max(0, Math.min(W, p.x)); p.y = Math.max(0, Math.min(H, p.y));
  }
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
