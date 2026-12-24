// The glyphs share a local coordinate system centered on the canvas.
const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const missing = canvas.hasAttribute("data-404");
const glyphs = missing
  ? [
      new Path2D(
        "M-430 45L-315 -165H-218V15H-186V86H-218V165H-293V86H-430Z M-353 15H-293V-99Z M-149 -32C-149 -220 149 -220 149 -32V32C149 220 -149 220 -149 32Z M-65 -32C-65 -123 65 -123 65 -32V32C65 123 -65 123 -65 32Z M181 45L296 -165H393V15H425V86H393V165H318V86H181Z M258 15H318V-99Z",
      ),
    ]
  : [
      new Path2D(
        "M-395 210 L-235 -210 H-92 L64 210 H-52 L-78 131 H-251 L-279 210 Z M-222 41 H-107 L-163 -123 Z M64 210 V-210 H240 C450 -210 450 85 242 85 H174 V210 Z M174 -116 V-9 H235 C310 -9 310 -116 235 -116 Z",
      ),
      new Path2D(
        "M-172 -174 L-395 -36 V36 L-172 174 V64 L-291 0 L-172 -64 Z M-125 235 L35 -235 H131 L-29 235 Z M172 -174 L395 -36 V36 L172 174 V64 L291 0 L172 -64 Z",
      ),
      new Path2D(
        "M-355 211 L-188 -211 H-30 L140 211 H15 L-15 127 H-206 L-236 211 Z M-173 31 H-49 L-111 -123 Z M100 -211 H248 C466 -211 466 81 248 81 H211 L177 -12 H242 C315 -12 315 -118 242 -118 H135 Z",
      ),
      new Path2D(
        "M-55 -146V139H-151V111C-238 200 -392 132 -392 -4C-392 -148 -238 -202 -151 -119V-146Z M-292 -4A71 71 0 1 0 -150 -4A71 71 0 1 0 -292 -4Z M25 248V-146H121V-117C213 -206 370 -150 370 -4C370 136 217 198 123 110V248Z M121 -4A73 73 0 1 0 267 -4A73 73 0 1 0 121 -4Z",
      ),
      new Path2D(
        "M-384 205L-258 -205H-88L36 205H-80L-99 131H-244L-265 205ZM-221 43H-124L-173 -119ZM58 205V-205H309L397 -117V12L309 100H170V205ZM170 -110V5H261L290 -24V-81L261 -110Z",
      ),
    ];
let choice = 0,
  x = 0,
  y = 0,
  tx = 0,
  ty = 0,
  frame = 0,
  hover = false,
  phase = 0;
