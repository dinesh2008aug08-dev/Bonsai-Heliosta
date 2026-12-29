const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const VIRTUAL_WIDTH = 1280;
const VIRTUAL_HEIGHT = 720;

const state = {
  width: 0,
  height: 0,
  lastTime: 0,
  elapsed: 0,
  motes: [],
  petals: [],
  ripples: [],
};

// Initialize floating sunlight motes
for (let i = 0; i < 38; i++) {
  state.motes.push({
    x: Math.random() * VIRTUAL_WIDTH,
    y: Math.random() * VIRTUAL_HEIGHT * 0.85,
    r: 1.5 + Math.random() * 2.8,
    speedX: 8 + Math.random() * 14,
    speedY: -4 + Math.random() * 8,
    alpha: 0.25 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
  });
}

// Initialize drifting blossom petals
for (let i = 0; i < 16; i++) {
  state.petals.push({
    x: Math.random() * VIRTUAL_WIDTH,
    y: Math.random() * VIRTUAL_HEIGHT * 0.8,
    size: 3.5 + Math.random() * 3,
    speedX: 22 + Math.random() * 20,
    speedY: 14 + Math.random() * 16,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 2.4,
    phase: Math.random() * Math.PI * 2,
  });
}

// Initialize pond ripples
for (let i = 0; i < 4; i++) {
  state.ripples.push({
    x: 260 + i * 110 + Math.random() * 40,
    y: 590 + Math.random() * 38,
    phase: i * 1.4,
    maxR: 28 + Math.random() * 18,
  });
}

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

  for (const m of state.motes) {
    m.x += (m.speedX + Math.sin(state.elapsed * 0.9 + m.phase) * 6) * dt;
    m.y += (m.speedY + Math.cos(state.elapsed * 0.7 + m.phase) * 5) * dt;
    if (m.x > VIRTUAL_WIDTH + 10) m.x = -10;
    if (m.y < -10) m.y = VIRTUAL_HEIGHT * 0.85;
    if (m.y > VIRTUAL_HEIGHT * 0.9) m.y = 10;
  }

  for (const p of state.petals) {
    p.x += (p.speedX + Math.sin(state.elapsed * 1.4 + p.phase) * 14) * dt;
    p.y += p.speedY * dt;
    p.rot += p.rotSpeed * dt;
    if (p.x > VIRTUAL_WIDTH + 20 || p.y > VIRTUAL_HEIGHT + 20) {
      p.x = Math.random() * VIRTUAL_WIDTH * 0.8 - 60;
      p.y = -15 - Math.random() * 60;
    }
  }
}

