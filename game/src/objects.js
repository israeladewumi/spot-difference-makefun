// Paper-cut residents for the twin panels.
//
// Every resident is drawn from a handful of primitives (disc, oval, box,
// polygon, segment) plus a shared face, so each kind below reads as a short
// recipe: body first, decoration next, face last. Coordinates are expressed
// in units of the resident's own size, which keeps the drawings identical
// at any panel size and makes a colour, size or mirror lie easy to spot.

const DARK = "#2b1836";
const FACE_INK = "#2e2a26";
const CHEEK = "rgba(217,140,179,0.55)";
const GOLD = "#ffd166";
const CREAM = "#fff3c4";
const BARK = "#7a4a21";
const ROOF = "#8a4b16";
const LEAF = "#2e7d4f";
const WHITE = "#ffffff";

// Soft ink edge used around most bodies.
function inkEdge(g, size) {
  g.strokeStyle = "rgba(46,42,38,0.8)";
  g.lineWidth = Math.max(2, size * 0.05);
  g.lineJoin = "round";
}

// Filled circle; pass edge=true to also stroke it with the current ink.
function disc(g, cx, cy, radius, paint, edge) {
  if (paint) g.fillStyle = paint;
  g.beginPath();
  g.arc(cx, cy, radius, 0, 7);
  g.fill();
  if (edge) g.stroke();
}

function oval(g, cx, cy, rx, ry, tilt, paint, edge) {
  if (paint) g.fillStyle = paint;
  g.beginPath();
  g.ellipse(cx, cy, rx, ry, tilt, 0, 7);
  g.fill();
  if (edge) g.stroke();
}

function box(g, left, top, width, height, paint, edge) {
  if (paint) g.fillStyle = paint;
  g.fillRect(left, top, width, height);
  if (edge) g.strokeRect(left, top, width, height);
}

