import * as THREE from "three";

function makeCanvas(size = 256) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return [c, c.getContext("2d")];
}

function toTex(canvas, rx = 1, ry = 1) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Weathered concrete with speckle + vertical weather streaks
export function grungeTexture({ base = "#6a757d", fleck = "#4d575e", streak = "#454e55", size = 256, rx = 2, ry = 2 } = {}) {
  const [c, g] = makeCanvas(size);
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = Math.random() > 0.5 ? fleck : streak;
    g.globalAlpha = 0.05 + Math.random() * 0.1;
    g.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }
  for (let i = 0; i < 16; i++) {
    const x = Math.random() * size;
    g.globalAlpha = 0.05 + Math.random() * 0.08;
    g.fillStyle = streak;
    g.fillRect(x, 0, 1 + Math.random() * 2, size);
  }
  g.globalAlpha = 1;
  return toTex(c, rx, ry);
}

// Riveted steel cladding panels
export function metalPanelTexture({ base = "#3b4852", seam = "#222b32", rivet = "#5b6b76", size = 256, cols = 4, rows = 4, rx = 3, ry = 2 } = {}) {
  const [c, g] = makeCanvas(size);
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 500; i++) {
    g.fillStyle = rivet;
    g.globalAlpha = 0.04 + Math.random() * 0.05;
    g.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }
  g.globalAlpha = 0.9;
  g.strokeStyle = seam;
  g.lineWidth = 2;
  for (let i = 0; i <= cols; i++) {
    const x = (i * size) / cols;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, size); g.stroke();
  }
  for (let i = 0; i <= rows; i++) {
    const y = (i * size) / rows;
    g.beginPath(); g.moveTo(0, y); g.lineTo(size, y); g.stroke();
  }
  g.fillStyle = rivet;
  for (let r = 0; r < rows; r++)
    for (let col = 0; col < cols; col++) {
      const cx = (col * size) / cols;
      const cy = (r * size) / rows;
      [[8, 8], [size / cols - 8, 8], [8, size / rows - 8], [size / cols - 8, size / rows - 8]].forEach(([dx, dy]) => {
        g.beginPath();
        g.arc(cx + dx, cy + dy, 2, 0, Math.PI * 2);
        g.fill();
      });
    }
  return toTex(c, rx, ry);
}

// Vertical corrugated siding
export function corrugatedTexture({ base = "#404e58", rib = "#2c373f", hi = "#4f5f6b", size = 128, step = 16, rx = 6, ry = 1 } = {}) {
  const [c, g] = makeCanvas(size);
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  for (let x = 0; x < size; x += step) {
    g.fillStyle = hi;
    g.fillRect(x, 0, 3, size);
    g.fillStyle = rib;
    g.fillRect(x + step / 2, 0, 4, size);
  }
  return toTex(c, rx, ry);
}

// Diagonal yellow/black hazard stripes
export function hazardStripesTexture({ a = "#c9a23c", b = "#14181c", size = 128, stripe = 16, rx = 2, ry = 1 } = {}) {
  const [c, g] = makeCanvas(size);
  g.fillStyle = b;
  g.fillRect(0, 0, size, size);
  g.fillStyle = a;
  g.save();
  g.translate(size / 2, size / 2);
  g.rotate(-Math.PI / 4);
  for (let x = -size; x < size; x += stripe * 2) {
    g.fillRect(x, -size, stripe, size * 2);
  }
  g.restore();
  return toTex(c, rx, ry);
}

// Painted red/white aviation bands (chimney)
export function bandTexture({ colors = ["#a63c2c", "#cfc9bd"], bands = 4, rx = 3, ry = 1 } = {}) {
  const size = 128;
  const [c, g] = makeCanvas(size);
  const h = size / bands;
  for (let i = 0; i < bands; i++) {
    g.fillStyle = colors[i % colors.length];
    g.fillRect(0, i * h, size, h + 1);
  }
  for (let i = 0; i < 500; i++) {
    g.fillStyle = "#000000";
    g.globalAlpha = 0.03 + Math.random() * 0.05;
    g.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }
  g.globalAlpha = 1;
  return toTex(c, rx, ry);
}