function drawSkyAndSun() {
  const sky = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
  sky.addColorStop(0, "#7ec8e3");
  sky.addColorStop(0.32, "#b8e4e8");
  sky.addColorStop(0.62, "#f8e8c8");
  sky.addColorStop(1, "#f2d2a9");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

  // Soft distant clouds
  const cloudDrift = (state.elapsed * 4) % (VIRTUAL_WIDTH + 300);
  drawCloud(cloudDrift - 150, 110, 1.0);
  drawCloud((cloudDrift + 480) % (VIRTUAL_WIDTH + 300) - 150, 155, 0.75);
  drawCloud((cloudDrift + 900) % (VIRTUAL_WIDTH + 300) - 150, 95, 0.88);

  // Sun glow
  const sunX = 1060;
  const sunY = 128;
  const halo = ctx.createRadialGradient(sunX, sunY, 18, sunX, sunY, 260);
  halo.addColorStop(0, "rgba(255, 250, 214, 0.95)");
  halo.addColorStop(0.25, "rgba(255, 232, 163, 0.55)");
  halo.addColorStop(0.6, "rgba(255, 214, 130, 0.16)");
  halo.addColorStop(1, "rgba(255, 214, 130, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 260, 0, Math.PI * 2);
  ctx.fill();

  // Sun core
  ctx.fillStyle = "#fff8d6";
  ctx.beginPath();
  ctx.arc(sunX, sunY, 44, 0, Math.PI * 2);
  ctx.fill();
}

function drawCloud(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(255, 252, 245, 0.65)";
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.arc(32, -10, 34, 0, Math.PI * 2);
  ctx.arc(68, -2, 26, 0, Math.PI * 2);
  ctx.arc(92, 8, 20, 0, Math.PI * 2);
  ctx.arc(-26, 8, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDistantHills() {
  // Far misty mountains
  ctx.fillStyle = "#95b8b4";
  ctx.beginPath();
  ctx.moveTo(0, 440);
  ctx.quadraticCurveTo(180, 270, 390, 340);
  ctx.quadraticCurveTo(610, 240, 860, 330);
  ctx.quadraticCurveTo(1080, 255, VIRTUAL_WIDTH, 345);
  ctx.lineTo(VIRTUAL_WIDTH, VIRTUAL_HEIGHT);
  ctx.lineTo(0, VIRTUAL_HEIGHT);
  ctx.closePath();
  ctx.fill();

  // Mid soft green hills
  ctx.fillStyle = "#6e9e82";
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(220, 345, 480, 415);
  ctx.quadraticCurveTo(750, 325, 1020, 400);
  ctx.quadraticCurveTo(1160, 360, VIRTUAL_WIDTH, 410);
  ctx.lineTo(VIRTUAL_WIDTH, VIRTUAL_HEIGHT);
  ctx.lineTo(0, VIRTUAL_HEIGHT);
  ctx.closePath();
  ctx.fill();
}

function drawStoneWall(x, y, w, h, baseColor, capColor) {
  // Wall body
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();

  // Stone block seams
  ctx.strokeStyle = "rgba(58, 52, 46, 0.22)";
  ctx.lineWidth = 2;
  const rows = Math.max(2, Math.floor(h / 26));
  const rowH = h / rows;
  for (let r = 0; r < rows; r++) {
    const ry = y + r * rowH;
    if (r > 0) {
      ctx.beginPath();
      ctx.moveTo(x + 4, ry);
      ctx.lineTo(x + w - 4, ry);
      ctx.stroke();
    }
    const offset = r % 2 === 0 ? 0 : 28;
    for (let sx = x + 48 + offset; sx < x + w - 20; sx += 64) {
      ctx.beginPath();
      ctx.moveTo(sx, ry);
      ctx.lineTo(sx, ry + rowH);
      ctx.stroke();
    }
  }

  // Mossy turf cap
  ctx.fillStyle = capColor;
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 14, w + 20, 24, 12);
  ctx.fill();

  // Highlight rim
  ctx.fillStyle = "rgba(255, 255, 220, 0.28)";
  ctx.beginPath();
  ctx.roundRect(x - 6, y - 12, w + 12, 8, 4);
  ctx.fill();
}

function drawWoodenPlatform(x, y, w, h) {
  // Support posts
  ctx.fillStyle = "#5c3b24";
  const postCount = Math.max(2, Math.floor(w / 110) + 1);
  for (let i = 0; i < postCount; i++) {
    const px = x + 16 + (i * (w - 32)) / (postCount - 1) - 6;
    ctx.fillRect(px, y + h, 12, 38);
    // Subtle post highlight
    ctx.fillStyle = "rgba(255, 210, 160, 0.2)";
    ctx.fillRect(px + 2, y + h, 3, 38);
    ctx.fillStyle = "#5c3b24";
  }

  // Shadow under deck
  ctx.fillStyle = "rgba(32, 42, 34, 0.25)";
  ctx.beginPath();
  ctx.roundRect(x + 6, y + 8, w, h + 4, 6);
  ctx.fill();

  // Deck base
  const woodGrad = ctx.createLinearGradient(0, y, 0, y + h);
  woodGrad.addColorStop(0, "#c88a55");
  woodGrad.addColorStop(0.55, "#a66838");
  woodGrad.addColorStop(1, "#7d4b27");
  ctx.fillStyle = woodGrad;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.fill();

  // Plank dividers
  ctx.strokeStyle = "rgba(74, 42, 18, 0.4)";
  ctx.lineWidth = 1.5;
  for (let px = x + 28; px < x + w - 10; px += 28) {
    ctx.beginPath();
    ctx.moveTo(px, y + 2);
    ctx.lineTo(px, y + h - 2);
    ctx.stroke();
  }

  // Top sunlit edge
  ctx.fillStyle = "rgba(255, 232, 196, 0.45)";
  ctx.fillRect(x + 4, y + 2, w - 8, 3);
}

function drawToriiGate(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Pillars
  ctx.fillStyle = "#c9382b";
  ctx.fillRect(-38, -108, 12, 112);
  ctx.fillRect(26, -108, 12, 112);

  // Pillar stone bases
  ctx.fillStyle = "#4d5250";
  ctx.fillRect(-41, -14, 18, 16);
  ctx.fillRect(23, -14, 18, 16);

  // Lower crossbeam (nuki)
  ctx.fillStyle = "#d94534";
  ctx.fillRect(-52, -88, 104, 10);

  // Center strut (gakuzuka)
  ctx.fillStyle = "#2b2624";
  ctx.fillRect(-5, -106, 10, 20);

  // Upper beam (kasagi) with slight upward curve
  ctx.fillStyle = "#c9382b";
  ctx.beginPath();
  ctx.moveTo(-64, -110);
  ctx.quadraticCurveTo(0, -100, 64, -110);
  ctx.lineTo(66, -100);
  ctx.quadraticCurveTo(0, -92, -66, -100);
  ctx.closePath();
  ctx.fill();

  // Dark roof cap
  ctx.fillStyle = "#2a2726";
  ctx.beginPath();
  ctx.moveTo(-68, -114);
  ctx.quadraticCurveTo(0, -103, 68, -114);
  ctx.lineTo(66, -107);
  ctx.quadraticCurveTo(0, -98, -66, -107);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawStoneLantern(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Base
  ctx.fillStyle = "#8a8f89";
  ctx.beginPath();
  ctx.roundRect(-18, -10, 36, 12, 4);
  ctx.fill();

  // Pedestal
  ctx.fillStyle = "#9ea39c";
  ctx.fillRect(-7, -38, 14, 30);

  // Firebox platform
  ctx.fillStyle = "#7c817a";
  ctx.beginPath();
  ctx.roundRect(-15, -45, 30, 8, 3);
  ctx.fill();

  // Firebox (warm glowing window)
  ctx.fillStyle = "#5c615b";
  ctx.fillRect(-11, -66, 22, 21);

  const glow = 0.72 + Math.sin(state.elapsed * 3.2 + x * 0.1) * 0.18;
  ctx.fillStyle = `rgba(255, 220, 110, ${glow})`;
  ctx.beginPath();
  ctx.roundRect(-6, -61, 12, 12, 2);
  ctx.fill();

  // Soft lantern light halo
  const halo = ctx.createRadialGradient(0, -55, 4, 0, -55, 38);
  halo.addColorStop(0, `rgba(255, 226, 130, ${glow * 0.55})`);
  halo.addColorStop(1, "rgba(255, 226, 130, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -55, 38, 0, Math.PI * 2);
  ctx.fill();

  // Curved stone roof
  ctx.fillStyle = "#7f857d";
  ctx.beginPath();
  ctx.moveTo(-26, -66);
  ctx.quadraticCurveTo(0, -82, 26, -66);
  ctx.lineTo(18, -64);
  ctx.quadraticCurveTo(0, -70, -18, -64);
  ctx.closePath();
  ctx.fill();

  // Finial
  ctx.fillStyle = "#9aa097";
  ctx.beginPath();
  ctx.arc(0, -78, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBonsaiTree(x, y, scale, foliagePalette, trunkFlip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * trunkFlip, scale);

  // Subtle ground shadow
  ctx.fillStyle = "rgba(34, 52, 36, 0.2)";
  ctx.beginPath();
  ctx.ellipse(0, 4, 56, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gnarled bonsai trunk
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.strokeStyle = "#5c3f2e";
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-18, -32, 28, -56, 8, -96);
  ctx.bezierCurveTo(-6, -124, 16, -148, 2, -168);
  ctx.stroke();

  // Bark highlight
  ctx.strokeStyle = "#855e44";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-4, -8);
  ctx.bezierCurveTo(-18, -36, 22, -56, 4, -92);
  ctx.stroke();

  // Side branches
  ctx.strokeStyle = "#5c3f2e";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(10, -78);
  ctx.quadraticCurveTo(-30, -86, -56, -98);
  ctx.stroke();

  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(12, -112);
  ctx.quadraticCurveTo(46, -118, 68, -126);
  ctx.stroke();

  // Gentle breeze sway for foliage pads
  const sway = Math.sin(state.elapsed * 1.1 + x * 0.02) * 2.5;

  drawFoliagePad(-60 + sway * 0.7, -104, 46, 20, foliagePalette);
  drawFoliagePad(70 + sway * 0.9, -132, 42, 18, foliagePalette);
  drawFoliagePad(-18 + sway * 1.0, -148, 44, 19, foliagePalette);
  drawFoliagePad(8 + sway * 1.2, -176, 54, 24, foliagePalette);

  ctx.restore();
}

function drawFoliagePad(cx, cy, rx, ry, palette) {
  // Deep shadow underside
  ctx.fillStyle = palette.dark;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 5, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mid lush layer
  ctx.fillStyle = palette.mid;
  ctx.beginPath();
  ctx.ellipse(cx - rx * 0.35, cy, rx * 0.55, ry * 0.85, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + rx * 0.35, cy + 1, rx * 0.52, ry * 0.82, 0, 0, Math.PI * 2);
  ctx.ellipse(cx, cy - 4, rx * 0.68, ry * 0.95, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sunlit crown highlights
  ctx.fillStyle = palette.light;
  ctx.beginPath();
  ctx.ellipse(cx + rx * 0.14, cy - 10, rx * 0.45, ry * 0.55, -0.1, 0, Math.PI * 2);
  ctx.ellipse(cx - rx * 0.25, cy - 7, rx * 0.28, ry * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPond() {
  // Pond basin
  const pondGrad = ctx.createLinearGradient(0, 565, 0, 668);
  pondGrad.addColorStop(0, "#3ca3a8");
  pondGrad.addColorStop(0.55, "#2b7e8c");
  pondGrad.addColorStop(1, "#1e5966");
  ctx.fillStyle = pondGrad;
  ctx.beginPath();
  ctx.ellipse(410, 616, 255, 48, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stone rim along back edge
  ctx.strokeStyle = "#8a9188";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(410, 614, 258, 50, 0, Math.PI * 1.04, Math.PI * 1.96);
  ctx.stroke();

  // Subtle sunlit water sheen
  ctx.fillStyle = "rgba(255, 250, 210, 0.2)";
  ctx.beginPath();
  ctx.ellipse(480, 600, 120, 14, -0.04, 0, Math.PI * 2);
  ctx.fill();

  // Animated ripples
  for (const r of state.ripples) {
    const t = ((state.elapsed * 0.45 + r.phase) % 1);
    const radius = 6 + t * r.maxR;
    ctx.strokeStyle = `rgba(225, 250, 255, ${(1 - t) * 0.45})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(r.x, r.y, radius, radius * 0.3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Lily pads
  drawLilyPad(270, 618, 18);
  drawLilyPad(306, 628, 13);
  drawLilyPad(535, 610, 17);
  drawLilyPad(568, 624, 12);

  // Small koi silhouettes gliding
  const koiX = 410 + Math.sin(state.elapsed * 0.55) * 90;
  const koiY = 618 + Math.cos(state.elapsed * 1.1) * 8;
  const dir = Math.cos(state.elapsed * 0.55) >= 0 ? 1 : -1;
  ctx.save();
  ctx.translate(koiX, koiY);
  ctx.scale(dir, 1);
  ctx.fillStyle = "#f26b3a";
  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffdfbf";
  ctx.beginPath();
  ctx.arc(4, -1, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLilyPad(x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, 0.42);
  ctx.fillStyle = "#4c9a55";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r, 0.35, Math.PI * 2 - 0.15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSteppingStones(stones) {
  for (const s of stones) {
    ctx.fillStyle = "rgba(42, 46, 40, 0.25)";
    ctx.beginPath();
    ctx.ellipse(s.x + 2, s.y + 4, s.rx, s.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#9fa59c";
    ctx.beginPath();
    ctx.ellipse(s.x, s.y, s.rx, s.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#c2c7be";
    ctx.beginPath();
    ctx.ellipse(s.x - s.rx * 0.18, s.y - s.ry * 0.22, s.rx * 0.58, s.ry * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSunRays() {
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const rays = [
    { x1: 1060, w1: 90, x2: 120, w2: 260, a: 0.09 },
    { x1: 1060, w1: 60, x2: 420, w2: 190, a: 0.075 },
    { x1: 1060, w1: 75, x2: 720, w2: 170, a: 0.065 },
  ];
  for (const ray of rays) {
    const grad = ctx.createLinearGradient(ray.x1, 0, ray.x2, VIRTUAL_HEIGHT);
    grad.addColorStop(0, `rgba(255, 244, 196, ${ray.a})`);
    grad.addColorStop(1, "rgba(255, 244, 196, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(ray.x1 - ray.w1 / 2, 0);
    ctx.lineTo(ray.x1 + ray.w1 / 2, 0);
    ctx.lineTo(ray.x2 + ray.w2 / 2, VIRTUAL_HEIGHT);
    ctx.lineTo(ray.x2 - ray.w2 / 2, VIRTUAL_HEIGHT);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawAtmosphereParticles() {
  // Golden pollen/sun motes
  for (const m of state.motes) {
    const pulse = 0.65 + Math.sin(state.elapsed * 2 + m.phase) * 0.35;
    ctx.fillStyle = `rgba(255, 245, 190, ${m.alpha * pulse})`;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Drifting pink petals
  for (const p of state.petals) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = "rgba(255, 188, 206, 0.85)";
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function renderScene() {
  drawSkyAndSun();
  drawDistantHills();

  // Palettes
  const lushGreen = { dark: "#22543d", mid: "#3b8a57", light: "#77c46a" };
  const sageGreen = { dark: "#2c5f4b", mid: "#4c9668", light: "#92d481" };
  const blossomPink = { dark: "#b84e70", mid: "#e889a6", light: "#ffd1df" };

  // Upper Japanese-inspired terrace (back right)
  drawStoneWall(680, 390, 520, 120, "#9c9484", "#66a85c");
  drawToriiGate(970, 382, 0.92);
  drawBonsaiTree(820, 384, 0.95, lushGreen, 1);
  drawBonsaiTree(1110, 384, 0.82, blossomPink, -1);
  drawStoneLantern(898, 384, 0.72);

  // Mid terrace (left side)
  drawStoneWall(60, 440, 480, 125, "#8f887a", "#5f9e55");
  drawBonsaiTree(195, 434, 1.05, sageGreen, -1);
  drawBonsaiTree(425, 434, 0.78, blossomPink, 1);
  drawStoneLantern(330, 434, 0.78);

  // Main garden ground plane
  const groundGrad = ctx.createLinearGradient(0, 540, 0, VIRTUAL_HEIGHT);
  groundGrad.addColorStop(0, "#68a856");
  groundGrad.addColorStop(0.5, "#4c8a47");
  groundGrad.addColorStop(1, "#356336");
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 540, VIRTUAL_WIDTH, VIRTUAL_HEIGHT - 540);

  // Koi pond in the foreground left-center
  drawPond();

  // Connecting wooden platforms & walkways
  drawWoodenPlatform(515, 486, 200, 18);
  drawWoodenPlatform(670, 535, 310, 20);
  drawWoodenPlatform(88, 560, 175, 16);

  // Stepping stones leading toward the right terrace
  drawSteppingStones([
    { x: 690, y: 635, rx: 24, ry: 9 },
    { x: 755, y: 626, rx: 22, ry: 8 },
    { x: 822, y: 620, rx: 26, ry: 10 },
    { x: 892, y: 614, rx: 21, ry: 8 },
    { x: 960, y: 604, rx: 25, ry: 9 },
  ]);

  // Foreground framing bonsai tree (right side) & lantern
  drawBonsaiTree(1095, 608, 1.18, lushGreen, -1);
  drawStoneLantern(632, 578, 0.92);

  // Warm sunlight rays & drifting particles
  drawSunRays();
  drawAtmosphereParticles();
}

function render() {
  const { width, height } = state;
  ctx.clearRect(0, 0, width, height);

  const scale = Math.min(width / VIRTUAL_WIDTH, height / VIRTUAL_HEIGHT);
  const offsetX = (width - VIRTUAL_WIDTH * scale) / 2;
  const offsetY = (height - VIRTUAL_HEIGHT * scale) / 2;

  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);
  renderScene();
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

// Main Menu & UI Controls
const mainMenu = document.getElementById("mainMenu");
const instructionsPanel = document.getElementById("instructionsPanel");
const levelsPanel = document.getElementById("levelsPanel");
const btnStart = document.getElementById("btnStart");
const btnLevels = document.getElementById("btnLevels");
const btnInstructions = document.getElementById("btnInstructions");
const btnSound = document.getElementById("btnSound");
const soundIcon = document.getElementById("soundIcon");
const soundLabel = document.getElementById("soundLabel");
const btnCloseInstructions = document.getElementById("btnCloseInstructions");
const btnCloseLevels = document.getElementById("btnCloseLevels");
const btnBackToMenu = document.getElementById("btnBackToMenu");
const levelGrid = document.getElementById("levelGrid");

const uiState = {
  screen: "menu",
  soundEnabled: true,
  currentLevel: 1,
};

let audioCtx = null;

function playChime(freq = 523.25) {
  if (!uiState.soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.28);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
  } catch {
    // Audio playback unavailable
  }
}

function showScreen(screen) {
  uiState.screen = screen;
  mainMenu.classList.toggle("hidden", screen !== "menu");
  instructionsPanel.classList.toggle("hidden", screen !== "instructions");
  levelsPanel.classList.toggle("hidden", screen !== "levels");
  btnBackToMenu.classList.toggle("hidden", screen !== "playing");
}

function startLevel(levelNumber) {
  uiState.currentLevel = levelNumber;
  playChime(659.25);
  showScreen("playing");
}

btnStart.addEventListener("click", () => startLevel(uiState.currentLevel));
btnLevels.addEventListener("click", () => {
  playChime(587.33);
  showScreen("levels");
});
btnInstructions.addEventListener("click", () => {
  playChime(493.88);
  showScreen("instructions");
});
btnCloseInstructions.addEventListener("click", () => {
  playChime(440);
  showScreen("menu");
});
btnCloseLevels.addEventListener("click", () => {
  playChime(440);
  showScreen("menu");
});
btnBackToMenu.addEventListener("click", () => {
  playChime(392);
  showScreen("menu");
});

btnSound.addEventListener("click", () => {
  uiState.soundEnabled = !uiState.soundEnabled;
  btnSound.setAttribute("aria-pressed", String(uiState.soundEnabled));
  btnSound.classList.toggle("muted", !uiState.soundEnabled);
  soundIcon.textContent = uiState.soundEnabled ? "🔊" : "🔇";
  soundLabel.textContent = uiState.soundEnabled ? "Sound: On" : "Sound: Off";
  if (uiState.soundEnabled) {
    playChime(523.25);
  }
});

levelGrid.addEventListener("click", (event) => {
  const tile = event.target.closest(".level-tile");
  if (!tile) return;
  const level = Number(tile.dataset.level) || 1;
  startLevel(level);
});
