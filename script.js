/* ============================================================
   Sudu Menika – Romantic Proposal Script
   ============================================================ */

const SHEET_URL = "https://script.google.com/macros/s/AKfycby59jo8ikFp63Jip4ovPrzQuU1ujCYLHFiBrWrB41h0gVsKmWgh35YeldTLkYH7-jEW4A/exec";

const answers = {};

const screenQuestions = {
  "screen-1": "Do you love me?",
  "screen-2": "Delete fake FB account?",
  "screen-3": "Create new FB with real name?",
  "screen-4": "Put Relationship on FB?",
  "screen-5": "Do it today?"
};

// Track which screen we came from before the wrong-answer screen
let previousScreen = null;

// ── Background floating hearts ────────────────────────────────
(function spawnBgHearts() {
  const bg = document.getElementById("hearts-bg");
  const emojis = ["💖","💗","💓","💝","💞","🌸","✨","💕","🌹","💘"];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement("span");
    el.className = "bg-heart";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const left  = Math.random() * 100;
    const dur   = 7 + Math.random() * 10;
    const delay = Math.random() * 14;
    const rot   = (Math.random() - 0.5) * 40 + "deg";
    el.style.cssText = `left:${left}%;--dur:${dur}s;--delay:${delay}s;--rot:${rot};font-size:${1 + Math.random() * 1.3}rem`;
    bg.appendChild(el);
  }
})();

// ── No button clicked ─────────────────────────────────────────
function clickedNo(fromScreenId) {
  // Record "No" click for this question
  const qLabel = screenQuestions[fromScreenId] || fromScreenId;
  const noKey  = qLabel + " (No clicks)";
  answers[noKey] = (answers[noKey] || 0) + 1;

  // Remember which screen to return to
  previousScreen = fromScreenId;

  // Show the wrong-answer screen
  showScreen("screen-wrong");
}

// ── Try Again – go back to previous screen ────────────────────
function tryAgain() {
  if (previousScreen) {
    showScreen(previousScreen);
  }
}

// ── Yes button – explode + transition ────────────────────────
function yesExplode(btn, nextScreenId) {
  const currentScreen = btn.closest(".screen");
  const qLabel = screenQuestions[currentScreen.id] || currentScreen.id;
  answers[qLabel] = "Yes";

  // Burst ring at button position
  const r  = btn.getBoundingClientRect();
  const cx = r.left + r.width  / 2;
  const cy = r.top  + r.height / 2;

  const burst = document.createElement("div");
  burst.className = "burst";
  burst.style.cssText = `left:${cx-30}px;top:${cy-30}px;width:60px;height:60px;` +
                        `background:radial-gradient(circle,#ff6b9d,#e8305a)`;
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 600);

  // Heart particles
  launchHearts(cx, cy, 32);

  // Animate button out
  btn.disabled = true;
  btn.style.transition = "transform 0.4s ease, opacity 0.4s ease";
  btn.style.transform  = "scale(1.35)";
  btn.style.opacity    = "0";

  // Go to next screen
  setTimeout(() => showScreen(nextScreenId), 600);

  // Submit running tally to Google Sheet
  submitToSheet();
}

// ── Screen transition ─────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const next = document.getElementById(id);
  if (next) next.classList.add("active");
}

// ── Heart canvas particles ────────────────────────────────────
const canvas    = document.getElementById("heart-canvas");
const ctx       = canvas.getContext("2d");
const particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function heartPath(cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 10, size / 10);
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.bezierCurveTo( 5, -10,  12, -3, 0,  6);
  ctx.bezierCurveTo(-12, -3, -5, -10, 0, -4);
  ctx.restore();
}

function launchHearts(x, y, count) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const speed = 3 + Math.random() * 7;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size:    6 + Math.random() * 12,
      alpha:   1,
      color:   `hsl(${330 + Math.random()*40},90%,${55+Math.random()*20}%)`,
      gravity: 0.18 + Math.random() * 0.12
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x     += p.vx;
    p.y     += p.vy;
    p.vy    += p.gravity;
    p.alpha -= 0.018;
    if (p.alpha <= 0) { particles.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle   = p.color;
    heartPath(p.x, p.y, p.size);
    ctx.fill();
    ctx.restore();
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── Submit to Google Sheet ────────────────────────────────────
function submitToSheet() {
  if (!SHEET_URL || SHEET_URL === "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE") return;
  fetch(SHEET_URL, {
    method: "POST",
    mode:   "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ timestamp: new Date().toISOString(), ...answers })
  }).catch(() => {});
}
