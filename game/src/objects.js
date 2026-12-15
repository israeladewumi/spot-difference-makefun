// Characterful paper-cut objects. Almost everything has a face.
// V2 draws them larger (see the size factor in drawObject) with a softer
// ink outline, so faces and lie changes read clearly across the panel.
function face(ctx, x, y, s, mood) {
  ctx.fillStyle = "#2e2a26";
  const eyeY = y - s * 0.05;
  if (mood === 2) {
    ctx.strokeStyle = "#2b1836"; ctx.lineWidth = Math.max(2, s * 0.06); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x - s * 0.28, eyeY); ctx.lineTo(x - s * 0.08, eyeY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s * 0.08, eyeY); ctx.lineTo(x + s * 0.28, eyeY); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(x - s * 0.18, eyeY, s * 0.07, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + s * 0.18, eyeY, s * 0.07, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = "#2b1836"; ctx.lineWidth = Math.max(2, s * 0.06); ctx.lineCap = "round";
  ctx.beginPath();
  if (mood === 1) ctx.arc(x, y + s * 0.28, s * 0.16, Math.PI * 1.15, Math.PI * 1.85);
  else if (mood === 3) { ctx.arc(x, y + s * 0.16, s * 0.1, 0, 7); }
  else ctx.arc(x, y + s * 0.08, s * 0.18, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.fillStyle = "rgba(217,140,179,0.55)";
  ctx.beginPath(); ctx.arc(x - s * 0.34, y + s * 0.14, s * 0.1, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x + s * 0.34, y + s * 0.14, s * 0.1, 0, 7); ctx.fill();
}
function outline(ctx, s) {
  ctx.strokeStyle = "rgba(46,42,38,0.8)";
  ctx.lineWidth = Math.max(2, s * 0.05);
  ctx.lineJoin = "round";
}
function patternDots(ctx, x, y, s, colour) {
  ctx.fillStyle = colour;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.arc(x + i * s * 0.34, y + s * 0.34, s * 0.09, 0, 7); ctx.fill();
  }
}
export function drawObject(ctx, object, panelX, panelY, panelW, panelH) {
  const x = panelX + object.x * panelW;
  const y = panelY + object.y * panelH;
  const s = object.s * panelW * 0.086;
  const c = object.colour;
  ctx.save();
  ctx.translate(x, y);
  if (object.flip) ctx.scale(-1, 1);
  ctx.translate(-x, -y);
  outline(ctx, s);
  const kind = object.kind;
  if (kind === "house") {
    ctx.fillStyle = c; ctx.fillRect(x - s * 0.55, y - s * 0.1, s * 1.1, s * 0.85); ctx.strokeRect(x - s * 0.55, y - s * 0.1, s * 1.1, s * 0.85);
    ctx.fillStyle = "#8a4b16"; ctx.beginPath(); ctx.moveTo(x - s * 0.7, y - s * 0.1); ctx.lineTo(x, y - s * 0.78); ctx.lineTo(x + s * 0.7, y - s * 0.1); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff3c4"; ctx.fillRect(x - s * 0.42, y + s * 0.08, s * 0.26, s * 0.26); ctx.strokeRect(x - s * 0.42, y + s * 0.08, s * 0.26, s * 0.26);
    ctx.fillRect(x + s * 0.18, y + s * 0.08, s * 0.26, s * 0.26); ctx.strokeRect(x + s * 0.18, y + s * 0.08, s * 0.26, s * 0.26);
    ctx.fillStyle = "#5b3413"; ctx.fillRect(x - s * 0.13, y + s * 0.34, s * 0.26, s * 0.41);
    face(ctx, x, y - s * 0.34, s * 0.55, object.face);
  } else if (kind === "tree") {
    ctx.fillStyle = "#7a4a21"; ctx.fillRect(x - s * 0.11, y + s * 0.1, s * 0.22, s * 0.65); ctx.strokeRect(x - s * 0.11, y + s * 0.1, s * 0.22, s * 0.65);
    ctx.fillStyle = c;
    for (const [dx, dy, r] of [[0, -0.42, 0.55], [-0.42, -0.05, 0.42], [0.42, -0.05, 0.42], [0, 0.02, 0.48]]) {
      ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fill(); ctx.stroke();
    }
    if (object.pattern) patternDots(ctx, x, y - s * 0.35, s, "#ffd166");
    face(ctx, x, y - s * 0.18, s * 0.7, object.face);
  } else if (kind === "cat" || kind === "owl") {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.moveTo(x - s * 0.42, y - s * 0.28); ctx.lineTo(x - s * 0.5, y - s * 0.72); ctx.lineTo(x - s * 0.08, y - s * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s * 0.42, y - s * 0.28); ctx.lineTo(x + s * 0.5, y - s * 0.72); ctx.lineTo(x + s * 0.08, y - s * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y, s * 0.52, s * 0.48, 0, 0, 7); ctx.fill(); ctx.stroke();
    if (object.pattern) { ctx.strokeStyle = "#ffffff"; ctx.lineWidth = s * 0.09;
      for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(x + i * s * 0.3, y - s * 0.44); ctx.lineTo(x + i * s * 0.3, y - s * 0.24); ctx.stroke(); } }
    face(ctx, x, y, s * 0.85, object.face);
    ctx.fillStyle = "#ff70a6"; ctx.beginPath(); ctx.moveTo(x - s * 0.07, y + s * 0.1); ctx.lineTo(x + s * 0.07, y + s * 0.1); ctx.lineTo(x, y + s * 0.2); ctx.closePath(); ctx.fill();
  } else if (kind === "cloud") {
    ctx.fillStyle = c;
    for (const [dx, dy, r] of [[-0.42, 0.08, 0.34], [0, -0.14, 0.46], [0.42, 0.08, 0.36], [0, 0.14, 0.42]]) {
      ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = "rgba(43,24,54,0.5)"; ctx.beginPath(); ctx.arc(x, y - s * 0.14, s * 0.46, Math.PI, 0); ctx.stroke();
    face(ctx, x, y, s * 0.7, object.face);
  } else if (kind === "sun" || kind === "moon" || kind === "star") {
    if (kind === "sun") {
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.14; ctx.lineCap = "round";
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4;
        ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * s * 0.58, y + Math.sin(a) * s * 0.58);
        ctx.lineTo(x + Math.cos(a) * s * 0.86, y + Math.sin(a) * s * 0.86); ctx.stroke(); }
      ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(x, y, s * 0.56, 0, 7); ctx.fill(); outline(ctx, s); ctx.stroke();
    } else if (kind === "moon") {
      ctx.fillStyle = "#ffe9a8"; ctx.beginPath(); ctx.arc(x, y, s * 0.58, 0, 7); ctx.fill(); outline(ctx, s); ctx.stroke();
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + s * 0.34, y - s * 0.2, s * 0.48, 0, 7); ctx.fill();
    } else {
      ctx.fillStyle = c; ctx.beginPath();
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const r = i % 2 ? s * 0.34 : s * 0.72;
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    face(ctx, x - (kind === "moon" ? s * 0.18 : 0), y, s * 0.65, object.face);
  } else if (kind === "bird") {
    ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, s * 0.58, s * 0.42, -0.25, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + s * 0.42, y - s * 0.34, s * 0.3, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffb703"; ctx.beginPath(); ctx.moveTo(x + s * 0.66, y - s * 0.34); ctx.lineTo(x + s * 0.98, y - s * 0.22); ctx.lineTo(x + s * 0.64, y - s * 0.14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.beginPath(); ctx.ellipse(x - s * 0.08, y + s * 0.02, s * 0.34, s * 0.2, -0.4, 0, 7); ctx.fill();
    if (object.pattern) patternDots(ctx, x - s * 0.1, y, s * 0.8, "#ffffff");
    face(ctx, x + s * 0.42, y - s * 0.34, s * 0.42, object.face);
  } else if (kind === "lamp") {
    ctx.strokeStyle = "#2b1836"; ctx.lineWidth = s * 0.1;
    ctx.beginPath(); ctx.moveTo(x, y + s * 0.75); ctx.lineTo(x, y - s * 0.25); ctx.stroke();
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y - s * 0.42, s * 0.4, 0, 7); ctx.fill(); outline(ctx, s); ctx.stroke();
    ctx.fillStyle = "rgba(255,209,102,0.22)"; ctx.beginPath(); ctx.arc(x, y - s * 0.42, s * 0.52, 0, 7); ctx.fill();
    face(ctx, x, y - s * 0.42, s * 0.55, object.face);
  } else if (kind === "flower" || kind === "apple") {
    if (kind === "flower") {
      ctx.strokeStyle = "#2e7d4f"; ctx.lineWidth = s * 0.09;
      ctx.beginPath(); ctx.moveTo(x, y + s * 0.75); ctx.lineTo(x, y + s * 0.1); ctx.stroke();
      ctx.fillStyle = c;
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3;
        ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * s * 0.34, y - s * 0.18 + Math.sin(a) * s * 0.34, s * 0.26, s * 0.18, a, 0, 7); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(x, y - s * 0.18, s * 0.3, 0, 7); ctx.fill(); ctx.stroke();
      face(ctx, x, y - s * 0.18, s * 0.45, object.face);
    } else {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x - s * 0.2, y + s * 0.12, s * 0.42, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + s * 0.2, y + s * 0.12, s * 0.42, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#7a4a21"; ctx.lineWidth = s * 0.09;
      ctx.beginPath(); ctx.moveTo(x, y - s * 0.22); ctx.quadraticCurveTo(x + s * 0.1, y - s * 0.55, x + s * 0.3, y - s * 0.62); ctx.stroke();
      ctx.fillStyle = "#2e7d4f"; ctx.beginPath(); ctx.ellipse(x + s * 0.36, y - s * 0.5, s * 0.28, s * 0.14, -0.5, 0, 7); ctx.fill();
      face(ctx, x, y + s * 0.14, s * 0.6, object.face);
    }
  } else if (kind === "umbrella" || kind === "hat") {
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, s * 0.72, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (object.pattern) { ctx.fillStyle = "rgba(255,255,255,0.8)";
      for (const dx of [-0.4, 0, 0.4]) { ctx.beginPath(); ctx.arc(x + dx * s, y - s * 0.3, s * 0.11, 0, 7); ctx.fill(); } }
    ctx.strokeStyle = "#2b1836"; ctx.lineWidth = s * 0.08;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + s * 0.62);
    if (kind === "umbrella") ctx.arc(x + s * 0.14, y + s * 0.62, s * 0.14, Math.PI, 0, true);
    ctx.stroke();
    face(ctx, x, y - s * 0.32, s * 0.55, object.face);
  } else if (kind === "cake") {
    ctx.fillStyle = c; ctx.fillRect(x - s * 0.58, y - s * 0.05, s * 1.16, s * 0.62); ctx.strokeRect(x - s * 0.58, y - s * 0.05, s * 1.16, s * 0.62);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x - s * 0.58, y - s * 0.28, s * 1.16, s * 0.26); ctx.strokeRect(x - s * 0.58, y - s * 0.28, s * 1.16, s * 0.26);
    for (const dx of [-0.36, 0, 0.36]) { ctx.fillStyle = "#e63946"; ctx.beginPath(); ctx.arc(x + dx * s, y - s * 0.42, s * 0.13, 0, 7); ctx.fill(); ctx.stroke(); }
    face(ctx, x, y + s * 0.26, s * 0.6, object.face);
  } else if (kind === "boat" || kind === "fish") {
    if (kind === "boat") {
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(x, y - s * 0.78); ctx.lineTo(x, y + s * 0.05); ctx.lineTo(x + s * 0.55, y + s * 0.05); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - s * 0.08, y - s * 0.6); ctx.lineTo(x - s * 0.08, y + s * 0.05); ctx.lineTo(x - s * 0.5, y + s * 0.05); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8a4b16"; ctx.beginPath(); ctx.moveTo(x - s * 0.68, y + s * 0.18); ctx.lineTo(x + s * 0.68, y + s * 0.18); ctx.lineTo(x + s * 0.42, y + s * 0.62); ctx.lineTo(x - s * 0.42, y + s * 0.62); ctx.closePath(); ctx.fill(); ctx.stroke();
      face(ctx, x, y + s * 0.38, s * 0.5, object.face);
    } else {
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, s * 0.62, s * 0.38, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - s * 0.55, y); ctx.lineTo(x - s * 0.95, y - s * 0.38); ctx.lineTo(x - s * 0.95, y + s * 0.38); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (object.pattern) patternDots(ctx, x - s * 0.15, y - s * 0.18, s * 0.8, "#ffffff");
      face(ctx, x + s * 0.3, y, s * 0.5, object.face);
    }
  } else if (kind === "balloon") {
    ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y - s * 0.28, s * 0.52, s * 0.62, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.beginPath(); ctx.ellipse(x - s * 0.18, y - s * 0.55, s * 0.16, s * 0.26, -0.4, 0, 7); ctx.fill();
    if (object.pattern) { ctx.strokeStyle = "#ffffff"; ctx.lineWidth = s * 0.1;
      ctx.beginPath(); ctx.moveTo(x, y - s * 0.9); ctx.lineTo(x, y + s * 0.32); ctx.stroke(); }
    ctx.strokeStyle = "#2b1836"; ctx.lineWidth = s * 0.05;
    ctx.beginPath(); ctx.moveTo(x, y + s * 0.36); ctx.quadraticCurveTo(x + s * 0.25, y + s * 0.6, x, y + s * 0.85); ctx.stroke();
    face(ctx, x, y - s * 0.28, s * 0.6, object.face);
  } else if (kind === "tent" || kind === "lighthouse" || kind === "tram") {
    if (kind === "tent") {
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y - s * 0.72); ctx.lineTo(x + s * 0.75, y + s * 0.62); ctx.lineTo(x - s * 0.75, y + s * 0.62); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#2b1836"; ctx.beginPath(); ctx.moveTo(x, y - s * 0.1); ctx.lineTo(x + s * 0.3, y + s * 0.62); ctx.lineTo(x - s * 0.3, y + s * 0.62); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.moveTo(x, y - s * 0.72); ctx.lineTo(x + s * 0.42, y - s * 0.55); ctx.lineTo(x, y - s * 0.38); ctx.closePath(); ctx.fill();
      face(ctx, x, y + s * 0.28, s * 0.4, object.face);
    } else if (kind === "lighthouse") {
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(x - s * 0.3, y + s * 0.75); ctx.lineTo(x - s * 0.2, y - s * 0.45); ctx.lineTo(x + s * 0.2, y - s * 0.45); ctx.lineTo(x + s * 0.3, y + s * 0.75); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c; ctx.fillRect(x - s * 0.26, y - s * 0.12, s * 0.52, s * 0.3); ctx.fillRect(x - s * 0.29, y + s * 0.42, s * 0.58, s * 0.3);
      ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(x, y - s * 0.62, s * 0.24, 0, 7); ctx.fill(); ctx.stroke();
      face(ctx, x, y + s * 0.05, s * 0.45, object.face);
    } else {
      ctx.fillStyle = c; ctx.fillRect(x - s * 0.78, y - s * 0.42, s * 1.56, s * 0.85); ctx.strokeRect(x - s * 0.78, y - s * 0.42, s * 1.56, s * 0.85);
      ctx.fillStyle = "#fff3c4";
      for (const dx of [-0.52, -0.18, 0.18, 0.52]) { ctx.fillRect(x + dx * s - s * 0.12, y - s * 0.3, s * 0.24, s * 0.3); ctx.strokeRect(x + dx * s - s * 0.12, y - s * 0.3, s * 0.24, s * 0.3); }
      ctx.fillStyle = "#2b1836";
      for (const dx of [-0.48, 0.48]) { ctx.beginPath(); ctx.arc(x + dx * s, y + s * 0.55, s * 0.17, 0, 7); ctx.fill(); }
      face(ctx, x, y + s * 0.2, s * 0.5, object.face);
    }
  } else if (kind === "book" || kind === "clock") {
    if (kind === "book") {
      ctx.fillStyle = c; ctx.fillRect(x - s * 0.48, y - s * 0.62, s * 0.96, s * 1.24); ctx.strokeRect(x - s * 0.48, y - s * 0.62, s * 0.96, s * 1.24);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(x - s * 0.34, y - s * 0.48, s * 0.68, s * 0.2);
      if (object.pattern) patternDots(ctx, x, y + s * 0.18, s, "#ffd166");
      face(ctx, x, y + s * 0.16, s * 0.6, object.face);
    } else {
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, s * 0.6, 0, 7); ctx.fill(); outline(ctx, s); ctx.stroke();
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.14; ctx.beginPath(); ctx.arc(x, y, s * 0.6, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#2b1836"; ctx.lineWidth = s * 0.08; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - s * 0.42); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * 0.32, y + s * 0.14); ctx.stroke();
      face(ctx, x, y + s * 0.3, s * 0.4, object.face);
    }
  } else {
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, s * 0.55, 0, 7); ctx.fill(); ctx.stroke();
    face(ctx, x, y, s * 0.7, object.face);
  }
  ctx.restore();
}
