const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const state = {
  width: 0,
  height: 0,
  lastTime: 0,
  elapsed: 0,
};

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  state.width = rect.width;
  state.height = rect.height;

  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function update(dt) {
  state.elapsed += dt;
}

function render() {
  const { width, height } = state;

  // Background sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#fdf6e3");
  sky.addColorStop(0.65, "#f0e5d1");
  sky.addColorStop(1, "#dfd3bd");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Subtle ground plane
  const groundY = height * 0.78;
  ctx.fillStyle = "#c9bfa8";
  ctx.fillRect(0, groundY, width, height - groundY);

  // Subtle title placeholder
  ctx.save();
  ctx.fillStyle = "#2d3a32";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `600 ${Math.max(24, Math.round(width * 0.04))}px Georgia, serif`;
  ctx.fillText("Bonsai Heliostat", width / 2, height * 0.42);

  ctx.fillStyle = "rgba(45, 58, 50, 0.7)";
  ctx.font = `${Math.max(12, Math.round(width * 0.015))}px system-ui, sans-serif`;
  ctx.fillText("Canvas ready for rendering", width / 2, height * 0.5);
  ctx.restore();
}

function loop(timestamp) {
  if (!state.lastTime) {
    state.lastTime = timestamp;
  }
  const dt = Math.min((timestamp - state.lastTime) / 1000, 0.1);
  state.lastTime = timestamp;

  update(dt);
  render();

  requestAnimationFrame(loop);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(loop);
