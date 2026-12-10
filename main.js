(() => {
  // src/game/art.ts
  var W = 600;
  var H = 420;
  var GROUND = 340;
  var SUN = { x: 396, y: 198, r: 40 };
  var v = (x, y) => ({ x, y });
  function basePose() {
    return {
      hip: v(0, -62),
      chest: v(2, -101),
      head: v(5, -117),
      handF: v(20, -80),
      handB: v(-9, -78),
      footF: v(23, 0),
      footB: v(-25, 0),
      wpn: 1.15,
      tilt: 0,
      drop: 0
    };
  }
  function lerpPose(a, b, t) {
    const l = (p, q) => v(p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t);
    return {
      hip: l(a.hip, b.hip),
      chest: l(a.chest, b.chest),
      head: l(a.head, b.head),
      handF: l(a.handF, b.handF),
      handB: l(a.handB, b.handB),
      footF: l(a.footF, b.footF),
      footB: l(a.footB, b.footB),
      wpn: a.wpn + (b.wpn - a.wpn) * t,
      tilt: a.tilt + (b.tilt - a.tilt) * t,
      drop: a.drop + (b.drop - a.drop) * t
    };
  }
  function clone(p) {
    return {
      hip: v(p.hip.x, p.hip.y),
      chest: v(p.chest.x, p.chest.y),
      head: v(p.head.x, p.head.y),
      handF: v(p.handF.x, p.handF.y),
      handB: v(p.handB.x, p.handB.y),
      footF: v(p.footF.x, p.footF.y),
      footB: v(p.footB.x, p.footB.y),
      wpn: p.wpn,
      tilt: p.tilt,
      drop: p.drop
    };
  }
  function withP(p, patch) {
    return { ...clone(p), ...patch };
  }
  var IDLE = basePose();
  var POSES = {
    idle: IDLE,
    walkA: withP(IDLE, {
      hip: v(1, -62),
      chest: v(4, -101),
      head: v(7, -117),
      footF: v(24, 0),
      footB: v(-22, -2),
      handF: v(21, -80),
      handB: v(-6, -78),
      wpn: 0.9
    }),
    walkB: withP(IDLE, {
      hip: v(-1, -62),
      chest: v(1, -101),
      head: v(4, -117),
      footF: v(10, -2),
      footB: v(-14, 0),
      handF: v(17, -82),
      handB: v(-10, -82),
      wpn: 0.8
    }),
    windup1: withP(IDLE, {
      hip: v(-3, -64),
      chest: v(-9, -106),
      head: v(-7, -122),
      handF: v(-12, -114),
      handB: v(-14, -92),
      footF: v(22, 0),
      footB: v(-20, 0),
      wpn: -2.2
    }),
    swing1: withP(IDLE, {
      hip: v(5, -60),
      chest: v(15, -100),
      head: v(17, -116),
      handF: v(38, -92),
      handB: v(2, -84),
      footF: v(30, 0),
      footB: v(-22, 0),
      wpn: 0.12
    }),
    windup2: withP(IDLE, {
      hip: v(-1, -64),
      chest: v(-5, -108),
      head: v(-3, -124),
      handF: v(4, -132),
      handB: v(-12, -100),
      footF: v(18, 0),
      footB: v(-20, 0),
      wpn: -1.7
    }),
    swing2: withP(IDLE, {
      hip: v(3, -58),
      chest: v(13, -98),
      head: v(15, -114),
      handF: v(34, -76),
      handB: v(0, -82),
      footF: v(28, 0),
      footB: v(-24, 0),
      wpn: 0.8
    }),
    windup3: withP(IDLE, {
      hip: v(-6, -58),
      chest: v(-14, -102),
      head: v(-12, -118),
      handF: v(-22, -126),
      handB: v(-20, -98),
      footF: v(24, 0),
      footB: v(-22, 0),
      wpn: -2.5
    }),
    swing3: withP(IDLE, {
      hip: v(8, -56),
      chest: v(20, -96),
      head: v(22, -112),
      handF: v(44, -82),
      handB: v(6, -78),
      footF: v(34, 0),
      footB: v(-26, 0),
      wpn: 0.4
    }),
    heavyWind: withP(IDLE, {
      hip: v(-8, -58),
      chest: v(-16, -108),
      head: v(-14, -124),
      handF: v(-8, -142),
      handB: v(-20, -128),
      footF: v(22, 0),
      footB: v(-24, 0),
      wpn: -2.7
    }),
    heavySwing: withP(IDLE, {
      hip: v(10, -52),
      chest: v(24, -90),
      head: v(26, -106),
      handF: v(44, -64),
      handB: v(12, -72),
      footF: v(38, 0),
      footB: v(-28, 0),
      wpn: 0.9
    }),
    block: withP(IDLE, {
      hip: v(-1, -60),
      chest: v(0, -100),
      head: v(3, -116),
      handF: v(19, -100),
      handB: v(8, -94),
      footF: v(12, 0),
      footB: v(-22, 0),
      wpn: -1.35
    }),
    hit: withP(IDLE, {
      hip: v(-5, -62),
      chest: v(-12, -102),
      head: v(-16, -117),
      handF: v(6, -90),
      handB: v(-16, -86),
      footF: v(10, 0),
      footB: v(-24, 0),
      wpn: 2
    }),
    stagger: withP(IDLE, {
      hip: v(-7, -54),
      chest: v(-18, -90),
      head: v(-22, -104),
      handF: v(-2, -72),
      handB: v(-20, -78),
      footF: v(6, 0),
      footB: v(-28, 0),
      wpn: 2.5
    }),
    dead: withP(IDLE, {
      hip: v(-10, -26),
      chest: v(-30, -34),
      head: v(-44, -30),
      handF: v(-34, -18),
      handB: v(-46, -26),
      footF: v(22, -4),
      footB: v(10, -2),
      wpn: 2.9,
      tilt: -0.55,
      drop: 6
    }),
    dodge: withP(IDLE, {
      hip: v(0, -40),
      chest: v(10, -64),
      head: v(16, -76),
      handF: v(14, -50),
      handB: v(-2, -56),
      footF: v(6, -6),
      footB: v(-8, -4),
      wpn: 1.6,
      tilt: 0.9
    })
  };
  var PLAYER_LOOK = {
    body: "#1b1524",
    bodyDark: "#120d19",
    bodyLight: "#3b2c42",
    rim: "#ffe08a",
    accent: "#8e2f3a",
    eye: "#ffd27a",
    bulk: 1,
    weapon: "saber",
    hood: true,
    cape: true,
    scarf: true,
    slashEdge: true
  };
  var ENEMY_LOOK = {
    body: "#241a1f",
    bodyDark: "#170f14",
    bodyLight: "#40282c",
    rim: "#ffb566",
    accent: "#5d1f28",
    eye: "#ff6a4a",
    bulk: 1.3,
    weapon: "axe",
    hood: false,
    cape: false
  };
  function joint(a, b, bend) {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: mx + -dy / len * bend, y: my + dx / len * bend };
  }
  function taper(ctx, a, b, wa, wb, col) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(a.x, a.y, wa / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(b.x, b.y, wb / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(a.x + nx * wa / 2, a.y + ny * wa / 2);
    ctx.lineTo(b.x + nx * wb / 2, b.y + ny * wb / 2);
    ctx.lineTo(b.x - nx * wb / 2, b.y - ny * wb / 2);
    ctx.lineTo(a.x - nx * wa / 2, a.y - ny * wa / 2);
    ctx.closePath();
    ctx.fill();
  }
  function limbSeg(ctx, a, b, bend, w1, w2, col) {
    const j = joint(a, b, bend);
    taper(ctx, a, j, w1, w2 * 1.12, col);
    taper(ctx, j, b, w2 * 1.12, w2 * 0.78, col);
  }
  function footShape(ctx, ankle, col, s) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(ankle.x - 5 * s, ankle.y - 5 * s);
    ctx.lineTo(ankle.x + 12 * s, ankle.y - 1 * s);
    ctx.lineTo(ankle.x + 11 * s, ankle.y + 4 * s);
    ctx.lineTo(ankle.x - 6 * s, ankle.y + 4 * s);
    ctx.closePath();
    ctx.fill();
  }
  function torsoShape(ctx, p, col, b, light) {
    const hipW = 10.4 * b;
    const chestW = 15.6 * b;
    const dx = p.chest.x - p.hip.x;
    const dy = p.chest.y - p.hip.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    if (light) {
      const g = ctx.createLinearGradient(p.hip.x - chestW, p.hip.y, p.hip.x + chestW * 1.2, p.chest.y);
      g.addColorStop(0, col);
      g.addColorStop(0.55, col);
      g.addColorStop(1, light);
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = col;
    }
    ctx.beginPath();
    ctx.moveTo(p.hip.x + nx * hipW, p.hip.y + ny * hipW);
    ctx.quadraticCurveTo(
      p.chest.x + nx * chestW * 1.06,
      p.chest.y + ny * chestW * 1.1,
      p.chest.x + nx * chestW * 0.92,
      p.chest.y + ny * chestW * 0.92
    );
    ctx.lineTo(p.chest.x - nx * chestW * 0.92, p.chest.y - ny * chestW * 0.92);
    ctx.quadraticCurveTo(
      p.chest.x - nx * chestW * 1.06,
      p.chest.y - ny * chestW * 1.1,
      p.hip.x - nx * hipW,
      p.hip.y - ny * hipW
    );
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.chest.x + nx * chestW * 0.78, p.chest.y + ny * chestW * 0.78, 8.2 * b, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.chest.x - nx * chestW * 0.78, p.chest.y - ny * chestW * 0.78, 8.2 * b, 0, Math.PI * 2);
    ctx.fill();
  }
  function skirtShape(ctx, p, col, b, light) {
    const w = 12.6 * b;
    const drop = 24;
    if (light) {
      const g = ctx.createLinearGradient(p.hip.x - w, p.hip.y, p.hip.x + w, p.hip.y);
      g.addColorStop(0, col);
      g.addColorStop(1, light);
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = col;
    }
    ctx.beginPath();
    ctx.moveTo(p.hip.x - w, p.hip.y - 8);
    ctx.quadraticCurveTo(p.hip.x - w - 7, p.hip.y + drop * 0.7, p.hip.x - w - 2, p.hip.y + drop);
    ctx.lineTo(p.hip.x + w + 2, p.hip.y + drop);
    ctx.quadraticCurveTo(p.hip.x + w + 7, p.hip.y + drop * 0.7, p.hip.x + w, p.hip.y - 8);
    ctx.closePath();
    ctx.fill();
  }
  function headShape(ctx, p, look, col, rim) {
    const r = 9.6;
    const hx = p.head.x;
    const hy = p.head.y;
    ctx.fillStyle = col;
    if (look.hood) {
      ctx.beginPath();
      ctx.moveTo(hx - r * 0.5, hy - r);
      ctx.quadraticCurveTo(hx + r * 0.85, hy - r * 0.85, hx + r * 0.8, hy + r * 0.2);
      ctx.quadraticCurveTo(hx + r * 0.7, hy + r * 0.95, hx - r * 0.1, hy + r * 1);
      ctx.quadraticCurveTo(hx - r, hy + r * 0.9, hx - r * 0.95, hy - r * 0.1);
      ctx.quadraticCurveTo(hx - r * 0.9, hy - r * 0.85, hx - r * 0.5, hy - r);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(hx - r * 0.2, hy - r * 1);
      ctx.lineTo(hx - r * 1.35, hy - r * 1.75);
      ctx.lineTo(hx - r * 1.3, hy - r * 0.5);
      ctx.lineTo(hx - r * 2, hy + r * 1.35);
      ctx.quadraticCurveTo(hx - r * 1.4, hy + r * 0.8, hx - r * 0.85, hy + r * 0.5);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(hx - r * 1.05, hy + r * 0.5);
      ctx.quadraticCurveTo(hx - r * 1.05, hy - r * 1.1, hx + r * 0.1, hy - r * 1.05);
      ctx.quadraticCurveTo(hx + r * 1.05, hy - r * 1, hx + r * 1, hy + r * 0.5);
      ctx.quadraticCurveTo(hx + r * 0.4, hy + r * 1.1, hx - r * 0.2, hy + r * 1.05);
      ctx.quadraticCurveTo(hx - r * 0.85, hy + r * 1, hx - r * 1.05, hy + r * 0.5);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(hx - r * 0.9, hy - r * 0.7);
      ctx.quadraticCurveTo(hx - r * 1.9, hy - r * 1.35, hx - r * 2.15, hy - r * 1.55);
      ctx.quadraticCurveTo(hx - r * 1.7, hy - r * 1.05, hx - r * 0.5, hy - r * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(hx + r * 0.45, hy - r * 0.9);
      ctx.quadraticCurveTo(hx + r * 0.35, hy - r * 1.7, hx + r * 0.85, hy - r * 2);
      ctx.quadraticCurveTo(hx + r * 0.85, hy - r * 1.4, hx + r * 1.05, hy - r * 0.6);
      ctx.closePath();
      ctx.fill();
    }
    if (!rim) {
      const ex = hx + 4;
      const ey = hy - 0.5;
      ctx.globalAlpha = 0.32;
      ctx.fillStyle = look.eye;
      ctx.beginPath();
      ctx.arc(ex, ey, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(ex, ey, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function weapon(ctx, p, look) {
    const a = p.wpn;
    const hx = p.handF.x;
    const hy = p.handF.y;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const nx = -sa;
    const ny = ca;
    if (look.weapon === "saber") {
      const L = 66;
      const curve = 15;
      const bx = hx + ca * L;
      const by = hy + sa * L;
      ctx.fillStyle = "#dbe4ec";
      ctx.beginPath();
      ctx.moveTo(hx + ca * 5 + nx * 4.2, hy + sa * 5 + ny * 4.2);
      ctx.quadraticCurveTo(
        hx + ca * L * 0.55 + nx * (4 + curve * 0.35),
        hy + sa * L * 0.55 + ny * (4 + curve * 0.35),
        bx + nx * curve,
        by + ny * curve
      );
      ctx.quadraticCurveTo(
        hx + ca * L * 0.62 + nx * (curve * 0.55),
        hy + sa * L * 0.62 + ny * (curve * 0.55),
        hx + ca * 5 - nx * 3.4,
        hy + sa * 5 - ny * 3.4
      );
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fff6e2";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hx + ca * 8 + nx * 4.4, hy + sa * 8 + ny * 4.4);
      ctx.quadraticCurveTo(
        hx + ca * L * 0.55 + nx * (4 + curve * 0.35),
        hy + sa * L * 0.55 + ny * (4 + curve * 0.35),
        bx + nx * curve,
        by + ny * curve
      );
      ctx.stroke();
      ctx.strokeStyle = "#d7ac53";
      ctx.lineWidth = 4.4;
      ctx.beginPath();
      ctx.moveTo(hx - nx * 6.5, hy - ny * 6.5);
      ctx.lineTo(hx + nx * 6.5, hy + ny * 6.5);
      ctx.stroke();
      ctx.strokeStyle = "#2c2028";
      ctx.lineWidth = 4.8;
      ctx.beginPath();
      ctx.moveTo(hx - ca * 2, hy - sa * 2);
      ctx.lineTo(hx - ca * 14, hy - sa * 14);
      ctx.stroke();
    } else {
      const L = 62;
      ctx.strokeStyle = "#3f2a20";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(hx - ca * 14, hy - sa * 14);
      ctx.lineTo(hx + ca * L, hy + sa * L);
      ctx.stroke();
      ctx.strokeStyle = "#7a5636";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hx - ca * 12, hy - sa * 12);
      ctx.lineTo(hx + ca * (L - 4), hy + sa * (L - 4));
      ctx.stroke();
      const ex = hx + ca * L;
      const ey = hy + sa * L;
      const P = (sN, T) => ({
        x: ex + ca * sN - nx * T,
        y: ey + sa * sN - ny * T
      });
      const pollBack = P(-13, -9);
      const pollFront = P(3, -9);
      const eyeTop = P(3, 3);
      const hornTop = P(15, 22);
      const edgeApex = P(-1, 32);
      const hornBeard = P(-17, 30);
      const eyeBottom = P(-13, 3);
      ctx.fillStyle = "#1d1319";
      ctx.beginPath();
      ctx.moveTo(pollBack.x, pollBack.y);
      ctx.lineTo(pollFront.x, pollFront.y);
      ctx.lineTo(eyeTop.x, eyeTop.y);
      ctx.quadraticCurveTo(P(11, 11).x, P(11, 11).y, hornTop.x, hornTop.y);
      ctx.quadraticCurveTo(P(12, 30).x, P(12, 30).y, edgeApex.x, edgeApex.y);
      ctx.quadraticCurveTo(P(-11, 34).x, P(-11, 34).y, hornBeard.x, hornBeard.y);
      ctx.quadraticCurveTo(P(-4, 10).x, P(-4, 10).y, eyeBottom.x, eyeBottom.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fff6e2";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(hornTop.x, hornTop.y);
      ctx.quadraticCurveTo(P(12, 30).x, P(12, 30).y, edgeApex.x, edgeApex.y);
      ctx.quadraticCurveTo(P(-11, 34).x, P(-11, 34).y, hornBeard.x, hornBeard.y);
      ctx.stroke();
    }
  }
  function drawFighter(ctx, p, look, sunDir, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(0, p.drop);
    if (p.tilt) {
      ctx.translate(p.hip.x, -8);
      ctx.rotate(p.tilt);
      ctx.translate(-p.hip.x, 8);
    }
    const b = look.bulk;
    const shF = { x: p.chest.x + 5, y: p.chest.y + 1 };
    const shB = { x: p.chest.x - 6, y: p.chest.y + 2 };
    for (let pass = 0; pass < 2; pass++) {
      const rim = pass === 0;
      const col = rim ? look.rim : look.body;
      const colDark = rim ? look.rim : look.bodyDark;
      ctx.save();
      if (rim) ctx.translate(sunDir * 1.75, -1.35);
      limbSeg(ctx, shB, p.handB, 5, 10.4 * b, 8.2 * b, colDark);
      limbSeg(ctx, p.hip, p.footB, -4, 13.6 * b, 9.2 * b, colDark);
      footShape(ctx, p.footB, colDark, b);
      const light = rim ? void 0 : look.bodyLight;
      skirtShape(ctx, p, col, b, light);
      torsoShape(ctx, p, col, b, light);
      limbSeg(ctx, p.hip, p.footF, -4, 14.2 * b, 9.8 * b, col);
      footShape(ctx, p.footF, col, b);
      headShape(ctx, p, look, col, rim);
      limbSeg(ctx, shF, p.handF, 5, 11 * b, 8.6 * b, col);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(p.handF.x, p.handF.y, 5.4 * b, 0, Math.PI * 2);
      ctx.fill();
      if (!rim) {
        ctx.strokeStyle = look.accent;
        ctx.lineWidth = 6.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.hip.x - 9, p.hip.y - 10);
        ctx.lineTo(p.hip.x + 10, p.hip.y - 14);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(p.hip.x - 8, p.hip.y - 8);
        ctx.quadraticCurveTo(p.hip.x - 20, p.hip.y + 8, p.hip.x - 14, p.hip.y + 26);
        ctx.stroke();
        weapon(ctx, p, look);
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function weaponTip(p, look) {
    const a = p.wpn;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    if (look.weapon === "saber") {
      return { x: p.handF.x + ca * 66 - sa * 15, y: p.handF.y + sa * 66 + ca * 15 };
    }
    return { x: p.handF.x + ca * 62 - sa * 31, y: p.handF.y + sa * 62 + ca * 31 };
  }
  function drawCape(ctx, p, look, phase, speed, alpha) {
    const rootX = p.chest.x - 7;
    const rootY = p.chest.y - 2;
    const len = 62;
    const segs = 5;
    const pts = [{ x: rootX, y: rootY }];
    const lag = Math.max(-1, Math.min(1, -speed / 260));
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      const wave = Math.sin(phase * 3 + i * 0.9) * (5 + t * 9);
      pts.push({
        x: rootX - len * t * 0.85 + wave * 0.5 + lag * 26 * t * t,
        y: rootY + len * t * 0.75 + Math.sin(phase * 2.4 + i) * 3
      });
    }
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = look.accent;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y - 4);
    for (let i = 1; i < pts.length; i++) {
      const w = 5.5 - i * 0.7;
      ctx.lineTo(pts[i].x, pts[i].y - w);
    }
    for (let i = pts.length - 1; i >= 0; i--) {
      const w = 5.5 - i * 0.7;
      ctx.lineTo(pts[i].x + 1, pts[i].y + w * 0.6);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function drawShadow(ctx, x, y, w, alpha) {
    const g = ctx.createRadialGradient(x, y, 1, x, y, w);
    g.addColorStop(0, `rgba(24,12,20,${0.55 * alpha})`);
    g.addColorStop(0.6, `rgba(24,12,20,${0.28 * alpha})`);
    g.addColorStop(1, "rgba(24,12,20,0)");
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, 0.3);
    ctx.translate(-x, -y);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, w, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawScarf(ctx, f, t) {
    const sp = Math.min(1, Math.abs(f.vx) / 165);
    const len = 48 + sp * 30;
    const N = 7;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      pts.push({
        x: -2 - u * len,
        y: -92 + Math.sin(t * 0.005 - u * 2.6) * (4 + u * 8) * (0.6 + sp) - u * u * 6
      });
    }
    const wid = (u) => 9.5 * (1 - u) + 2;
    const top = [], bot = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, p = pts[i];
      const q = pts[Math.min(N, i + 1)], r = pts[Math.max(0, i - 1)];
      const dx = q.x - r.x, dy = q.y - r.y, d = Math.hypot(dx, dy) || 1;
      const nx = -dy / d, ny = dx / d, w = wid(u) / 2;
      top.push([p.x + nx * w, p.y + ny * w]);
      bot.push([p.x - nx * w, p.y - ny * w]);
    }
    ctx.beginPath();
    ctx.moveTo(top[0][0], top[0][1]);
    for (let i = 1; i <= N; i++) ctx.lineTo(top[i][0], top[i][1]);
    for (let i = N; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]);
    ctx.closePath();
    ctx.strokeStyle = "rgba(26,12,16,0.85)";
    ctx.lineWidth = 3.4;
    ctx.stroke();
    const g = ctx.createLinearGradient(0, -90, -len, -58);
    g.addColorStop(0, "#ffe0a0");
    g.addColorStop(0.5, "#e8a94e");
    g.addColorStop(1, "#b8503a");
    ctx.fillStyle = g;
    ctx.fill();
  }

  function drawPlayerRing(ctx, x, y, t) {
    const pulse = 0.62 + Math.sin(t * 0.004) * 0.14;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, 0.3);
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(38,16,14,0.40)";
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,220,132,${pulse})`;
    ctx.lineWidth = 3.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 21, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,206,110,0.10)";
    ctx.fill();
    ctx.restore();
  }

  // --- foreground silhouette + embers: depth layer, Brushland-style ---
  function drawCrowd(ctx, t) {
    ctx.save();
    for (let i = 0; i < 54; i++) {
      const x = 18 + i * 10.6 + Math.sin(i * 1.7) * 3;
      const bob = Math.sin(t * 0.0016 + i * 0.9) * 1.6;
      const hgt = 17 + ((i * 7) % 5) * 1.8;
      const y = GROUND - 4 + bob;
      ctx.fillStyle = i % 3 === 0 ? "#2b1a26" : "#241521";
      ctx.beginPath();
      ctx.moveTo(x - 4.6, y);
      ctx.quadraticCurveTo(x - 4.2, y - hgt * 0.62, x, y - hgt * 0.66);
      ctx.quadraticCurveTo(x + 4.2, y - hgt * 0.62, x + 4.6, y);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + Math.sin(i * 2.1) * 0.7, y - hgt * 0.8, 3.1, 0, Math.PI * 2);
      ctx.fill();
      if (i % 6 === 0) {
        ctx.strokeStyle = "rgba(255,168,104,0.34)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x - 4.2, y - hgt * 0.5);
        ctx.quadraticCurveTo(x, y - hgt * 0.72, x + 4.2, y - hgt * 0.5);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function drawEmbers(ctx, t) {
    for (let i = 0; i < 22; i++) {
      const ph = (t * 0.00028 + i * 0.137) % 1;
      const side = i % 2 === 0 ? 108 : 492;
      const x = side + Math.sin(i * 2.7 + t * 0.0012) * (6 + ph * 16);
      const y = GROUND - 10 - ph * 118;
      const a = (1 - ph) * (0.55 + Math.sin(i * 1.7) * 0.2);
      ctx.globalAlpha = Math.max(0, a);
      ctx.fillStyle = i % 3 === 0 ? "#ffe6b0" : "#ff9a4a";
      ctx.beginPath();
      ctx.arc(x, y, 1.1 + (1 - ph) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function drawForeground(ctx, camX, t) {
    const par = (camX - W / 2) * 0.1;
    ctx.save();
    ctx.translate(par, 0);
    ctx.fillStyle = "#120b15";
    ctx.beginPath();
    ctx.moveTo(-60, H + 60);
    ctx.lineTo(-60, 392);
    let x = -60, k = 0;
    while (x < W + 60) {
      const h = 6 + Math.abs(Math.sin(k * 2.3) * 14 + Math.sin(k * 0.7) * 9);
      x += 26 + (k % 3) * 6;
      ctx.lineTo(x - 13, 392 - h);
      ctx.lineTo(x, 392);
      k++;
    }
    ctx.lineTo(W + 60, 392);
    ctx.lineTo(W + 60, H + 60);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = "rgba(255,150,80,0.8)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#120b15";
    ctx.fillRect(-46, 306, 15, 92);
    ctx.fillRect(586, 318, 13, 80);
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = "rgba(255,170,96,0.5)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-31, 306); ctx.lineTo(-31, 392);
    ctx.moveTo(599, 318); ctx.lineTo(599, 392);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function paintBackdrop(top = 0, bot = 0) {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H + top + bot;
    const x = c.getContext("2d");
    if (top > 0) {
      const up = x.createLinearGradient(0, 0, 0, top);
      up.addColorStop(0, "#100a1a");
      up.addColorStop(0.55, "#1b1229");
      up.addColorStop(1, "#241a33");
      x.fillStyle = up;
      x.fillRect(0, 0, W, top);
      const haze2 = x.createRadialGradient(SUN.x, SUN.y, 60, SUN.x, SUN.y, 210 + top);
      haze2.addColorStop(0, "rgba(255,150,90,0.16)");
      haze2.addColorStop(1, "rgba(255,120,70,0)");
      x.fillStyle = haze2;
      x.fillRect(0, 0, W, top);
    }
    x.save();
    x.translate(0, top);
    const bands = ["#241a33", "#3a2140", "#5a2c44", "#8a3c40", "#b8523c", "#d9703a", "#f09a52", "#ffc98c"];
    const bandY = [0, 40, 86, 132, 178, 222, 262, 300];
    for (let i = 0; i < bands.length; i++) {
      const y0 = bandY[i], y1 = i + 1 < bands.length ? bandY[i + 1] : 330;
      x.fillStyle = bands[i];
      x.fillRect(0, y0, W, y1 - y0);
    }
    const glow = x.createRadialGradient(SUN.x, SUN.y, 2, SUN.x, SUN.y, 210);
    glow.addColorStop(0, "rgba(255,238,190,0.95)");
    glow.addColorStop(0.12, "rgba(255,206,130,0.55)");
    glow.addColorStop(0.38, "rgba(255,150,80,0.22)");
    glow.addColorStop(1, "rgba(255,120,70,0)");
    x.fillStyle = glow;
    x.fillRect(0, 0, W, 340);
    const disc = x.createRadialGradient(SUN.x - 8, SUN.y - 8, 2, SUN.x, SUN.y, SUN.r);
    disc.addColorStop(0, "#fffdf2");
    disc.addColorStop(0.6, "#ffeab0");
    disc.addColorStop(1, "#ffcf86");
    x.fillStyle = disc;
    x.beginPath();
    x.arc(SUN.x, SUN.y, SUN.r, 0, Math.PI * 2);
    x.fill();
    x.save();
    for (let i = 0; i < 5; i++) {
      const yy = 70 + i * 34;
      const gg = x.createLinearGradient(0, yy, 0, yy + 12);
      gg.addColorStop(0, "rgba(255,170,120,0)");
      gg.addColorStop(0.5, `rgba(255,190,150,${0.16 - i * 0.02})`);
      gg.addColorStop(1, "rgba(255,170,120,0)");
      x.fillStyle = gg;
      x.beginPath();
      x.ellipse(140 + i * 96, yy, 190 - i * 18, 7, 0, 0, Math.PI * 2);
      x.fill();
    }
    x.restore();
    x.fillStyle = "#43263a";
    x.beginPath();
    x.moveTo(0, 318);
    const city = [
      [0, 8, 300],
      [26, 12, 288],
      [52, 6, 302],
      [70, 9, 292],
      [96, 14, 296],
      [128, 7, 286],
      [148, 11, 298],
      [176, 8, 290],
      [200, 15, 300],
      [236, 9, 288],
      [262, 12, 296],
      [292, 7, 292],
      [312, 10, 300],
      [342, 13, 290],
      [378, 8, 298],
      [400, 12, 288],
      [430, 9, 300],
      [458, 14, 292],
      [492, 8, 296],
      [516, 11, 286],
      [546, 9, 298],
      [572, 13, 292],
      [600, 8, 300]
    ];
    for (const [cx, w, top2] of city) {
      x.lineTo(cx, 318);
      x.lineTo(cx, top2);
      x.lineTo(cx + w, top2);
      x.lineTo(cx + w, 318);
    }
    x.lineTo(W, 318);
    x.closePath();
    x.fill();
    x.fillStyle = "#4b2b40";
    const domes = [[40, 296, 16], [110, 290, 20], [186, 294, 14], [300, 288, 22], [420, 292, 17], [530, 290, 19]];
    for (const [dx, dy, dr] of domes) {
      x.beginPath();
      x.ellipse(dx, dy, dr, dr * 0.85, 0, Math.PI, 0);
      x.fill();
      x.fillRect(dx - 1, dy - dr - 12, 2, 12);
    }
    const haze = x.createLinearGradient(0, 250, 0, 322);
    haze.addColorStop(0, "rgba(255,160,100,0)");
    haze.addColorStop(1, "rgba(255,176,110,0.55)");
    x.fillStyle = haze;
    x.fillRect(0, 250, W, 72);
    x.fillStyle = "#38202e";
    const arch = (cx, base, w, h) => {
      x.beginPath();
      x.moveTo(cx - w / 2, base);
      x.lineTo(cx - w / 2, base - h + w / 2);
      x.quadraticCurveTo(cx, base - h - w * 0.28, cx + w / 2, base - h + w / 2);
      x.lineTo(cx + w / 2, base);
      x.lineTo(cx + w / 2 - 8, base);
      x.lineTo(cx + w / 2 - 8, base - h + w / 2);
      x.quadraticCurveTo(cx, base - h + 4, cx - w / 2 + 8, base - h + w / 2);
      x.lineTo(cx - w / 2 + 8, base);
      x.closePath();
      x.fill();
    };
    arch(84, 322, 62, 96);
    arch(150, 322, 52, 78);
    arch(470, 322, 66, 104);
    arch(536, 322, 44, 66);
    x.fillRect(244, 250, 13, 72);
    x.fillRect(240, 244, 21, 8);
    const wall = x.createLinearGradient(0, 316, 0, 348);
    wall.addColorStop(0, "#5c3a38");
    wall.addColorStop(1, "#33202a");
    x.fillStyle = wall;
    x.fillRect(0, 316, W, 26);
    x.fillStyle = "rgba(255,214,150,0.55)";
    x.fillRect(0, 315, W, 2.2);
    x.strokeStyle = "rgba(20,10,18,0.35)";
    x.lineWidth = 1;
    for (let i = 0; i < 15; i++) {
      x.beginPath();
      x.moveTo(i * 42 + 6, 318);
      x.lineTo(i * 42 + 6, 341);
      x.stroke();
    }
    const floor = x.createLinearGradient(0, 340, 0, H);
    floor.addColorStop(0, "#8a5741");
    floor.addColorStop(0.25, "#6b4038");
    floor.addColorStop(1, "#241722");
    x.fillStyle = floor;
    x.fillRect(0, 340, W, H - 340);
    const pool = x.createRadialGradient(392, 344, 10, 392, 344, 300);
    pool.addColorStop(0, "rgba(255,196,130,0.5)");
    pool.addColorStop(0.45, "rgba(255,160,100,0.16)");
    pool.addColorStop(1, "rgba(255,140,90,0)");
    x.fillStyle = pool;
    x.fillRect(0, 336, W, H - 336);
    x.strokeStyle = "rgba(24,12,20,0.22)";
    for (let i = 0; i < 7; i++) {
      const t = i / 7;
      const yy = 342 + Math.pow(t, 1.7) * (H - 342);
      x.lineWidth = 0.8 + t * 1.4;
      x.beginPath();
      x.moveTo(0, yy);
      x.lineTo(W, yy);
      x.stroke();
    }
    for (let i = -6; i <= 12; i++) {
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(300 + i * 26, 340);
      x.lineTo(300 + i * 96, H);
      x.stroke();
    }
    const near = x.createLinearGradient(0, 380, 0, H);
    near.addColorStop(0, "rgba(18,10,18,0)");
    near.addColorStop(1, "rgba(18,10,18,0.55)");
    x.fillStyle = near;
    x.fillRect(0, 380, W, H - 380);
    x.fillStyle = "#1a1020";
    const cyp = (cx, h, w) => {
      x.beginPath();
      x.moveTo(cx, 348);
      x.quadraticCurveTo(cx - w, 320, cx - w * 0.4, 348 - h * 0.7);
      x.quadraticCurveTo(cx - w * 0.15, 348 - h, cx, 348 - h);
      x.quadraticCurveTo(cx + w * 0.15, 348 - h, cx + w * 0.4, 348 - h * 0.7);
      x.quadraticCurveTo(cx + w, 320, cx, 348);
      x.fill();
    };
    cyp(-6, 250, 30);
    cyp(612, 232, 26);
    if (bot > 0) {
      const down = x.createLinearGradient(0, H, 0, H + bot);
      down.addColorStop(0, "#241722");
      down.addColorStop(0.55, "#180f18");
      down.addColorStop(1, "#0d0810");
      x.fillStyle = down;
      x.fillRect(0, H, W, bot);
      x.strokeStyle = "rgba(24,12,20,0.22)";
      for (let i = -6; i <= 12; i++) {
        x.lineWidth = 1.4;
        x.beginPath();
        x.moveTo(300 + i * 96, H);
        x.lineTo(300 + i * 96 + i * 70 * (bot / 80), H + bot);
        x.stroke();
      }
      const rows = Math.max(2, Math.round(bot / 26));
      for (let i = 1; i <= rows; i++) {
        const yy = H + Math.pow(i / (rows + 1), 0.8) * bot;
        x.lineWidth = 1.2;
        x.beginPath();
        x.moveTo(0, yy);
        x.lineTo(W, yy);
        x.stroke();
      }
    }
    for (let i = 0; i < 34; i++) {
      const rx = Math.random() * W;
      const rt = Math.random();
      const ry = 344 + Math.pow(rt, 1.6) * (H - 344);
      const rw = 1.6 + rt * 5;
      x.fillStyle = `rgba(28,16,22,${0.18 + Math.random() * 0.3})`;
      x.beginPath();
      x.ellipse(rx, ry, rw, rw * 0.55, 0, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = `rgba(255,196,140,${0.05 + Math.random() * 0.1})`;
      x.beginPath();
      x.ellipse(rx - rw * 0.25, ry - rw * 0.3, rw * 0.5, rw * 0.25, 0, 0, Math.PI * 2);
      x.fill();
    }
    x.strokeStyle = "rgba(40,22,34,0.55)";
    x.lineWidth = 1.5;
    const bird = (bx, by, s2) => {
      x.beginPath();
      x.moveTo(bx - s2, by);
      x.quadraticCurveTo(bx - s2 * 0.4, by - s2 * 0.6, bx, by - s2 * 0.1);
      x.quadraticCurveTo(bx + s2 * 0.4, by - s2 * 0.6, bx + s2, by);
      x.stroke();
    };
    bird(126, 96, 6);
    bird(160, 82, 4.4);
    bird(188, 104, 3.6);
    const vig = x.createRadialGradient(W / 2, 210, 120, W / 2, 210, 430);
    vig.addColorStop(0, "rgba(10,6,14,0)");
    vig.addColorStop(0.7, "rgba(10,6,14,0.28)");
    vig.addColorStop(1, "rgba(10,6,14,0.72)");
    x.fillStyle = vig;
    x.fillRect(0, 0, W, H);
    const grain = document.createElement("canvas");
    grain.width = 96;
    grain.height = 96;
    const gx = grain.getContext("2d");
    const img = gx.createImageData(96, 96);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = 128 + (Math.random() - 0.5) * 90;
      img.data[i] = n;
      img.data[i + 1] = n;
      img.data[i + 2] = n;
      img.data[i + 3] = 16;
    }
    gx.putImageData(img, 0, 0);
    const pat = x.createPattern(grain, "repeat");
    if (pat) {
      x.fillStyle = pat;
      x.fillRect(0, 0, W, H);
    }
    x.restore();
    return c;
  }
  function drawBrazier(ctx, x, t, seed) {
    const base = GROUND + 6;
    const flick = 0.82 + Math.sin(t * 7 + seed) * 0.1 + Math.sin(t * 11.3 + seed * 2) * 0.08;
    const g = ctx.createRadialGradient(x, base - 46, 4, x, base - 46, 96 * flick);
    g.addColorStop(0, "rgba(255,196,120,0.5)");
    g.addColorStop(0.4, "rgba(255,140,60,0.18)");
    g.addColorStop(1, "rgba(255,120,50,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, base - 46, 96 * flick, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1d1319";
    ctx.beginPath();
    ctx.moveTo(x - 7, base);
    ctx.lineTo(x - 4, base - 34);
    ctx.lineTo(x + 4, base - 34);
    ctx.lineTo(x + 7, base);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 13, base - 42);
    ctx.lineTo(x + 13, base - 42);
    ctx.lineTo(x + 9, base - 30);
    ctx.lineTo(x - 9, base - 30);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,214,150,0.5)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - 13, base - 42);
    ctx.lineTo(x + 13, base - 42);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const ph = t * (5.5 + i * 1.7) + seed + i;
      const h = (26 + Math.sin(ph) * 8) * (1 - i * 0.18);
      const w = 9 - i * 2;
      const sway = Math.sin(ph * 0.8) * 3;
      ctx.fillStyle = i === 0 ? "rgba(255,160,60,0.85)" : i === 1 ? "rgba(255,214,130,0.8)" : "rgba(255,246,214,0.9)";
      ctx.beginPath();
      ctx.moveTo(x - w + sway * 0.3, base - 42);
      ctx.quadraticCurveTo(x - w * 0.4 + sway, base - 42 - h * 0.7, x + sway, base - 42 - h);
      ctx.quadraticCurveTo(x + w * 0.4 + sway, base - 42 - h * 0.6, x + w + sway * 0.3, base - 42);
      ctx.closePath();
      ctx.fill();
    }
  }

  // src/game/fight.ts
  var LIGHT = [
    { w: 95, a: 70, r: 150, dmg: 9, kb: 70 },
    { w: 85, a: 70, r: 175, dmg: 10, kb: 85 },
    { w: 145, a: 90, r: 300, dmg: 15, kb: 165 }
  ];
  var ENEMY_HIT = { w: 360, a: 100, r: 470, dmg: 13, kb: 120 };
  var ENEMY_HEAVY = { w: 620, a: 120, r: 720, dmg: 21, kb: 210 };
  var FLASH_LOOK = (l) => ({
    ...l,
    body: "#ffffff",
    bodyDark: "#ffffff",
    bodyLight: "#ffffff",
    rim: "#ffffff",
    accent: "#ffffff",
    eye: "#ffffff"
  });
  var OUTLINE_LOOK = (l) => ({
    ...l,
    body: "#1b1018",
    bodyDark: "#1b1018",
    bodyLight: "#1b1018",
    rim: "#1b1018",
    accent: "#1b1018",
    eye: "#1b1018"
  });
  var mk = (x, face, isEnemy) => ({
    x,
    vx: 0,
    face,
    hp: isEnemy ? 140 : 100,
    hpMax: isEnemy ? 140 : 100,
    st: "idle",
    stT: 0,
    stDur: 0,
    hit: null,
    combo: 0,
    hitDone: false,
    invuln: 0,
    flash: 0,
    parryWin: 0,
    trail: [],
    arc: null,
    walkPhase: 0,
    breathe: Math.random() * 6,
    isEnemy,
    aiT: 700,
    aiCooldown: 900,
    aiHeavy: false,
    look: isEnemy ? ENEMY_LOOK : PLAYER_LOOK
  });
  var clamp = (n, a, b) => n < a ? a : n > b ? b : n;
  var rnd = (a, b) => a + Math.random() * (b - a);
  var Fight = class {
    canvas;
    ctx;
    bg;
    sfx;
    onHud;
    raf = 0;
    last = 0;
    acc = 0;
    scale = 1;
    baseZoom = 1;
    padTop = 0;
    padBot = 0;
    running = true;
    player = mk(200, 1, false);
    enemy = mk(410, -1, true);
    phase = "ready";
    particles = [];
    motes = [];
    hitstop = 0;
    shake = 0;
    punch = 0;
    timeScale = 1;
    slowT = 0;
    flashSpot = null;
    flashT = 0;
    move = 0;
    stepTimer = 0;
    frameAvg = 16.7;
    frames = 0;
    lastHud = "";
    bannerPhase = 0;
    t = 0;
    constructor(canvas2, onHud, sfx2) {
      this.canvas = canvas2;
      this.ctx = canvas2.getContext("2d", { alpha: false });
      this.bg = paintBackdrop();
      this.onHud = onHud;
      this.sfx = sfx2;
      for (let i = 0; i < 30; i++) {
        this.motes.push({ x: rnd(0, W), y: rnd(120, H), s: rnd(0.7, 2.1), v: rnd(6, 22), p: rnd(0, 6.28) });
      }
      this.resize();
    }
    resize() {
      const cssW = this.canvas.clientWidth || W;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const want = cssW * dpr / W;
      this.scale = clamp(Math.max(want, 1), 1, 1.25);
      this.baseZoom = clamp(W / Math.min(W, cssW * 1.06), 1, 1.62);
      this.canvas.width = Math.round(W * this.scale);
      const bandPx = H * this.scale;
      const cssH = this.canvas.clientHeight || H;
      const fullPx = Math.round(cssH * dpr);
      this.canvas.height = Math.max(Math.round(bandPx), fullPx);
      const extra = (this.canvas.height - bandPx) / this.scale;
      this.padTop = extra * 0.42;
      this.padBot = extra - this.padTop;
      this.bg = paintBackdrop(this.padTop, this.padBot);
      this.render();
    }
    start() {
      this.last = 0;
      this.raf = requestAnimationFrame(this.loop);
    }
    destroy() {
      this.running = false;
      cancelAnimationFrame(this.raf);
    }
    setMove(dir) {
      this.move = dir;
      if (this.phase === "ready") return;
    }
    begin() {
      if (this.phase !== "ready") return;
      this.phase = "fight";
      this.sfx.ensure();
      this.sfx.swell(true);
      this.pushHud();
    }
    restart() {
      this.player = mk(200, 1, false);
      this.enemy = mk(410, -1, true);
      this.particles = [];
      this.phase = "fight";
      this.hitstop = 0;
      this.shake = 0;
      this.punch = 0;
      this.timeScale = 1;
      this.slowT = 0;
      this.sfx.ensure();
      this.sfx.swell(true);
      this.pushHud();
    }
    press(action) {
      if (this.phase === "ready") {
        this.begin();
        return;
      }
      if (this.phase !== "fight") return;
      const p = this.player;
      if (p.st === "dead" || p.st === "hit" || p.st === "stagger" || p.st === "dodge") return;
      if (action === "attack") {
        const canStart = p.st === "idle" || p.st === "walk";
        const inRecovery = p.st === "recover" && p.combo < 3 && p.stT > p.stDur * 0.35;
        if (canStart || inRecovery) {
          const idx = inRecovery ? p.combo : 0;
          p.combo = idx + 1;
          const h = LIGHT[Math.min(idx, LIGHT.length - 1)];
          p.st = "windup";
          p.stT = 0;
          p.stDur = h.w;
          p.hit = h;
          p.hitDone = false;
          this.sfx.swing(1, 1);
        }
        return;
      }
      if (action === "parry") {
        if (p.st === "idle" || p.st === "walk" || p.st === "recover") {
          p.st = "block";
          p.stT = 0;
          p.stDur = 0;
          p.parryWin = 200;
          p.combo = 0;
          this.sfx.swing(0.6, 0.5);
        }
        return;
      }
      if (action === "dodge") {
        if (p.st === "idle" || p.st === "walk" || p.st === "block" || p.st === "recover") {
          p.st = "dodge";
          p.stT = 0;
          p.stDur = 300;
          p.invuln = 230;
          p.combo = 0;
          const dir = this.move !== 0 ? Math.sign(this.move) : -p.face;
          p.vx = dir * 330;
          this.sfx.step();
        }
      }
    }
    release(action) {
      if (action === "parry" && this.player.st === "block") {
        this.player.st = "idle";
        this.player.parryWin = 0;
      }
    }
    // ---------- simulation ----------
    loop = (ts) => {
      if (!this.running) return;
      if (!this.last) this.last = ts;
      const raw = Math.min(60, ts - this.last);
      this.last = ts;
      this.frameAvg = this.frameAvg * 0.94 + raw * 0.06;
      this.acc += raw * this.timeScale;
      let guard = 0;
      while (this.acc >= 16.6667 && guard < 4) {
        this.step(16.6667);
        this.acc -= 16.6667;
        guard++;
      }
      if (this.acc > 60) this.acc = 0;
      this.render();
      this.raf = requestAnimationFrame(this.loop);
    };
    step(dt) {
      const s = dt / 1e3;
      this.t += s;
      this.bannerPhase += s * 1.4;
      if (this.slowT > 0) {
        this.slowT -= dt;
        this.timeScale = 0.32;
        if (this.slowT <= 0) this.timeScale = 1;
      }
      this.shake = Math.max(0, this.shake - dt * 0.055);
      this.punch = Math.max(0, this.punch - dt * 32e-4);
      this.flashT = Math.max(0, this.flashT - dt);
      this.updateMotes(dt);
      if (this.hitstop > 0) {
        this.hitstop -= dt;
        this.updateParticles(dt * 0.25);
        return;
      }
      this.updateParticles(dt);
      if (this.phase !== "fight") {
        this.tickFighter(this.player, dt, false);
        this.tickFighter(this.enemy, dt, false);
        return;
      }
      this.tickFighter(this.player, dt, true);
      this.tickFighter(this.enemy, dt, true);
      this.ai(dt);
      this.separate();
      this.checkHits();
      this.checkEnd();
      this.pushHud();
    }
    tickFighter(f, dt, live) {
      const s = dt / 1e3;
      f.stT += dt;
      f.invuln = Math.max(0, f.invuln - dt);
      f.flash = Math.max(0, f.flash - dt);
      f.parryWin = Math.max(0, f.parryWin - dt);
      f.breathe += s * 2.1;
      const grounded = f.st !== "dodge";
      f.x += f.vx * s;
      const drag = grounded ? 9e-4 : 4e-4;
      f.vx *= Math.max(0, 1 - drag * dt);
      if (Math.abs(f.vx) < 4) f.vx = 0;
      switch (f.st) {
        case "idle":
        case "walk": {
          if (live && !f.isEnemy) {
            const target = this.move * 165;
            f.vx += (target - f.vx) * Math.min(1, s * 9);
            if (this.move !== 0) {
              f.st = "walk";
              f.walkPhase += s * (Math.abs(f.vx) / 165) * 9;
            } else {
              f.st = "idle";
            }
          } else if (!f.isEnemy) {
            f.vx *= 0.9;
          }
          f.combo = 0;
          break;
        }
        case "windup":
          if (f.stT >= f.stDur) {
            f.st = "swing";
            f.stT = 0;
            f.stDur = f.hit ? f.hit.a : 80;
            f.hitDone = false;
          }
          break;
        case "swing":
          if (f.stT >= f.stDur) {
            f.st = "recover";
            f.stT = 0;
            f.stDur = f.hit ? f.hit.r : 200;
            f.trail.length = 0;
          }
          break;
        case "recover":
          if (f.stT >= f.stDur) {
            f.st = "idle";
            f.combo = 0;
          }
          break;
        case "hit":
          if (f.stT >= f.stDur) {
            f.st = "idle";
          }
          break;
        case "stagger":
          if (f.stT >= f.stDur) {
            f.st = "idle";
          }
          break;
        case "dodge":
          if (f.stT >= f.stDur) {
            f.st = "idle";
            f.vx *= 0.2;
          }
          break;
        default:
          break;
      }
      if (f.st === "swing" && f.hit) {
        const pose = this.poseOf(f);
        const tip = weaponTip(pose, f.look);
        f.trail.push({ t: { x: tip.x, y: tip.y }, b: { x: pose.handF.x, y: pose.handF.y } });
        if (f.trail.length > 8) f.trail.shift();
        const px = pose.chest.x, py = pose.chest.y - 6;
        const ang = Math.atan2(tip.y - py, tip.x - px);
        const rad = Math.hypot(tip.x - px, tip.y - py);
        if (!f.arc) {
          f.arc = { a0: ang, a1: ang, r0: rad, r1: rad, px, py, age: 0, dur: 260 };
        } else {
          let d = ang - f.arc.a1;
          while (d > Math.PI) d -= Math.PI * 2;
          while (d < -Math.PI) d += Math.PI * 2;
          f.arc.a1 += d;
          f.arc.r1 = rad;
          f.arc.age = 0;
        }
      } else {
        if (f.trail.length) f.trail.shift();
        if (f.arc) {
          f.arc.age += dt;
          if (f.arc.age > f.arc.dur) f.arc = null;
        }
      }
      f.x = clamp(f.x, 56, W - 56);
      if (f.st === "walk" && Math.abs(f.vx) > 60) {
        this.stepTimer += dt;
        if (this.stepTimer > 260) {
          this.stepTimer = 0;
          this.sfx.step();
          this.dust(f.x - f.face * 8, GROUND - 2, 2, 0.5);
        }
      }
      if (f.st === "idle" || f.st === "walk") {
        const other = f.isEnemy ? this.player : this.enemy;
        f.face = other.x >= f.x ? 1 : -1;
      }
    }
    ai(dt) {
      const e = this.enemy;
      const p = this.player;
      if (e.st === "dead" || p.st === "dead") return;
      const dist = Math.abs(p.x - e.x);
      e.aiCooldown -= dt;
      e.aiT -= dt;
      if (e.st === "idle" || e.st === "walk") {
        const want = 96;
        if (dist > want + 26) {
          e.vx += (e.face * 105 - e.vx) * Math.min(1, dt / 1e3 * 6);
          e.st = "walk";
          e.walkPhase += dt / 1e3 * 8;
        } else if (dist < want - 26) {
          e.vx += (-e.face * 70 - e.vx) * Math.min(1, dt / 1e3 * 6);
          e.st = "walk";
          e.walkPhase += dt / 1e3 * 8;
        } else {
          e.st = "idle";
          e.vx *= 0.9;
        }
        const punish = p.st === "recover" && dist < 120 && e.aiCooldown <= 0;
        if (e.aiCooldown <= 0 && (dist < 128 || punish)) {
          e.aiHeavy = Math.random() < 0.26;
          const h = e.aiHeavy ? ENEMY_HEAVY : ENEMY_HIT;
          e.st = "windup";
          e.stT = 0;
          e.stDur = h.w;
          e.hit = h;
          e.hitDone = false;
          e.aiCooldown = rnd(820, 1500);
          this.sfx.swing(0.55, 1.3);
        }
        if (p.st === "windup" && dist < 130 && Math.random() < 0.02 && e.aiCooldown > 200) {
          e.st = "block";
          e.stT = 0;
          e.stDur = 420;
        }
      } else if (e.st === "block") {
        e.vx *= 0.8;
        if (e.stT > e.stDur) {
          e.st = "idle";
          e.aiCooldown = Math.max(e.aiCooldown, 320);
        }
      } else if (e.st === "recover") {
        e.vx *= 0.9;
      }
    }
    separate() {
      const a = this.player;
      const b = this.enemy;
      const min = 52;
      const d = b.x - a.x;
      if (Math.abs(d) < min) {
        const push = (min - Math.abs(d)) / 2 * Math.sign(d || 1);
        a.x -= push;
        b.x += push;
      }
    }
    box(f) {
      const reach = f.hit ? f.isEnemy ? 96 : 92 : 0;
      return { x1: f.x + Math.min(0, f.face * reach) - 18, x2: f.x + Math.max(0, f.face * reach) + 18 };
    }
    checkHits() {
      this.tryHit(this.player, this.enemy);
      this.tryHit(this.enemy, this.player);
    }
    tryHit(att, def) {
      if (att.st !== "swing" || att.hitDone || !att.hit) return;
      if (def.st === "dead") return;
      const ahead = (def.x - att.x) * att.face;
      if (ahead < -20 || ahead > 96) return;
      if (def.invuln > 0) return;
      att.hitDone = true;
      const contact = { x: att.x + att.face * 52, y: GROUND - 86 };
      const parried = def.st === "block" && def.parryWin > 0 && (def.x - att.x) * def.face < 0;
      if (parried) {
        this.onParry(att, def, contact);
        return;
      }
      const guarding = def.st === "block" && (def.x - att.x) * def.face < 0;
      const dmg = Math.round(att.hit.dmg * (guarding ? 0.22 : 1));
      def.hp = Math.max(0, def.hp - dmg);
      def.flash = 110;
      this.flashSpot = contact;
      this.flashT = 70;
      const heavy = att.hit.dmg >= 20;
      this.hitstop = heavy ? 120 : 72;
      this.shake = heavy ? 11 : 6;
      this.punch = heavy ? 0.075 : 0.045;
      if (guarding) {
        this.sfx.clang(1.35);
        def.vx = att.face * att.hit.kb * 0.35;
        this.sparks(contact, 8, "#ffe9b0");
      } else {
        this.sfx.hit(heavy);
        def.st = "hit";
        def.stT = 0;
        def.stDur = heavy ? 320 : 210;
        def.vx = att.face * att.hit.kb;
        def.trail.length = 0;
        this.sparks(contact, heavy ? 26 : 14, "#ffd9a0");
        this.sparks(contact, heavy ? 8 : 4, "#b4302f");
        this.dust(contact.x, GROUND - 4, heavy ? 10 : 6, 1);
        if (def.hp <= 0) this.kill(def);
      }
      this.pushHud();
    }
    onParry(att, def, contact) {
      this.hitstop = 130;
      this.shake = 9;
      this.punch = 0.09;
      this.slowT = 420;
      this.timeScale = 0.32;
      this.flashSpot = contact;
      this.flashT = 90;
      this.sfx.parry();
      att.st = "stagger";
      att.stT = 0;
      att.stDur = 900;
      att.vx = -att.face * 90;
      att.combo = 0;
      att.trail.length = 0;
      def.hp = Math.min(def.hpMax, def.hp + 2);
      this.sparks(contact, 30, "#fff6cf");
      this.particles.push({ x: contact.x, y: contact.y, vx: 0, vy: 0, life: 320, max: 320, size: 10, col: "#fff2c4", grav: 0, kind: "ring" });
      this.pushHud();
    }
    kill(f) {
      f.st = "dead";
      f.stT = 0;
      f.stDur = 999999;
      f.vx = f.vx * 0.6;
      this.sfx.swell(false);
      this.hitstop = 220;
      this.slowT = 700;
      this.timeScale = 0.3;
    }
    checkEnd() {
      if (this.phase !== "fight") return;
      if (this.player.hp <= 0) {
        this.phase = "lose";
        this.pushHud();
      } else if (this.enemy.hp <= 0) {
        this.phase = "win";
        this.pushHud();
      }
    }
    // ---------- particles ----------
    sparks(at, n, col) {
      for (let i = 0; i < n; i++) {
        const a = rnd(-Math.PI, 0);
        const sp = rnd(90, 460);
        this.particles.push({
          x: at.x,
          y: at.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 40,
          life: rnd(220, 520),
          max: 520,
          size: rnd(1.1, 2.6),
          col,
          grav: 900,
          kind: "spark"
        });
      }
    }
    dust(x, y, n, pow) {
      for (let i = 0; i < n; i++) {
        this.particles.push({
          x: x + rnd(-14, 14),
          y: y + rnd(-6, 2),
          vx: rnd(-70, 70) * pow,
          vy: rnd(-52, -8) * pow,
          life: rnd(280, 620),
          max: 620,
          size: rnd(3, 9) * pow,
          col: "#d9a06a",
          grav: -30,
          kind: "dust"
        });
      }
    }
    updateParticles(dt) {
      const s = dt / 1e3;
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        if (p.kind === "ring") continue;
        p.x += p.vx * s;
        p.y += p.vy * s;
        p.vy += p.grav * s;
        p.vx *= 1 - 1.6 * s;
        if (p.kind === "dust") p.vy *= 1 - 1.1 * s;
      }
      if (this.particles.length > 220) this.particles.splice(0, this.particles.length - 220);
    }
    updateMotes(dt) {
      const s = dt / 1e3;
      for (const m of this.motes) {
        m.p += s * 1.2;
        m.x -= m.v * s * 0.5;
        m.y += Math.sin(m.p) * 6 * s;
        if (m.x < -10) {
          m.x = W + 10;
          m.y = rnd(120, H);
        }
      }
    }
    // ---------- poses ----------
    poseOf(f) {
      const b = basePose();
      const br = Math.sin(f.breathe) * 1.6;
      const P = POSES;
      let pose;
      switch (f.st) {
        case "walk": {
          const t = (Math.sin(f.walkPhase) + 1) / 2;
          pose = lerpPose(P.walkA, P.walkB, t);
          pose.hip.y += Math.sin(f.walkPhase * 2) * 1.4;
          break;
        }
        case "windup": {
          const k = Math.min(1, f.stT / Math.max(1, f.stDur * 0.7));
          const from = f.combo === 3 ? P.windup3 : f.combo === 2 ? P.windup2 : P.windup1;
          const heavy = f.hit && f.hit.dmg >= 20;
          pose = lerpPose(b, heavy ? P.heavyWind : from, ease(k));
          break;
        }
        case "swing": {
          const k = Math.min(1, f.stT / Math.max(1, f.stDur));
          const heavy = f.hit && f.hit.dmg >= 20;
          const from = heavy ? P.heavyWind : f.combo === 3 ? P.windup3 : f.combo === 2 ? P.windup2 : P.windup1;
          const to = heavy ? P.heavySwing : f.combo === 3 ? P.swing3 : f.combo === 2 ? P.swing2 : P.swing1;
          pose = lerpPose(from, to, ease(Math.min(1, k * 1.6)));
          break;
        }
        case "recover": {
          const k = Math.min(1, f.stT / Math.max(1, f.stDur));
          const from = f.hit && f.hit.dmg >= 20 ? P.heavySwing : f.combo === 3 ? P.swing3 : f.combo === 2 ? P.swing2 : P.swing1;
          pose = lerpPose(from, b, ease(k * 0.8));
          break;
        }
        case "block":
          pose = lerpPose(b, P.block, 0.85);
          break;
        case "dodge": {
          const k = Math.min(1, f.stT / f.stDur);
          pose = lerpPose(P.dodge, b, ease(Math.min(1, k * 1.2)));
          break;
        }
        case "hit": {
          const k = Math.min(1, f.stT / Math.max(1, f.stDur));
          pose = lerpPose(P.hit, b, ease(k * 1.2));
          break;
        }
        case "stagger":
          pose = lerpPose(P.stagger, b, ease(Math.min(1, f.stT / f.stDur)));
          break;
        case "dead": {
          const k = Math.min(1, f.stT / 520);
          pose = lerpPose(b, P.dead, ease(k));
          break;
        }
        default:
          pose = { ...b };
          pose.chest.y += br * 0.5;
          pose.head.y += br;
          pose.handF.y += br * 0.8;
          pose.handB.y += br * 0.6;
          pose.wpn = b.wpn + Math.sin(f.breathe * 0.7) * 0.05;
          break;
      }
      if (f.st !== "walk" && f.st !== "dodge" && f.st !== "dead") {
        pose.chest.y += br * 0.4;
        pose.head.y += br * 0.7;
      }
      return pose;
    }
    // ---------- render ----------
    render() {
      const ctx = this.ctx;
      const sc = this.scale;
      ctx.setTransform(sc, 0, 0, sc, 0, this.padTop * sc);
      ctx.clearRect(0, -this.padTop, W, H + this.padTop + this.padBot);
      const mid = (this.player.x + this.enemy.x) / 2;
      const zoom = this.baseZoom * (1 + this.punch);
      const sx = this.shake > 0.2 ? rnd(-this.shake, this.shake) : 0;
      const sy = this.shake > 0.2 ? rnd(-this.shake, this.shake) * 0.7 : 0;
      const halfW = W / (2 * zoom);
      const halfH = H / (2 * zoom);
      ctx.save();
      ctx.translate(W / 2 + sx, H / 2 + sy);
      ctx.scale(zoom, zoom);
      ctx.translate(-clamp(mid, halfW, W - halfW), -(H - halfH));
      ctx.drawImage(this.bg, 0, -this.padTop);
      this.drawBanner(ctx);
      drawCrowd(ctx, this.t);
      drawBrazier(ctx, 108, this.t, 0.4);
      drawBrazier(ctx, 492, this.t, 2.3);
      for (const m of this.motes) {
        ctx.globalAlpha = 0.18 + Math.sin(m.p) * 0.08;
        ctx.fillStyle = "#ffd9a8";
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawShadow(ctx, this.player.x, GROUND + 2, 34, 1);
      drawShadow(ctx, this.enemy.x, GROUND + 2, 40, 1);
      drawPlayerRing(ctx, this.player.x, GROUND + 2, this.t);
      const enemyFirst = this.player.st === "swing" || this.player.st === "windup";
      if (enemyFirst) {
        this.drawF(this.enemy, ctx);
        this.drawF(this.player, ctx);
      } else {
        this.drawF(this.player, ctx);
        this.drawF(this.enemy, ctx);
      }
      this.drawParticles(ctx);
      drawEmbers(ctx, this.t);
      drawForeground(ctx, mid, this.t);
      if (this.flashT > 0 && this.flashSpot) {
        const a = this.flashT / 90;
        const g = ctx.createRadialGradient(this.flashSpot.x, this.flashSpot.y, 2, this.flashSpot.x, this.flashSpot.y, 150);
        g.addColorStop(0, `rgba(255,250,235,${0.75 * a})`);
        g.addColorStop(0.35, `rgba(255,220,160,${0.3 * a})`);
        g.addColorStop(1, "rgba(255,200,140,0)");
        ctx.fillStyle = g;
        ctx.fillRect(this.flashSpot.x - 160, this.flashSpot.y - 160, 320, 320);
      }
      ctx.restore();
      this.drawPosterOverlay(ctx);
    }
    drawPosterOverlay(ctx) {
      if (!this.grainPat) {
        const t = document.createElement("canvas");
        t.width = 128;
        t.height = 128;
        const gx = t.getContext("2d");
        const img = gx.createImageData(128, 128);
        for (let i = 0; i < img.data.length; i += 4) {
          const v = 128 + (Math.random() - 0.5) * 150;
          img.data[i] = v;
          img.data[i + 1] = v;
          img.data[i + 2] = v;
          img.data[i + 3] = 255;
        }
        gx.putImageData(img, 0, 0);
        this.grainPat = ctx.createPattern(t, "repeat");
      }
      ctx.save();
      ctx.globalAlpha = 0.055;
      ctx.globalCompositeOperation = "overlay";
      ctx.fillStyle = this.grainPat;
      ctx.fillRect(0, -this.padTop, W, H + this.padTop + this.padBot);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      if (!this.vigGrad) {
        const v = ctx.createRadialGradient(W / 2, H * 0.52, H * 0.22, W / 2, H * 0.52, H * 0.86);
        v.addColorStop(0, "rgba(24,12,22,0)");
        v.addColorStop(0.62, "rgba(24,12,22,0.10)");
        v.addColorStop(1, "rgba(20,9,20,0.42)");
        this.vigGrad = v;
      }
      ctx.fillStyle = this.vigGrad;
      ctx.fillRect(0, -this.padTop, W, H + this.padTop + this.padBot);
      ctx.restore();
    }
    drawBanner(ctx) {
      const px = 46;
      ctx.strokeStyle = "#2a1a24";
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(px, GROUND);
      ctx.lineTo(px, 150);
      ctx.stroke();
      ctx.strokeStyle = "#c9a24a";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(px - 12, 152);
      ctx.lineTo(px + 12, 152);
      ctx.stroke();
      const segs = 7;
      const top = 154;
      const bottom = 246;
      ctx.beginPath();
      ctx.moveTo(px - 11, top);
      for (let i = 1; i <= segs; i++) {
        const t = i / segs;
        const w = Math.sin(this.bannerPhase * 1.6 + t * 2.4) * 7 * t;
        ctx.lineTo(px - 11 + w, top + (bottom - top) * t);
      }
      for (let i = segs; i >= 0; i--) {
        const t = i / segs;
        const w = Math.sin(this.bannerPhase * 1.6 + t * 2.4 + 0.5) * 7 * t;
        ctx.lineTo(px + 11 + w, top + (bottom - top) * t);
      }
      ctx.closePath();
      const g = ctx.createLinearGradient(px - 11, top, px + 11, bottom);
      g.addColorStop(0, "#8e2f3a");
      g.addColorStop(1, "#511a24");
      ctx.fillStyle = g;
      ctx.fill();
    }
    drawF(f, ctx) {
      const pose = this.poseOf(f);
      ctx.save();
      ctx.translate(f.x, GROUND);
      ctx.scale(f.face, 1);
      if (f.look.cape) drawCape(ctx, pose, f.look, f.breathe + f.x * 0.01, f.vx * f.face, 1);
      if (f.look.scarf) drawScarf(ctx, f, this.t);
      this.drawTrail(ctx, f);
      ctx.save();
      ctx.scale(1.05, 1.045);
      ctx.translate(0, -0.6);
      drawFighter(ctx, pose, OUTLINE_LOOK(f.look), 1, 1);
      ctx.restore();
      drawFighter(ctx, pose, f.look, 1, 1);
      if (f.look.slashEdge) this.drawSlash(ctx, f);
      if (f.flash > 0) {
        ctx.globalAlpha = Math.min(0.9, f.flash / 110);
        drawFighter(ctx, pose, FLASH_LOOK(f.look), 1, 1);
        ctx.globalAlpha = 1;
      }
      if (f.st === "windup" && f.hit) {
        const k = Math.min(1, f.stT / f.stDur);
        const tip = weaponTip(pose, f.look);
        const g = ctx.createRadialGradient(tip.x, tip.y, 1, tip.x, tip.y, 26 + k * 22);
        g.addColorStop(0, `rgba(255,180,90,${0.42 * k})`);
        g.addColorStop(1, "rgba(255,140,60,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 26 + k * 22, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    drawTrail(ctx, f) {
      const tr = f.trail;
      if (tr.length < 4) return;
      const n = tr.length;
      const edge = !!f.look.slashEdge;
      const inner = tr.map((pt, i) => {
        const t = n > 1 ? i / (n - 1) : 1;
        const k = edge ? 1 - 0.55 * Math.pow(Math.sin(Math.PI * t), 0.7) : 0.52;
        return {
          x: pt.b.x + (pt.t.x - pt.b.x) * k,
          y: pt.b.y + (pt.t.y - pt.b.y) * k
        };
      });
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(tr[0].t.x, tr[0].t.y);
      for (let i = 1; i < n; i++) ctx.lineTo(tr[i].t.x, tr[i].t.y);
      for (let i = inner.length - 1; i >= 0; i--) ctx.lineTo(inner[i].x, inner[i].y);
      ctx.closePath();
      const g = ctx.createLinearGradient(tr[0].b.x, tr[0].b.y, tr[n - 1].t.x, tr[n - 1].t.y);
      g.addColorStop(0, edge ? "rgba(255,236,200,0.03)" : "rgba(255,236,200,0.02)");
      g.addColorStop(0.55, edge ? "rgba(255,244,214,0.17)" : "rgba(255,240,210,0.13)");
      g.addColorStop(1, edge ? "rgba(255,253,244,0.42)" : "rgba(255,252,240,0.34)");
      ctx.fillStyle = g;
      ctx.fill();
      if (edge) {
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let pass = 0; pass < 2; pass++) {
          const sg = ctx.createLinearGradient(tr[0].t.x, tr[0].t.y, tr[n - 1].t.x, tr[n - 1].t.y);
          sg.addColorStop(0, "rgba(255,214,120,0)");
          sg.addColorStop(0.45, pass === 0 ? "rgba(255,214,120,0.30)" : "rgba(255,250,232,0.55)");
          sg.addColorStop(1, pass === 0 ? "rgba(255,232,164,0.55)" : "rgba(255,255,250,0.96)");
          ctx.beginPath();
          ctx.moveTo(tr[0].t.x, tr[0].t.y);
          for (let i = 1; i < n; i++) ctx.lineTo(tr[i].t.x, tr[i].t.y);
          ctx.strokeStyle = sg;
          ctx.lineWidth = pass === 0 ? 6.5 : 2.1;
          ctx.stroke();
        }
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.restore();
    }
    drawSlash(ctx, f) {
      const a = f.arc;
      if (!a) return;
      let span = a.a1 - a.a0;
      if (Math.abs(span) < 0.3) return;
      const cap = 1.5;
      if (Math.abs(span) > cap) {
        const keep = a.a1;
        a.a0 = keep - Math.sign(span) * cap;
        span = a.a1 - a.a0;
      }
      const fade = a.age > 0 ? Math.max(0, 1 - a.age / a.dur) : 1;
      if (fade <= 0) return;
      const N = 18;
      const outer = [], innerP = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const ang = a.a0 + span * t;
        const r = a.r0 + (a.r1 - a.r0) * t;
        const w = 0.3 * Math.pow(Math.sin(Math.PI * t), 0.6);
        outer.push([a.px + Math.cos(ang) * r, a.py + Math.sin(ang) * r]);
        innerP.push([a.px + Math.cos(ang) * r * (1 - w), a.py + Math.sin(ang) * r * (1 - w)]);
      }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(outer[0][0], outer[0][1]);
      for (let i = 1; i <= N; i++) ctx.lineTo(outer[i][0], outer[i][1]);
      for (let i = N; i >= 0; i--) ctx.lineTo(innerP[i][0], innerP[i][1]);
      ctx.closePath();
      const g = ctx.createLinearGradient(outer[0][0], outer[0][1], outer[N][0], outer[N][1]);
      g.addColorStop(0, `rgba(255,238,196,${0.04 * fade})`);
      g.addColorStop(0.5, `rgba(255,244,214,${0.12 * fade})`);
      g.addColorStop(1, `rgba(255,253,242,${0.30 * fade})`);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let pass = 0; pass < 2; pass++) {
        const sg = ctx.createLinearGradient(outer[0][0], outer[0][1], outer[N][0], outer[N][1]);
        sg.addColorStop(0, "rgba(255,214,120,0)");
        sg.addColorStop(0.4, pass === 0 ? `rgba(255,214,120,${0.28 * fade})` : `rgba(255,250,232,${0.55 * fade})`);
        sg.addColorStop(1, pass === 0 ? `rgba(255,232,164,${0.5 * fade})` : `rgba(255,255,250,${0.95 * fade})`);
        ctx.beginPath();
        ctx.moveTo(outer[0][0], outer[0][1]);
        for (let i = 1; i <= N; i++) ctx.lineTo(outer[i][0], outer[i][1]);
        ctx.strokeStyle = sg;
        ctx.lineWidth = pass === 0 ? 5.5 : 2.2;
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    }
    drawParticles(ctx) {
      for (const p of this.particles) {
        const a = clamp(p.life / p.max, 0, 1);
        if (p.kind === "ring") {
          const k = 1 - a;
          ctx.strokeStyle = `rgba(255,242,196,${a * 0.8})`;
          ctx.lineWidth = 2.4 * a + 0.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 10 + k * 70, 0, Math.PI * 2);
          ctx.stroke();
          continue;
        }
        if (p.kind === "spark") {
          ctx.strokeStyle = p.col;
          ctx.globalAlpha = a;
          ctx.lineWidth = p.size;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.018, p.y - p.vy * 0.018);
          ctx.stroke();
          ctx.globalAlpha = 1;
          continue;
        }
        ctx.globalAlpha = a * 0.5;
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.6 + (1 - a) * 0.8), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    pushHud() {
      const key = `${this.phase}|${this.player.hp}|${this.enemy.hp}`;
      if (key === this.lastHud) return;
      this.lastHud = key;
      this.onHud({
        phase: this.phase,
        php: this.player.hp / this.player.hpMax,
        ehp: this.enemy.hp / this.enemy.hpMax,
        combo: this.player.combo
      });
    }
    get averageFrameMs() {
      return this.frameAvg;
    }
    get renderedScale() {
      return this.scale;
    }
  };
  function ease(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  // src/game/sfx.ts
  var Sfx = class {
    ctx = null;
    master = null;
    noiseBuf = null;
    wind = null;
    muted = false;
    ensure() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") void this.ctx.resume();
        return this.ctx;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      let ctx;
      try {
        ctx = new AC();
      } catch {
        return null;
      }
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = 1;
      master.connect(ctx.destination);
      this.master = master;
      const len = Math.floor(ctx.sampleRate * 2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      this.startWind();
      return ctx;
    }
    setMuted(m) {
      this.muted = m;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.05);
      }
    }
    now() {
      return this.ctx ? this.ctx.currentTime : 0;
    }
    noise(dur, gain) {
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      src.playbackRate.value = 0.8 + Math.random() * 0.4;
      const g = ctx.createGain();
      const t = ctx.currentTime;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain, t + 6e-3);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      src.connect(g);
      src.start(t);
      src.stop(t + dur + 0.02);
      return { src, g };
    }
    startWind() {
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 420;
      lp.Q.value = 0.6;
      const g = ctx.createGain();
      g.gain.value = 0.05;
      src.connect(lp).connect(g).connect(this.master);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.03;
      lfo.connect(lfoGain).connect(g.gain);
      src.start();
      lfo.start();
      this.wind = g;
    }
    /** blade cutting air */
    swing(pitch = 1, power = 1) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const { g } = this.noise(0.22 * power, 0.62 * power);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1;
      const t = ctx.currentTime;
      bp.frequency.setValueAtTime(1150 * pitch, t);
      bp.frequency.exponentialRampToValueAtTime(300 * pitch, t + 0.18 * power);
      g.disconnect();
      g.connect(bp).connect(this.master);
    }
    /** steel on steel */
    clang(pitch = 1) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const out = ctx.createGain();
      out.gain.value = 0.9;
      out.connect(this.master);
      const parts = [1, 1.51, 2.37, 3.61, 4.9];
      parts.forEach((p, i) => {
        const o = ctx.createOscillator();
        o.type = "triangle";
        o.frequency.value = 880 * pitch * p;
        const g = ctx.createGain();
        const dur = 0.5 - i * 0.07;
        g.gain.setValueAtTime(0.13 / (i + 1), t);
        g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
        o.connect(g).connect(out);
        o.start(t);
        o.stop(t + dur + 0.02);
      });
      this.noise(0.05, 0.25);
    }
    /** fist or blade into a body */
    hit(heavy = false) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = "sine";
      const g = ctx.createGain();
      o.frequency.setValueAtTime(heavy ? 190 : 240, t);
      o.frequency.exponentialRampToValueAtTime(heavy ? 38 : 62, t + (heavy ? 0.26 : 0.16));
      g.gain.setValueAtTime(heavy ? 0.72 : 0.56, t);
      g.gain.exponentialRampToValueAtTime(1e-4, t + (heavy ? 0.3 : 0.2));
      o.connect(g).connect(this.master);
      o.start(t);
      o.stop(t + 0.34);
      const { g: ng } = this.noise(heavy ? 0.16 : 0.1, heavy ? 0.42 : 0.3);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = heavy ? 900 : 1400;
      ng.disconnect();
      ng.connect(lp).connect(this.master);
    }
    /** a perfect parry */
    parry() {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const out = ctx.createGain();
      out.gain.value = 1.25;
      out.connect(this.master);
      [1, 2.02, 3.11, 4.4, 5.9].forEach((p, i) => {
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.value = 1700 * p * (1 + (Math.random() - 0.5) * 0.01);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.1 / (i * 0.7 + 1), t);
        g.gain.exponentialRampToValueAtTime(1e-4, t + 0.9 - i * 0.12);
        o.connect(g).connect(out);
        o.start(t);
        o.stop(t + 1);
      });
      this.noise(0.06, 0.3);
    }
    step() {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const { g } = this.noise(0.07, 0.24);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 620;
      g.disconnect();
      g.connect(lp).connect(this.master);
    }
    /** low swell for the moment a fight starts or ends */
    swell(up = true) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = "triangle";
      const g = ctx.createGain();
      o.frequency.setValueAtTime(up ? 60 : 140, t);
      o.frequency.exponentialRampToValueAtTime(up ? 140 : 46, t + 0.9);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.linearRampToValueAtTime(0.26, t + 0.12);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 1.1);
      o.connect(g).connect(this.master);
      o.start(t);
      o.stop(t + 1.2);
    }
    dispose() {
      try {
        this.ctx?.close();
      } catch {
      }
      this.ctx = null;
      this.master = null;
      this.wind = null;
    }
  };

  // src/main.tsx
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  var root = document.getElementById("root") ?? document.body;
  root.innerHTML = "";
  var page = el("div", "nz");
  var head = el("header", "nz-head");
  head.appendChild(el("h1", "nz-title", "\u0646\u0632\u0627\u0644"));
  head.appendChild(el("p", "nz-sub", "\u0633\u064A\u0641 \u0648\u0627\u062D\u062F\u060C \u062E\u0635\u0645 \u0648\u0627\u062D\u062F. \u0627\u0644\u0644\u064A \u064A\u0639\u0631\u0641 \u0648\u0642\u062A\u0647 \u064A\u0643\u0633\u0628."));
  page.appendChild(head);
  var stage = el("div", "nz-stage");
  var canvas = el("canvas", "nz-canvas");
  canvas.setAttribute("aria-label", "\u0633\u0627\u062D\u0629 \u0627\u0644\u0642\u062A\u0627\u0644");
  stage.appendChild(canvas);
  var hud = el("div", "nz-hud");
  var mkBar = (name, side) => {
    const bar = el("div", "nz-bar");
    bar.dataset.side = side;
    bar.appendChild(el("span", "nz-name", name));
    const track = el("div", "nz-track");
    const fill = el("i", "nz-fill");
    track.appendChild(fill);
    bar.appendChild(track);
    hud.appendChild(bar);
    return fill;
  };
  var myFill = mkBar("\u0623\u0646\u062A", "me");
  var foeFill = mkBar("\u0627\u0644\u062E\u0635\u0645", "foe");
  stage.appendChild(hud);
  var soundBtn = el("button", "nz-sound", "\u{1F50A}");
  soundBtn.type = "button";
  soundBtn.setAttribute("aria-label", "\u0627\u0644\u0635\u0648\u062A");
  stage.appendChild(soundBtn);
  var overlay = el("div", "nz-overlay");
  stage.appendChild(overlay);
  page.appendChild(stage);
  var pad = el("div", "nz-pad");
  pad.dir = "ltr";
  var moveGroup = el("div", "nz-group");
  var actGroup = el("div", "nz-group");
  var btn = (label, cls, aria) => {
    const b = el("button", cls, label);
    b.type = "button";
    b.setAttribute("aria-label", aria);
    return b;
  };
  var left = btn("\u25C0", "nz-key nz-move", "\u0627\u062A\u062D\u0631\u0643 \u0644\u0644\u064A\u0633\u0627\u0631");
  var right = btn("\u25B6", "nz-key nz-move", "\u0627\u062A\u062D\u0631\u0643 \u0644\u0644\u064A\u0645\u064A\u0646");
  var attack = btn("\u0636\u0631\u0628\u0629", "nz-key nz-attack", "\u0627\u0636\u0631\u0628");
  var parry = btn("\u0635\u062F", "nz-key nz-parry", "\u0635\u062F");
  var dodge = btn("\u062A\u0641\u0627\u062F\u064A", "nz-key nz-dodge", "\u062A\u0641\u0627\u062F\u064A");
  moveGroup.append(left, right);
  actGroup.append(dodge, parry, attack);
  pad.append(moveGroup, actGroup);
  page.appendChild(pad);
  var hint = el("p", "nz-hint", "\u0639\u0644\u0649 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631: A \u0648 D \u0644\u0644\u062D\u0631\u0643\u0629\u060C J \u0636\u0631\u0628\u0629\u060C K \u0635\u062F\u060C L \u062A\u0641\u0627\u062F\u064A.");
  page.appendChild(hint);
  var foot = el("footer", "nz-foot");
  foot.appendChild(el("span", "nz-mark", "\xA9 \u062C\u0645\u0627\u0644 \u0623\u064A\u0645\u0646"));
  page.appendChild(foot);
  root.appendChild(page);
  var sfx = new Sfx();
  var fight = new Fight(canvas, (h) => paintHud(h), sfx);
  function paintHud(h) {
    myFill.style.width = `${Math.max(0, h.php) * 100}%`;
    foeFill.style.width = `${Math.max(0, h.ehp) * 100}%`;
    myFill.dataset.low = h.php < 0.3 ? "1" : "0";
    foeFill.dataset.low = h.ehp < 0.3 ? "1" : "0";
    setPhase(h.phase);
  }
  var shown = null;
  function setPhase(phase) {
    if (phase === shown) return;
    shown = phase;
    overlay.innerHTML = "";
    overlay.dataset.on = phase === "fight" ? "0" : "1";
    if (phase === "ready") {
      overlay.appendChild(el("p", "nz-ov-kicker", "\u0645\u0628\u0627\u0631\u0632\u0629"));
      overlay.appendChild(el("h2", "nz-ov-title", "\u0646\u0632\u0627\u0644"));
      overlay.appendChild(el("p", "nz-ov-text", "\u0627\u0636\u063A\u0637 \u0627\u0628\u062F\u0623\u060C \u0648\u0627\u0642\u062A\u0631\u0628. \u0627\u0644\u0636\u0631\u0628\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0628\u062A\u0648\u0636\u0651\u062D \u0643\u0644 \u062D\u0627\u062C\u0629."));
      const go = btn("\u0627\u0628\u062F\u0623", "nz-key nz-start", "\u0627\u0628\u062F\u0623 \u0627\u0644\u0646\u0632\u0627\u0644");
      go.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        sfx.ensure();
        fight.begin();
      });
      overlay.appendChild(go);
    } else if (phase === "win") {
      overlay.appendChild(el("p", "nz-ov-kicker", "\u062E\u0644\u0635\u062A"));
      overlay.appendChild(el("h2", "nz-ov-title", "\u0627\u0646\u062A\u0635\u0627\u0631"));
      overlay.appendChild(el("p", "nz-ov-text", "\u0627\u0644\u0636\u0631\u0628\u0629 \u0627\u0644\u0644\u064A \u062C\u0627\u062A \u0641\u064A \u0648\u0642\u062A\u0647\u0627. \u062C\u0631\u0651\u0628 \u062A\u062E\u0644\u0635 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u062A\u062E\u0633\u0631 \u0631\u0628\u0639 \u062F\u0645\u0643."));
      const again = btn("\u0623\u0639\u062F \u0627\u0644\u0646\u0632\u0627\u0644", "nz-key nz-start", "\u0623\u0639\u062F \u0627\u0644\u0646\u0632\u0627\u0644");
      again.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        fight.restart();
      });
      overlay.appendChild(again);
    } else if (phase === "lose") {
      overlay.appendChild(el("p", "nz-ov-kicker", "\u062E\u0644\u0635\u062A"));
      overlay.appendChild(el("h2", "nz-ov-title", "\u062E\u0633\u0627\u0631\u0629"));
      overlay.appendChild(el("p", "nz-ov-text", "\u0627\u0644\u0635\u062F \u0641\u064A \u0627\u0644\u0644\u062D\u0638\u0629 \u0627\u0644\u0635\u062D \u0628\u064A\u0648\u0642\u0641 \u0636\u0631\u0628\u062A\u0647 \u0648\u064A\u062E\u0644\u064A\u0647 \u0645\u0641\u062A\u0648\u062D. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A."));
      const again = btn("\u0623\u0639\u062F \u0627\u0644\u0646\u0632\u0627\u0644", "nz-key nz-start", "\u0623\u0639\u062F \u0627\u0644\u0646\u0632\u0627\u0644");
      again.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        fight.restart();
      });
      overlay.appendChild(again);
    }
  }
  var hold = (node, down, up) => {
    let active = false;
    node.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      active = true;
      node.dataset.down = "1";
      sfx.ensure();
      down();
    });
    const end = (e) => {
      if (!active) return;
      e.preventDefault();
      active = false;
      node.dataset.down = "0";
      if (up) up();
    };
    node.addEventListener("pointerup", end);
    node.addEventListener("pointercancel", end);
    node.addEventListener("pointerleave", end);
    node.addEventListener("contextmenu", (e) => e.preventDefault());
  };
  hold(left, () => fight.setMove(-1), () => fight.setMove(0));
  hold(right, () => fight.setMove(1), () => fight.setMove(0));
  hold(attack, () => fight.press("attack"));
  hold(parry, () => fight.press("parry"), () => fight.release("parry"));
  hold(dodge, () => fight.press("dodge"));
  soundBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const muted = soundBtn.dataset.muted === "1";
    soundBtn.dataset.muted = muted ? "0" : "1";
    soundBtn.textContent = muted ? "\u{1F50A}" : "\u{1F507}";
    sfx.ensure();
    sfx.setMuted(!muted);
  });
  var keys = /* @__PURE__ */ new Set();
  var keyMap = {
    j: "attack",
    k: "parry",
    l: "dodge",
    " ": "dodge"
  };
  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "a" || k === "arrowleft") {
      keys.add("l");
      fight.setMove(-1);
    } else if (k === "d" || k === "arrowright") {
      keys.add("r");
      fight.setMove(1);
    } else if (keyMap[k]) {
      e.preventDefault();
      sfx.ensure();
      fight.press(keyMap[k]);
    }
  });
  window.addEventListener("keyup", (e) => {
    const k = e.key.toLowerCase();
    if (k === "a" || k === "arrowleft") {
      keys.delete("l");
      fight.setMove(keys.has("r") ? 1 : 0);
    } else if (k === "d" || k === "arrowright") {
      keys.delete("r");
      fight.setMove(keys.has("l") ? -1 : 0);
    } else if (k === "k") {
      fight.release("parry");
    }
  });
  var resizeTimer = 0;
  var onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => fight.resize(), 120);
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", onResize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) sfx.setMuted(true);
    else if (soundBtn.dataset.muted !== "1") sfx.setMuted(false);
  });
  fight.start();
  setPhase("ready");
})();