let angle = 0;
function draw() {
  const css = getComputedStyle(canvas);
  const ink = css.getPropertyValue("--blue"),
    paper = css.getPropertyValue("--bg");
  ctx.clearRect(0, 0, 1100, 1000);
  ctx.save();
  ctx.translate(550 + 18 * x, 500 + 15 * y + 8 * phase);
  ctx.rotate((missing ? -0.13 : -0.28) + 0.09 * x + 0.038 * phase);
  ctx.scale(0.97, 0.97);
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  function orbit(front) {
    ctx.save();
    ctx.rotate(-0.32 + 0.13 * y);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      532,
      158 + 45 * y,
      0,
      front ? 0 : Math.PI,
      front ? Math.PI : 2 * Math.PI,
    );
    ctx.stroke();
    const a = (front ? 0.18 : 1.22) * Math.PI + phase * 0.48 + x * 0.35;
    ctx.beginPath();
    ctx.arc(
      532 * Math.cos(a),
      (158 + 45 * y) * Math.sin(a),
      front ? 15 : 10,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.restore();
  }
  orbit(false);
  // Slice the monogram in depth, changing projection with pointer position.
  const shape = glyphs[choice];
  ctx.save();
  // Project the horizontal axis and extrusion depth after yaw rotation.
  const cos = Math.cos(angle),
    sin = Math.sin(angle);
  ctx.scale(1 - 0.12 * Math.abs(sin), 1 - 0.12 * Math.abs(sin));
  ctx.transform(
    0.96 - 0.06 * x,
    -0.06 + 0.08 * y,
    -0.24 + 0.08 * x,
    1 - 0.06 * y,
    0,
    0,
  );
  const dx = 106 - 54 * x,
    dy = 148 - 54 * y + 12 * phase;
  ctx.lineJoin = "round";
  for (let i = 30; i >= 0; i--) {
    const z = (i / 30 - 0.5) * (cos - (dx / 380) * sin < 0 ? -1 : 1);
    ctx.save();
    ctx.translate(z * (dx * cos + 186 * sin), z * dy * cos);
    ctx.transform(cos - (dx / 380) * sin, (-dy / 380) * sin, 0, 1, 0, 0);
    ctx.fillStyle = paper;
    ctx.fill(shape, "evenodd");
    ctx.lineWidth = i ? 2.35 : 4;
    ctx.stroke(shape);
    if (!i) {
      ctx.clip(shape, "evenodd");
      ctx.lineWidth = 1.65;
      if (choice === 3) ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      for (let k = -700; k < 700; k += choice === 4 ? 17 : 10) {
        ctx.moveTo(k - 240, 460);
        ctx.lineTo(k + 240, -460);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
  orbit(true);
  for (const [sx, sy, r] of [
    [-323, -349, 37],
    [256, 362, 26],
    [-247, -376, 10],
  ]) {
    ctx.save();
    ctx.translate(sx - 22 * x, sy - 22 * y);
    ctx.rotate(0.3 + 0.5 * phase);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    for (let i = 0; i < 4; i++) {
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.rotate(Math.PI / 2);
    }
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
const pause = document.querySelector("#pause-art");
let paused = false,
  visible = false,
  drag = null,
  last = 0,
  elapsed = 0;
function wake() {
  if (!frame && visible && !document.hidden && !paused && !motion.matches) {
    frame = requestAnimationFrame(animate);
  }
}
function animate(now) {
  frame = 0;
  if (!visible || document.hidden || paused || motion.matches) return;
  const dt = Math.min(60, now - last);
  if (hover || dt >= 32) {
    last = now;
    elapsed += dt * 0.001;
    const ease = 1 - Math.exp(-dt / 105);
    x += (tx - x) * ease;
    y += (ty - y) * ease;
    phase = Math.sin(elapsed * (hover ? 1.4 : 0.95)) * (hover ? 0.85 : 0.5);
    draw();
  }
  wake();
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  wake();
}).observe(canvas);
document.addEventListener("visibilitychange", wake);
function resetMotion() {
  pause.hidden = motion.matches;
  x = y = tx = ty = phase = 0;
  draw();
  wake();
}
motion.addEventListener("change", resetMotion);
pause.onclick = () => {
  paused = !paused;
  pause.setAttribute(
    "aria-label",
    paused ? "Resume animation" : "Pause animation",
  );
  pause.classList.toggle("paused", paused);
  wake();
};
function point(e) {
  if (!e.isPrimary) return;
  const rect = canvas.getBoundingClientRect();
  if (drag) {
    angle = drag.start + ((e.clientX - drag.x) * Math.PI * 2) / rect.width;
    draw();
  }
  if (motion.matches || paused) return;
  tx = Math.max(
    -1,
    Math.min(1, (2 * (e.clientX - rect.left)) / rect.width - 1),
  );
  ty = Math.max(
    -1,
    Math.min(1, (2 * (e.clientY - rect.top)) / rect.height - 1),
  );
  hover = true;
}
function release() {
  drag = null;
  tx = ty = 0;
  hover = false;
}
canvas.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  canvas.setPointerCapture(e.pointerId);
  drag = { start: angle, x: e.clientX };
};
canvas.onpointermove = point;
canvas.onpointerleave =
  canvas.onlostpointercapture =
  canvas.onpointercancel =
    release;
window.addEventListener("blur", release);
canvas.onkeydown = (e) => {
  if (!["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) return;
  e.preventDefault();
  angle =
    e.key === "Home"
      ? 0
      : angle + ((e.key === "ArrowLeft" ? -1 : 1) * Math.PI) / 12;
  draw();
};
canvas.ondblclick = () => {
  angle = 0;
  draw();
};
resetMotion();
const shuffle = document.querySelector("#shuffle");
if (shuffle)
  shuffle.onclick = () => {
    choice = (choice + 1) % glyphs.length;
    angle = 0;
    draw();
    if (!motion.matches && !paused)
      canvas.animate(
        [
          { opacity: 0.35, scale: 0.92 },
          { opacity: 1, scale: 1 },
        ],
        { duration: 300, easing: "ease-out" },
      );
  };