// Closed polygon through a list of [x, y] points.
function poly(g, points, paint, edge) {
  if (paint) g.fillStyle = paint;
  g.beginPath();
  points.forEach(([px, py], index) => {
    if (index === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  });
  g.closePath();
  g.fill();
  if (edge) g.stroke();
}

// One straight stroke with its own colour and weight.
function segment(g, x1, y1, x2, y2, paint, weight) {
  if (paint) g.strokeStyle = paint;
  if (weight) g.lineWidth = weight;
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

// The shared face. Mood 0 smiles, 1 frowns, 2 sleeps, 3 gasps.
function drawFace(g, cx, cy, size, mood) {
  const eyeLine = cy - size * 0.05;
  if (mood === 2) {
    g.lineCap = "round";
    for (const side of [-1, 1]) {
      const inner = cx + side * size * 0.08;
      const outer = cx + side * size * 0.28;
      segment(
        g,
        Math.min(inner, outer), eyeLine,
        Math.max(inner, outer), eyeLine,
        DARK, Math.max(2, size * 0.06),
      );
    }
  } else {
    for (const side of [-1, 1]) {
      disc(g, cx + side * size * 0.18, eyeLine, size * 0.07, FACE_INK);
    }
  }
  g.strokeStyle = DARK;
  g.lineWidth = Math.max(2, size * 0.06);
  g.lineCap = "round";
  g.beginPath();
  if (mood === 1) {
    g.arc(cx, cy + size * 0.28, size * 0.16, Math.PI * 1.15, Math.PI * 1.85);
  } else if (mood === 3) {
    g.arc(cx, cy + size * 0.16, size * 0.1, 0, 7);
  } else {
    g.arc(cx, cy + size * 0.08, size * 0.18, Math.PI * 0.15, Math.PI * 0.85);
  }
  g.stroke();
  for (const side of [-1, 1]) {
    disc(g, cx + side * size * 0.34, cy + size * 0.14, size * 0.1, CHEEK);
  }
}

// Three pattern dots in a row, centred on cx.
function dotRow(g, cx, cy, size, paint) {
  for (const step of [-1, 0, 1]) {
    disc(g, cx + step * size * 0.34, cy + size * 0.34, size * 0.09, paint);
  }
}

// Each painter receives the same kit: graphics context, centre, size,
// the resident's own colour, and the resident record itself.
const painters = {
  house({ g, x, y, s, tint, item }) {
    box(g, x - s * 0.55, y - s * 0.1, s * 1.1, s * 0.85, tint, true);
    poly(g, [
      [x - s * 0.7, y - s * 0.1],
      [x, y - s * 0.78],
      [x + s * 0.7, y - s * 0.1],
    ], ROOF, true);
    for (const windowLeft of [-0.42, 0.18]) {
      box(g, x + windowLeft * s, y + s * 0.08, s * 0.26, s * 0.26, CREAM, true);
    }
    box(g, x - s * 0.13, y + s * 0.34, s * 0.26, s * 0.41, "#5b3413");
    drawFace(g, x, y - s * 0.34, s * 0.55, item.face);
  },

  tree({ g, x, y, s, tint, item }) {
    box(g, x - s * 0.11, y + s * 0.1, s * 0.22, s * 0.65, BARK, true);
    const canopy = [
      [0, -0.42, 0.55],
      [-0.42, -0.05, 0.42],
      [0.42, -0.05, 0.42],
      [0, 0.02, 0.48],
    ];
    for (const [dx, dy, r] of canopy) {
      disc(g, x + dx * s, y + dy * s, r * s, tint, true);
    }
    if (item.pattern) dotRow(g, x, y - s * 0.35, s, GOLD);
    drawFace(g, x, y - s * 0.18, s * 0.7, item.face);
  },

  cat(kit) {
    paintEared(kit);
  },

  owl(kit) {
    paintEared(kit);
  },

  cloud({ g, x, y, s, tint, item }) {
    const puffs = [
      [-0.42, 0.08, 0.34],
      [0, -0.14, 0.46],
      [0.42, 0.08, 0.36],
      [0, 0.14, 0.42],
    ];
    for (const [dx, dy, r] of puffs) {
      disc(g, x + dx * s, y + dy * s, r * s, tint);
    }
    g.strokeStyle = "rgba(43,24,54,0.5)";
    g.beginPath();
    g.arc(x, y - s * 0.14, s * 0.46, Math.PI, 0);
    g.stroke();
    drawFace(g, x, y, s * 0.7, item.face);
  },
};

// Cats and owls share one round body, two ear triangles and a pink nose;
// only the scene palette tells them apart.
function paintEared({ g, x, y, s, tint, item }) {
  for (const side of [-1, 1]) {
    poly(g, [
      [x + side * s * 0.42, y - s * 0.28],
      [x + side * s * 0.5, y - s * 0.72],
      [x + side * s * 0.08, y - s * 0.5],
    ], tint, true);
  }
  oval(g, x, y, s * 0.52, s * 0.48, 0, tint, true);
  if (item.pattern) {
    g.lineCap = "butt";
    for (const step of [-1, 0, 1]) {
      segment(
        g,
        x + step * s * 0.3, y - s * 0.44,
        x + step * s * 0.3, y - s * 0.24,
        WHITE, s * 0.09,
      );
    }
  }
  drawFace(g, x, y, s * 0.85, item.face);
  poly(g, [
    [x - s * 0.07, y + s * 0.1],
    [x + s * 0.07, y + s * 0.1],
    [x, y + s * 0.2],
  ], "#ff70a6");
}

Object.assign(painters, {
  sun({ g, x, y, s, tint, item }) {
    g.lineCap = "round";
    for (let ray = 0; ray < 8; ray++) {
      const angle = ray * Math.PI / 4;
      segment(
        g,
        x + Math.cos(angle) * s * 0.58, y + Math.sin(angle) * s * 0.58,
        x + Math.cos(angle) * s * 0.86, y + Math.sin(angle) * s * 0.86,
        tint, s * 0.14,
      );
    }
    disc(g, x, y, s * 0.56, GOLD);
    inkEdge(g, s);
    g.stroke();
    drawFace(g, x, y, s * 0.65, item.face);
  },

  moon({ g, x, y, s, tint, item }) {
    disc(g, x, y, s * 0.58, "#ffe9a8");
    inkEdge(g, s);
    g.stroke();
    // The offset disc in the resident colour bites out the crescent.
    disc(g, x + s * 0.34, y - s * 0.2, s * 0.48, tint);
    drawFace(g, x - s * 0.18, y, s * 0.65, item.face);
  },

  star({ g, x, y, s, tint, item }) {
    const points = [];
    for (let spike = 0; spike < 10; spike++) {
      const angle = -Math.PI / 2 + spike * Math.PI / 5;
      const radius = spike % 2 ? s * 0.34 : s * 0.72;
      points.push([x + Math.cos(angle) * radius, y + Math.sin(angle) * radius]);
    }
    poly(g, points, tint, true);
    drawFace(g, x, y, s * 0.65, item.face);
  },

  bird({ g, x, y, s, tint, item }) {
    oval(g, x, y, s * 0.58, s * 0.42, -0.25, tint, true);
    disc(g, x + s * 0.42, y - s * 0.34, s * 0.3, tint, true);
    poly(g, [
      [x + s * 0.66, y - s * 0.34],
      [x + s * 0.98, y - s * 0.22],
      [x + s * 0.64, y - s * 0.14],
    ], "#ffb703", true);
    oval(g, x - s * 0.08, y + s * 0.02, s * 0.34, s * 0.2, -0.4,
      "rgba(255,255,255,0.55)");
    if (item.pattern) dotRow(g, x - s * 0.1, y, s * 0.8, WHITE);
    drawFace(g, x + s * 0.42, y - s * 0.34, s * 0.42, item.face);
  },

  lamp({ g, x, y, s, tint, item }) {
    segment(g, x, y + s * 0.75, x, y - s * 0.25, DARK, s * 0.1);
    disc(g, x, y - s * 0.42, s * 0.4, tint);
    inkEdge(g, s);
    g.stroke();
    disc(g, x, y - s * 0.42, s * 0.52, "rgba(255,209,102,0.22)");
    drawFace(g, x, y - s * 0.42, s * 0.55, item.face);
  },
});

Object.assign(painters, {
  flower({ g, x, y, s, tint, item }) {
    segment(g, x, y + s * 0.75, x, y + s * 0.1, LEAF, s * 0.09);
    for (let petal = 0; petal < 6; petal++) {
      const angle = petal * Math.PI / 3;
      oval(
        g,
        x + Math.cos(angle) * s * 0.34,
        y - s * 0.18 + Math.sin(angle) * s * 0.34,
        s * 0.26, s * 0.18, angle, tint, true,
      );
    }
    disc(g, x, y - s * 0.18, s * 0.3, GOLD, true);
    drawFace(g, x, y - s * 0.18, s * 0.45, item.face);
  },

  apple({ g, x, y, s, tint, item }) {
    for (const side of [-1, 1]) {
      disc(g, x + side * s * 0.2, y + s * 0.12, s * 0.42, tint, true);
    }
    g.strokeStyle = BARK;
    g.lineWidth = s * 0.09;
    g.beginPath();
    g.moveTo(x, y - s * 0.22);
    g.quadraticCurveTo(x + s * 0.1, y - s * 0.55, x + s * 0.3, y - s * 0.62);
    g.stroke();
    oval(g, x + s * 0.36, y - s * 0.5, s * 0.28, s * 0.14, -0.5, LEAF);
    drawFace(g, x, y + s * 0.14, s * 0.6, item.face);
  },

  umbrella(kit) {
    paintCanopy(kit, true);
  },

  hat(kit) {
    paintCanopy(kit, false);
  },

  cake({ g, x, y, s, tint, item }) {
    box(g, x - s * 0.58, y - s * 0.05, s * 1.16, s * 0.62, tint, true);
    box(g, x - s * 0.58, y - s * 0.28, s * 1.16, s * 0.26, WHITE, true);
    for (const dx of [-0.36, 0, 0.36]) {
      disc(g, x + dx * s, y - s * 0.42, s * 0.13, "#e63946", true);
    }
    drawFace(g, x, y + s * 0.26, s * 0.6, item.face);
  },
});

// Umbrella and hat are one canopy; the umbrella adds the hooked handle.
function paintCanopy({ g, x, y, s, tint, item }, hooked) {
  g.fillStyle = tint;
  g.beginPath();
  g.arc(x, y, s * 0.72, Math.PI, 0);
  g.closePath();
  g.fill();
  g.stroke();
  if (item.pattern) {
    for (const dx of [-0.4, 0, 0.4]) {
      disc(g, x + dx * s, y - s * 0.3, s * 0.11, "rgba(255,255,255,0.8)");
    }
  }
  g.strokeStyle = DARK;
  g.lineWidth = s * 0.08;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x, y + s * 0.62);
  if (hooked) g.arc(x + s * 0.14, y + s * 0.62, s * 0.14, Math.PI, 0, true);
  g.stroke();
  drawFace(g, x, y - s * 0.32, s * 0.55, item.face);
}

Object.assign(painters, {
  boat({ g, x, y, s, tint, item }) {
    poly(g, [
      [x, y - s * 0.78],
      [x, y + s * 0.05],
      [x + s * 0.55, y + s * 0.05],
    ], WHITE, true);
    poly(g, [
      [x - s * 0.08, y - s * 0.6],
      [x - s * 0.08, y + s * 0.05],
      [x - s * 0.5, y + s * 0.05],
    ], tint, true);
    poly(g, [
      [x - s * 0.68, y + s * 0.18],
      [x + s * 0.68, y + s * 0.18],
      [x + s * 0.42, y + s * 0.62],
      [x - s * 0.42, y + s * 0.62],
    ], ROOF, true);
    drawFace(g, x, y + s * 0.38, s * 0.5, item.face);
  },

  fish({ g, x, y, s, tint, item }) {
    oval(g, x, y, s * 0.62, s * 0.38, 0, tint, true);
    poly(g, [
      [x - s * 0.55, y],
      [x - s * 0.95, y - s * 0.38],
      [x - s * 0.95, y + s * 0.38],
    ], tint, true);
    if (item.pattern) dotRow(g, x - s * 0.15, y - s * 0.18, s * 0.8, WHITE);
    drawFace(g, x + s * 0.3, y, s * 0.5, item.face);
  },

  balloon({ g, x, y, s, tint, item }) {
    oval(g, x, y - s * 0.28, s * 0.52, s * 0.62, 0, tint, true);
    oval(g, x - s * 0.18, y - s * 0.55, s * 0.16, s * 0.26, -0.4,
      "rgba(255,255,255,0.45)");
    if (item.pattern) {
      segment(g, x, y - s * 0.9, x, y + s * 0.32, WHITE, s * 0.1);
    }
    g.strokeStyle = DARK;
    g.lineWidth = s * 0.05;
    g.beginPath();
    g.moveTo(x, y + s * 0.36);
    g.quadraticCurveTo(x + s * 0.25, y + s * 0.6, x, y + s * 0.85);
    g.stroke();
    drawFace(g, x, y - s * 0.28, s * 0.6, item.face);
  },

  tent({ g, x, y, s, tint, item }) {
    poly(g, [
      [x, y - s * 0.72],
      [x + s * 0.75, y + s * 0.62],
      [x - s * 0.75, y + s * 0.62],
    ], tint, true);
    poly(g, [
      [x, y - s * 0.1],
      [x + s * 0.3, y + s * 0.62],
      [x - s * 0.3, y + s * 0.62],
    ], DARK);
    poly(g, [
      [x, y - s * 0.72],
      [x + s * 0.42, y - s * 0.55],
      [x, y - s * 0.38],
    ], GOLD);
    drawFace(g, x, y + s * 0.28, s * 0.4, item.face);
  },
});

Object.assign(painters, {
  lighthouse({ g, x, y, s, tint, item }) {
    poly(g, [
      [x - s * 0.3, y + s * 0.75],
      [x - s * 0.2, y - s * 0.45],
      [x + s * 0.2, y - s * 0.45],
      [x + s * 0.3, y + s * 0.75],
    ], WHITE, true);
    box(g, x - s * 0.26, y - s * 0.12, s * 0.52, s * 0.3, tint);
    box(g, x - s * 0.29, y + s * 0.42, s * 0.58, s * 0.3, tint);
    disc(g, x, y - s * 0.62, s * 0.24, GOLD, true);
    drawFace(g, x, y + s * 0.05, s * 0.45, item.face);
  },

  tram({ g, x, y, s, tint, item }) {
    box(g, x - s * 0.78, y - s * 0.42, s * 1.56, s * 0.85, tint, true);
    for (const dx of [-0.52, -0.18, 0.18, 0.52]) {
      box(g, x + dx * s - s * 0.12, y - s * 0.3, s * 0.24, s * 0.3, CREAM, true);
    }
    for (const dx of [-0.48, 0.48]) {
      disc(g, x + dx * s, y + s * 0.55, s * 0.17, DARK);
    }
    drawFace(g, x, y + s * 0.2, s * 0.5, item.face);
  },

  book({ g, x, y, s, tint, item }) {
    box(g, x - s * 0.48, y - s * 0.62, s * 0.96, s * 1.24, tint, true);
    box(g, x - s * 0.34, y - s * 0.48, s * 0.68, s * 0.2, WHITE);
    if (item.pattern) dotRow(g, x, y + s * 0.18, s, GOLD);
    drawFace(g, x, y + s * 0.16, s * 0.6, item.face);
  },

  clock({ g, x, y, s, tint, item }) {
    disc(g, x, y, s * 0.6, WHITE);
    inkEdge(g, s);
    g.stroke();
    g.strokeStyle = tint;
    g.lineWidth = s * 0.14;
    g.beginPath();
    g.arc(x, y, s * 0.6, 0, 7);
    g.stroke();
    g.lineCap = "round";
    segment(g, x, y, x, y - s * 0.42, DARK, s * 0.08);
    segment(g, x, y, x + s * 0.32, y + s * 0.14, DARK, s * 0.08);
    drawFace(g, x, y + s * 0.3, s * 0.4, item.face);
  },
});

// Fallback for any kind without a painter: a plain smiling disc.
function paintFallback({ g, x, y, s, tint, item }) {
  disc(g, x, y, s * 0.55, tint, true);
  drawFace(g, x, y, s * 0.7, item.face);
}

// Draw one resident inside a panel. The panel-relative position and the
// size factor match the scene layout: residents are deliberately large so
// faces and pattern lies read across the panel.
export function drawObject(ctx, object, panelX, panelY, panelW, panelH) {
  const centreX = panelX + object.x * panelW;
  const centreY = panelY + object.y * panelH;
  const size = object.s * panelW * 0.086;
  ctx.save();
  ctx.translate(centreX, centreY);
  if (object.flip) ctx.scale(-1, 1);
  ctx.translate(-centreX, -centreY);
  inkEdge(ctx, size);
  const kit = {
    g: ctx,
    x: centreX,
    y: centreY,
    s: size,
    tint: object.colour,
    item: object,
  };
  const painter = painters[object.kind] || paintFallback;
  painter(kit);
  ctx.restore();
}
