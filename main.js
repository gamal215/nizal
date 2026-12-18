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
    body: "#2b2038",
    bodyDark: "#170f22",
    bodyLight: "#8b6494",
    rim: "#fff6d2",
    accent: "#b03a4e",
    eye: "#ffd27a",
    bulk: 1,
    weapon: "saber",
    hood: true,
    cape: true,
    scarf: true,
    slashEdge: true
  };
  var ENEMY_LOOK = {
    body: "#2E1F29",
    bodyDark: "#120a10",
    bodyLight: "#5b322e",
    rim: "#c98f5e",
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
      const steel = ctx.createLinearGradient(hx - nx * 4, hy - ny * 4, hx + ca * L + nx * (4 + curve), hy + sa * L + ny * (4 + curve));
      steel.addColorStop(0, "#8fa0b4");
      steel.addColorStop(0.3, "#e9f2f9");
      steel.addColorStop(0.58, "#ffffff");
      steel.addColorStop(1, "#aebecd");
      ctx.fillStyle = steel;
      ctx.beginPath();
      ctx.moveTo(hx + ca * 5 + nx * 3.3, hy + sa * 5 + ny * 3.3);
      ctx.quadraticCurveTo(
        hx + ca * L * 0.55 + nx * (3.2 + curve * 0.3),
        hy + sa * L * 0.55 + ny * (3.2 + curve * 0.3),
        bx + nx * curve,
        by + ny * curve
      );
      ctx.quadraticCurveTo(
        hx + ca * L * 0.62 + nx * (curve * 0.5),
        hy + sa * L * 0.62 + ny * (curve * 0.5),
        hx + ca * 5 - nx * 2.7,
        hy + sa * 5 - ny * 2.7
      );
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fff6e2";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hx + ca * 8 + nx * 3.4, hy + sa * 8 + ny * 3.4);
      ctx.quadraticCurveTo(
        hx + ca * L * 0.55 + nx * (4 + curve * 0.35),
        hy + sa * L * 0.55 + ny * (4 + curve * 0.35),
        bx + nx * curve,
        by + ny * curve
      );
      ctx.stroke();
      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(bx + nx * curve, by + ny * curve, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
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
      const axeG = ctx.createLinearGradient(eyeTop.x, eyeTop.y, edgeApex.x, edgeApex.y);
      axeG.addColorStop(0, "#140c12");
      axeG.addColorStop(0.55, "#3b2833");
      axeG.addColorStop(1, "#6b4550");
      ctx.fillStyle = axeG;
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
    for (let pass = 0; pass < 3; pass++) {
      const glow = pass === 0;
      const rim = pass === 1;
      const col = rim || glow ? look.rim : look.body;
      const colDark = rim || glow ? look.rim : look.bodyDark;
      ctx.save();
      if (glow) {
        ctx.globalAlpha = alpha * 0.26;
        ctx.translate(sunDir * 4.6, -3.4);
      } else if (rim) {
        ctx.translate(sunDir * 1.75, -1.35);
      }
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
      if (!rim && !glow) {
        ctx.save();
        ctx.strokeStyle = look.bodyLight;
        ctx.globalAlpha = alpha * 0.5;
        ctx.lineCap = "round";
        ctx.lineWidth = 2.8 * b;
        ctx.beginPath();
        ctx.moveTo(p.chest.x + sunDir * 10 * b, p.chest.y - 9 * b);
        ctx.quadraticCurveTo(p.chest.x + sunDir * 12.5 * b, p.chest.y + 9 * b, p.hip.x + sunDir * 9 * b, p.hip.y - 1);
        ctx.moveTo(p.hip.x + sunDir * 8.5 * b, p.hip.y);
        ctx.quadraticCurveTo(p.hip.x + sunDir * 11 * b, p.hip.y + 20 * b, p.footF.x + sunDir * 2 * b, p.footF.y - 14 * b);
        ctx.stroke();
        ctx.restore();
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

  function drawCastShadow(ctx, x, y, w, len, alpha) {
    const g = ctx.createLinearGradient(x, y, x - len, y + 12);
    g.addColorStop(0, `rgba(12,6,14,${0.78 * alpha})`);
    g.addColorStop(0.45, `rgba(12,6,14,${0.42 * alpha})`);
    g.addColorStop(1, "rgba(12,6,14,0)");
    ctx.save();
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.85, y - 4);
    ctx.lineTo(x + w * 0.85, y - 4);
    ctx.lineTo(x - len + w * 0.4, y + 17);
    ctx.lineTo(x - len - w * 0.2, y + 17);
    ctx.closePath();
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
  // src/game/scene.ts — full-screen portrait scene: sky, city, crowd, arena floor
  function paintScene(cssW, cssH, z, groundY, dpr) {
    const u = z;
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(cssW * dpr));
    c.height = Math.max(1, Math.round(cssH * dpr));
    const x = c.getContext("2d");
    x.scale(dpr, dpr);
    const gY = groundY;
    const midX = cssW / 2;
    const floorH = Math.max(40, cssH - gY);
    const wallBase = gY - 10 * u;
    const wallTop = gY - 54 * u;

    // ---- sky ----
    const sky = x.createLinearGradient(0, 0, 0, gY + 4);
    sky.addColorStop(0, "#100a1e");
    sky.addColorStop(0.1, "#160e26");
    sky.addColorStop(0.2, "#1f1230");
    sky.addColorStop(0.3, "#2b1638");
    sky.addColorStop(0.4, "#3a1c3f");
    sky.addColorStop(0.5, "#4e2245");
    sky.addColorStop(0.6, "#662a45");
    sky.addColorStop(0.7, "#833343");
    sky.addColorStop(0.79, "#a7433e");
    sky.addColorStop(0.87, "#c95a3c");
    sky.addColorStop(0.94, "#e6803f");
    sky.addColorStop(1, "#f7ae62");
    x.fillStyle = sky;
    x.fillRect(0, 0, cssW, gY + 4);

    // stars
    for (let i = 0; i < 70; i++) {
      const sx2 = (i * 97.13) % cssW;
      const sy2 = Math.pow((i * 37.7) % 100 / 100, 1.5) * gY * 0.46;
      const a = 0.10 + ((i * 13) % 7) / 7 * 0.35;
      x.fillStyle = `rgba(255,246,226,${a})`;
      x.beginPath();
      x.arc(sx2, sy2, 0.6 + ((i * 7) % 3) * 0.45, 0, Math.PI * 2);
      x.fill();
    }

    // sun + haze
    const sunX = midX + cssW * 0.16;
    const sunY = gY - 232 * u;
    const sunR = 44 * u;
    const haze = x.createRadialGradient(sunX, sunY, 4, sunX, sunY, 240 * u);
    haze.addColorStop(0, "rgba(196,222,236,0.34)");
    haze.addColorStop(0.3, "rgba(120,160,190,0.15)");
    haze.addColorStop(1, "rgba(5,2,1,0)");
    x.fillStyle = haze;
    x.fillRect(0, 0, cssW, gY);
    const disc = x.createRadialGradient(sunX - 8, sunY - 8, 2, sunX, sunY, sunR);
    disc.addColorStop(0, "#ffffff");
    disc.addColorStop(0.55, "#e9f2f9");
    disc.addColorStop(1, "#b9cfdc");
    x.fillStyle = disc;
    x.beginPath();
    x.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    x.fill();

    // thin cloud streaks
    for (let i = 0; i < 6; i++) {
      const yy = sunY - 120 * u + i * 46 * u;
      const gg = x.createLinearGradient(0, yy, 0, yy + 11 * u);
      gg.addColorStop(0, "rgba(255,170,120,0)");
      gg.addColorStop(0.5, `rgba(255,196,152,${0.16 - i * 0.017})`);
      gg.addColorStop(1, "rgba(255,170,120,0)");
      x.fillStyle = gg;
      x.beginPath();
      x.ellipse(midX + Math.sin(i * 2.1) * cssW * 0.3, yy, cssW * (0.34 - i * 0.03), 5.5 * u, 0, 0, Math.PI * 2);
      x.fill();
    }

    // birds
    x.strokeStyle = "rgba(40,22,34,0.5)";
    x.lineWidth = 1.4;
    for (let i = 0; i < 4; i++) {
      const bx = midX - 90 * u + i * 52 * u + Math.sin(i * 3) * 20 * u;
      const by = sunY - 96 * u + Math.cos(i * 2) * 22 * u;
      const s2 = 5 * u * (1 - i * 0.1);
      x.beginPath();
      x.moveTo(bx - s2, by);
      x.quadraticCurveTo(bx - s2 * 0.4, by - s2 * 0.6, bx, by - s2 * 0.1);
      x.quadraticCurveTo(bx + s2 * 0.4, by - s2 * 0.6, bx + s2, by);
      x.stroke();
    }

    // sun shafts: five soft wedges fanning down from the disc
    x.save();
    x.globalCompositeOperation = "screen";
    for (let i = 0; i < 5; i++) {
      const spread = -0.5 + i * 0.25;
      const len = cssH * 0.95;
      const a0 = Math.PI / 2 + spread - 0.055;
      const a1 = Math.PI / 2 + spread + 0.055;
      const rg = x.createRadialGradient(sunX, sunY, sunR * 0.6, sunX, sunY, len);
      rg.addColorStop(0, "rgba(255,214,158,0.20)");
      rg.addColorStop(0.45, "rgba(255,186,120,0.07)");
      rg.addColorStop(1, "rgba(255,170,110,0)");
      x.fillStyle = rg;
      x.beginPath();
      x.moveTo(sunX, sunY);
      x.lineTo(sunX + Math.cos(a0) * len, sunY + Math.sin(a0) * len);
      x.lineTo(sunX + Math.cos(a1) * len, sunY + Math.sin(a1) * len);
      x.closePath();
      x.fill();
    }
    x.restore();

    // ---- distant city ----
    const cityBase = wallTop + 2 * u;
    x.fillStyle = "#3d2334";
    x.beginPath();
    x.moveTo(0, cityBase);
    let cx2 = -10;
    let k2 = 0;
    while (cx2 < cssW + 10) {
      const bw = (14 + ((k2 * 13) % 22)) * u;
      const bh = (16 + ((k2 * 29) % 46)) * u;
      x.lineTo(cx2, cityBase);
      x.lineTo(cx2, cityBase - bh);
      x.lineTo(cx2 + bw, cityBase - bh);
      x.lineTo(cx2 + bw, cityBase);
      cx2 += bw + 2 * u;
      k2++;
    }
    x.lineTo(cssW, cityBase);
    x.closePath();
    x.fill();
    x.fillStyle = "#472a3c";
    for (let i = 0; i < 7; i++) {
      const dx2 = (i * 97 + 40) % cssW;
      const dr = (11 + (i % 3) * 5) * u;
      x.beginPath();
      x.ellipse(dx2, cityBase - 30 * u, dr, dr * 0.9, 0, Math.PI, 0);
      x.fill();
      x.fillRect(dx2 - 1, cityBase - 30 * u - dr - 9 * u, 2, 9 * u);
    }
    // city haze
    const ch = x.createLinearGradient(0, cityBase - 70 * u, 0, cityBase);
    ch.addColorStop(0, "rgba(255,160,100,0)");
    ch.addColorStop(1, "rgba(255,176,110,0.5)");
    x.fillStyle = ch;
    x.fillRect(0, cityBase - 70 * u, cssW, 70 * u);

    // ---- arena wall + arches behind the ringside crowd ----
    const wall = x.createLinearGradient(0, wallTop, 0, wallBase);
    wall.addColorStop(0, "#5c3a38");
    wall.addColorStop(1, "#2f1c26");
    x.fillStyle = wall;
    x.fillRect(0, wallTop, cssW, wallBase - wallTop);
    x.fillStyle = "#38202e";
    const arch = (ax2, w, h) => {
      x.beginPath();
      x.moveTo(ax2 - w / 2, wallBase);
      x.lineTo(ax2 - w / 2, wallBase - h + w / 2);
      x.quadraticCurveTo(ax2, wallBase - h - w * 0.26, ax2 + w / 2, wallBase - h + w / 2);
      x.lineTo(ax2 + w / 2, wallBase);
      x.closePath();
      x.fill();
    };
    const archW = 46 * u;
    for (let i = -1; i < Math.ceil(cssW / (archW * 2.1)) + 1; i++) {
      arch(i * archW * 2.1 + archW * 0.6, archW, 92 * u);
    }
    x.fillStyle = "rgba(255,214,150,0.45)";
    x.fillRect(0, wallTop - 1.5 * u, cssW, 2.4 * u);
    x.strokeStyle = "rgba(20,10,18,0.35)";
    x.lineWidth = 1;
    for (let i = 0; i < Math.ceil(cssW / (14 * u)); i++) {
      x.beginPath();
      x.moveTo(i * 14 * u, wallTop);
      x.lineTo(i * 14 * u, wallBase);
      x.stroke();
    }

    // ---- arena floor ----
    const fl = x.createLinearGradient(0, gY, 0, cssH);
    fl.addColorStop(0, "#a4633d");
    fl.addColorStop(0.22, "#8a5136");
    fl.addColorStop(0.6, "#5a332c");
    fl.addColorStop(1, "#231521");
    x.fillStyle = fl;
    x.fillRect(0, gY - 2 * u, cssW, floorH + 2 * u);
    const pool = x.createRadialGradient(midX, gY + 4 * u, 6, midX, gY + 4 * u, cssW * 0.68);
    pool.addColorStop(0, "rgba(255,196,130,0.52)");
    pool.addColorStop(0.42, "rgba(255,160,100,0.17)");
    pool.addColorStop(1, "rgba(255,140,90,0)");
    x.fillStyle = pool;
    x.fillRect(0, gY - 6 * u, cssW, floorH + 6 * u);
    // perspective: horizontal bands
    for (let i = 1; i <= 10; i++) {
      const t = i / 10;
      const yy = gY + Math.pow(t, 1.85) * floorH;
      x.strokeStyle = `rgba(24,12,20,${0.08 + t * 0.2})`;
      x.lineWidth = 0.6 + t * 1.9;
      x.beginPath();
      x.moveTo(0, yy);
      x.lineTo(cssW, yy);
      x.stroke();
    }
    // perspective: rays to a vanishing point behind the fighters
    const vpY = gY - 40 * u;
    for (let i = -8; i <= 8; i++) {
      const gx = midX + i * 46 * u;
      const t2 = (cssH - vpY) / (gY - vpY);
      const bx = midX + (gx - midX) * t2;
      x.strokeStyle = `rgba(24,12,20,${i % 2 ? 0.1 : 0.16})`;
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(gx, gY);
      x.lineTo(bx, cssH);
      x.stroke();
    }
    // ground speckle + stone cracks
    for (let i = 0; i < 90; i++) {
      const rt = ((i * 53) % 100) / 100;
      const rx = ((i * 79) % 100) / 100 * cssW;
      const ry = gY + Math.pow(rt, 1.7) * floorH;
      const rw = (1.2 + rt * 4.6) * u;
      x.fillStyle = `rgba(28,16,22,${0.1 + rt * 0.22})`;
      x.beginPath();
      x.ellipse(rx, ry, rw, rw * 0.5, 0, 0, Math.PI * 2);
      x.fill();
    }
    // near darkness so the bottom edge closes
    const near = x.createLinearGradient(0, gY + floorH * 0.45, 0, cssH);
    near.addColorStop(0, "rgba(14,8,16,0)");
    near.addColorStop(1, "rgba(10,6,12,0.72)");
    x.fillStyle = near;
    x.fillRect(0, gY + floorH * 0.45, cssW, floorH * 0.55);

    // ---- near edge: front row behind a stone parapet ----
    // The parapet sits ABOVE the control pad (pad top ~ cssH-89), so its face is visible.
    const parH = Math.max(72, 78 * u);
    const parTop = cssH - 74 * u - parH;
    x.fillStyle = "#0a060e";
    let hx = -30;
    let kk = 0;
    while (hx < cssW + 60) {
      const bw = 34 + ((kk * 17) % 5) * 5;
      const bh = 42 + ((kk * 23) % 4) * 8;
      const hY = parTop + 10 - ((kk * 31) % 3) * 6;
      x.beginPath();
      x.ellipse(hx, hY - bh * 0.55, bw * 0.42, bh * 0.34, 0, 0, Math.PI * 2);
      x.fill();
      x.beginPath();
      x.moveTo(hx - bw * 0.95, hY + bh * 0.5);
      x.quadraticCurveTo(hx - bw * 0.86, hY - bh * 0.16, hx, hY - bh * 0.24);
      x.quadraticCurveTo(hx + bw * 0.86, hY - bh * 0.16, hx + bw * 0.95, hY + bh * 0.5);
      x.closePath();
      x.fill();
      x.strokeStyle = "rgba(255,150,86,0.20)";
      x.lineWidth = 1.4;
      x.beginPath();
      x.ellipse(hx, hY - bh * 0.55, bw * 0.42, bh * 0.34, 0, Math.PI * 0.85, Math.PI * 2.15);
      x.stroke();
      hx += bw * 1.16;
      kk++;
    }
    // stone face: lighter, big blocks, hard mortar, cast shadow under the lip
    const stone = x.createLinearGradient(0, parTop, 0, parTop + parH);
    stone.addColorStop(0, "#9a767c");
    stone.addColorStop(0.3, "#75565e");
    stone.addColorStop(0.72, "#4a333c");
    stone.addColorStop(1, "#2a1b24");
    x.fillStyle = stone;
    x.fillRect(0, parTop, cssW, parH);
    // two rows of big blocks, offset half a block
    const rowH = parH / 2;
    for (let r = 0; r < 2; r++) {
      const yTop = parTop + 2 + r * rowH;
      const bwid = cssW / (r === 0 ? 4 : 5);
      const off = r === 0 ? 0 : bwid * 0.5;
      for (let i = -1; i < (r === 0 ? 5 : 6); i++) {
        const bx3 = i * bwid + off;
        const shade = 0.07 + ((i + r * 3) % 3) * 0.06;
        x.fillStyle = `rgba(255,232,200,${shade})`;
        x.fillRect(bx3 + 2, yTop + 2, bwid - 4, rowH - 4);
        // lit top edge of each block
        x.fillStyle = "rgba(255,238,208,0.30)";
        x.fillRect(bx3 + 2, yTop + 2, bwid - 4, 2.2);
        // mortar joint
        x.strokeStyle = "rgba(12,7,14,0.88)";
        x.lineWidth = 3;
        x.strokeRect(bx3, yTop, bwid, rowH);
      }
    }
    // capstone row + lit lip + shadow it casts down the face
    x.fillStyle = "rgba(24,14,20,0.55)";
    x.fillRect(0, parTop, cssW, 2);
    const lip = x.createLinearGradient(0, parTop, 0, parTop + 10);
    lip.addColorStop(0, "rgba(255,216,168,0.55)");
    lip.addColorStop(1, "rgba(255,170,110,0)");
    x.fillStyle = lip;
    x.fillRect(0, parTop, cssW, 10);
    x.fillStyle = "rgba(255,226,176,0.95)";
    x.fillRect(0, parTop - 1.5, cssW, 3);
    const cast = x.createLinearGradient(0, parTop + 1.5, 0, parTop + 20);
    cast.addColorStop(0, "rgba(10,5,12,0.62)");
    cast.addColorStop(1, "rgba(10,5,12,0)");
    x.fillStyle = cast;
    x.fillRect(0, parTop + 1.5, cssW, 20);
    // dark footing so the band closes against the pad
    const foot = x.createLinearGradient(0, parTop + parH - 14, 0, parTop + parH);
    foot.addColorStop(0, "rgba(10,6,12,0)");
    foot.addColorStop(1, "rgba(10,6,12,0.85)");
    x.fillStyle = foot;
    x.fillRect(0, parTop + parH - 14, cssW, 14);

    // ---- vignette + grain ----
    const vig = x.createRadialGradient(midX, gY * 0.78, cssH * 0.16, midX, gY * 0.78, cssH * 0.92);
    vig.addColorStop(0, "rgba(10,6,14,0)");
    vig.addColorStop(0.66, "rgba(10,6,14,0.24)");
    vig.addColorStop(1, "rgba(8,4,10,0.72)");
    x.fillStyle = vig;
    x.fillRect(0, 0, cssW, cssH);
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
      img.data[i + 3] = 14;
    }
    gx.putImageData(img, 0, 0);
    const pat = x.createPattern(grain, "repeat");
    if (pat) {
      x.fillStyle = pat;
      x.fillRect(0, 0, cssW, cssH);
    }
    return c;
  }
  // src/game/fight.ts
  var S = 1.26;
  var VIEW_W = 340;
  var ARENA_L = 158;
  var ARENA_R = 442;
  var GROUND_FRAC = 0.64;
  var REACH = 118;
  var SEPARATE = 62;
  var WALK_SPEED = 180;
  var LIGHT = [
    { w: 78, a: 62, r: 128, dmg: 8, kb: 76, hs: 84 },
    { w: 72, a: 58, r: 138, dmg: 9, kb: 92, hs: 96 },
    { w: 136, a: 84, r: 264, dmg: 15, kb: 178, hs: 148 }
  ];
  var COUNTER = { w: 104, a: 76, r: 226, dmg: 23, kb: 206, hs: 195 };
  var TWIN_LOOK = {
    body: "#1d3a48",
    bodyDark: "#0d1d26",
    bodyLight: "#3f7e94",
    rim: "#a8fbe2",
    accent: "#1f5a52",
    eye: "#9dffe4",
    bulk: 0.94,
    weapon: "saber",
    hood: true,
    cape: false,
    scarf: true,
    slashEdge: true
  };
  var WARDEN_LOOK = {
    body: "#35251a",
    bodyDark: "#1a110b",
    bodyLight: "#7a4e2a",
    rim: "#f6c86f",
    accent: "#4a1a16",
    eye: "#ff8a4a",
    bulk: 1.42,
    weapon: "axe",
    hood: false,
    cape: true
  };
  var BOSS_LOOK = {
    body: "#2c1430",
    bodyDark: "#150a18",
    bodyLight: "#6b2350",
    rim: "#ff8fa2",
    accent: "#7a1436",
    eye: "#ff5a72",
    bulk: 1.16,
    weapon: "saber",
    hood: true,
    cape: true,
    scarf: true,
    slashEdge: true
  };
  var ARENAS = [
    null,
    { a: "rgba(12,70,86,0.62)", b: "rgba(6,24,42,0.6)", dark: 0.2 },
    { a: "rgba(140,84,26,0.5)", b: "rgba(64,30,12,0.55)", dark: 0.1 },
    { a: "rgba(110,8,44,0.6)", b: "rgba(26,4,20,0.62)", dark: 0.22 }
  ];
  var FOES = [
    {
      id: "axe",
      arena: 0,
      hint: "\u0627\u0644\u062C\u0627\u064A \u0623\u0633\u0631\u0639 \u0648\u0623\u062E\u0641\u0651\u060C \u0648\u0628\u064A\u0644\u0639\u0628 \u0639\u0644\u0649 \u0625\u0646\u0643 \u062A\u0633\u062A\u0639\u062C\u0644.",
      name: "\u062D\u0627\u0645\u0644 \u0627\u0644\u0641\u0623\u0633",
      hp: 150,
      look: ENEMY_LOOK,
      scale: 1,
      moves: {
        light: { w: 372, a: 92, r: 340, dmg: 10, kb: 104, hs: 92 },
        heavy: { w: 636, a: 112, r: 610, dmg: 18, kb: 198, hs: 150, armor: true },
        jab: { w: 168, a: 78, r: 330, dmg: 7, kb: 84, hs: 78 }
      },
      ai: { want: 104, walk: 0.62, cool: [360, 700], block: 0.52, guard: 520, heavy: 0.26, wakeUp: true, chain: 0, retreat: 0, punish: false, counter: 0.22 }
    },
    {
      id: "twin",
      arena: 1,
      hint: "\u0627\u0644\u062C\u0627\u064A \u062A\u0642\u064A\u0644 \u0648\u0628\u064A\u062D\u0645\u064A \u0646\u0641\u0633\u0647. \u0627\u0644\u0636\u0631\u0628 \u0639\u0644\u0649 \u0635\u062F\u0647 \u0645\u0634 \u0628\u064A\u0646\u0641\u0639\u060C \u0644\u0627\u0632\u0645 \u0635\u062F.",
      name: "\u0627\u0644\u062A\u0648\u0623\u0645",
      hp: 118,
      look: TWIN_LOOK,
      scale: 0.96,
      moves: {
        light: { w: 196, a: 70, r: 206, dmg: 8, kb: 78, hs: 72 },
        heavy: { w: 336, a: 88, r: 300, dmg: 12, kb: 140, hs: 108 },
        jab: { w: 150, a: 68, r: 270, dmg: 6, kb: 74, hs: 68 }
      },
      ai: { want: 86, walk: 0.88, cool: [210, 400], block: 0.26, guard: 700, heavy: 0.1, wakeUp: true, chain: 3, retreat: 240, punish: false, counter: 0.18 }
    },
    {
      id: "warden",
      arena: 2,
      name: "\u0627\u0644\u062D\u0627\u0631\u0633",
      hp: 156,
      look: WARDEN_LOOK,
      scale: 1.08,
      moves: {
        light: { w: 430, a: 96, r: 380, dmg: 12, kb: 112, hs: 96 },
        heavy: { w: 700, a: 120, r: 660, dmg: 23, kb: 220, hs: 158, armor: true },
        jab: { w: 210, a: 80, r: 340, dmg: 8, kb: 92, hs: 80 },
        punish: { w: 260, a: 90, r: 430, dmg: 18, kb: 205, hs: 155, armor: true }
      },
      ai: { want: 112, walk: 0.5, cool: [620, 980], block: 0, guard: 340, heavy: 0.42, wakeUp: false, chain: 0, retreat: 0, punish: true, counter: 0.6, set: true, setDur: 700, setCool: 1900, superArmor: true }
    },
    {
      id: "shadow",
      arena: 3,
      hint: "\u0622\u062E\u0631 \u062E\u0635\u0645: \u0633\u064A\u0641 \u0623\u0637\u0648\u0644\u060C \u0648\u0628\u064A\u0639\u0627\u0642\u0628 \u0643\u0644 \u063A\u0644\u0637\u0629. \u0627\u0633\u062A\u0646\u0649 \u0627\u0644\u0636\u0631\u0628\u0629 \u0648\u0635\u062F\u0651\u0647\u0627.",
      name: "\u0638\u0644 \u0627\u0644\u062D\u0644\u0628\u0629",
      hp: 132,
      look: BOSS_LOOK,
      scale: 1.04,
      moves: {
        light: { w: 210, a: 64, r: 300, dmg: 9, kb: 88, hs: 76 },
        heavy: { w: 380, a: 84, r: 470, dmg: 16, kb: 190, hs: 140, armor: true },
        jab: { w: 140, a: 58, r: 380, dmg: 7, kb: 70, hs: 64 }
      },
      ai: { want: 96, walk: 0.95, cool: [240, 460], block: 0.18, guard: 620, heavy: 0.18, wakeUp: true, chain: 2, retreat: 220, punish: true, counter: 0.45 }
    }
  ];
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
  var GHOST_LOOK = (l) => ({
    ...l,
    body: "#8fe4ff",
    bodyDark: "#4fa8cf",
    bodyLight: "#d6f8ff",
    rim: "#f2ffff",
    accent: "#a9ecff",
    eye: "#ffffff"
  });
  var mk = (x, face, isEnemy, foe) => ({
    x,
    vx: 0,
    face,
    hp: isEnemy ? foe.hp : 100,
    hpMax: isEnemy ? foe.hp : 100,
    st: "idle",
    stT: 0,
    stDur: 0,
    hit: null,
    counter: false,
    combo: 0,
    hitDone: false,
    whiff: false,
    invuln: 0,
    flash: 0,
    parryWin: 0,
    counterWin: 0,
    trail: [],
    arc: null,
    after: [],
    walkPhase: 0,
    breathe: Math.random() * 6,
    isEnemy,
    aiCool: 1100,
    aiHold: 0,
    guardCool: 0,
    setCool: 0,
    aiMode: 0,
    hurtT: 0,
    stunStack: 0,
    retreatT: 0,
    chainLeft: 0,
    look: isEnemy ? foe.look : PLAYER_LOOK,
    scale: isEnemy ? foe.scale : 1
  });
  var clamp = (n, a, b) => n < a ? a : n > b ? b : n;
  var rnd = (a, b) => a + Math.random() * (b - a);
  var Fight = class {
    canvas;
    ctx;
    bg;
    sfx;
    onHud;
    onFx;
    raf = 0;
    last = 0;
    acc = 0;
    dpr = 1;
    cssW = 390;
    cssH = 844;
    z = 1;
    groundY = 540;
    parTop = 780;
    running = true;
    foeIdx = 0;
    foe = FOES[0];
    player = mk(232, 1, false, FOES[0]);
    enemy = mk(368, -1, true, FOES[0]);
    phase = "ready";
    runHp = 100;
    run = { perfect: 0, parry: 0, hits: 0, best: 0, heal: 0, score: 0, wins: 0 };
    endT = 0;
    endKind = "";
    particles = [];
    motes = [];
    hitstop = 0;
    shake = 0;
    shakeDir = 1;
    punch = 0;
    kickX = 0;
    kickY = 0;
    timeScale = 1;
    slowT = 0;
    flashSpot = null;
    flashT = 0;
    perfectT = 0;
    whiteT = 0;
    move = 0;
    stepTimer = 0;
    frameAvg = 16.7;
    lastHud = "";
    t = 0;
    bannerPhase = 0;
    comboT = 0;
    comboCount = 0;
    hurtStreak = 0;
    dprCap = 2;
    perfFrames = 0;
    perfChecked = false;
    constructor(canvas2, onHud, sfx2, onFx) {
      this.canvas = canvas2;
      this.ctx = canvas2.getContext("2d", { alpha: false });
      this.onHud = onHud;
      this.sfx = sfx2;
      this.onFx = onFx;
      for (let i = 0; i < 26; i++) {
        this.motes.push({ x: rnd(ARENA_L - 26, ARENA_R + 26), y: rnd(GROUND - 300, GROUND - 10), s: rnd(0.7, 1.9), v: rnd(5, 18), p: rnd(0, 6.28) });
      }
      this.resize();
    }
    resize() {
      const cssW = Math.max(260, Math.round(window.innerWidth || 390));
      const cssH = Math.max(360, Math.round(window.innerHeight || 844));
      const dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
      this.dpr = dpr;
      this.cssW = cssW;
      this.cssH = cssH;
      this.z = clamp(Math.min(cssW / VIEW_W, cssH / 620), 0.6, 2.4);
      this.groundY = Math.round(cssH * GROUND_FRAC);
      this.parTop = cssH - Math.max(44, 62 * this.z);
      this.canvas.width = Math.round(cssW * dpr);
      this.canvas.height = Math.round(cssH * dpr);
      this.canvas.style.width = cssW + "px";
      this.canvas.style.height = cssH + "px";
      this.bg = paintScene(cssW, cssH, this.z, this.groundY, dpr);
      this.applyArena();
      this.render();
    }
    applyArena() {
      this.arena = (this.foe && this.foe.arena) || 0;
      const t = ARENAS[this.arena];
      if (!t || !this.bg) {
        this.bgDraw = this.bg;
        return;
      }
      const c = document.createElement("canvas");
      c.width = this.bg.width;
      c.height = this.bg.height;
      const g = c.getContext("2d");
      g.drawImage(this.bg, 0, 0);
      g.globalCompositeOperation = "overlay";
      const lg = g.createLinearGradient(0, 0, 0, c.height);
      lg.addColorStop(0, t.a);
      lg.addColorStop(1, t.b);
      g.fillStyle = lg;
      g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = "multiply";
      g.fillStyle = `rgba(20,8,24,${t.dark})`;
      g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = "source-over";
      this.bgDraw = c;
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
    }
    begin() {
      if (this.phase !== "ready") return;
      this.startRun();
    }
    resetFeel() {
      this.hitstop = 0;
      this.shake = 0;
      this.punch = 0;
      this.kickX = 0;
      this.kickY = 0;
      this.timeScale = 1;
      this.slowT = 0;
      this.perfectT = 0;
      this.comboT = 0;
      this.comboCount = 0;
      this.hurtStreak = 0;
      this.flashT = 0;
      this.whiteT = 0;
      this.flashSpot = null;
      this.endT = 0;
      this.lastHud = "";
    }
    startRun() {
      this.foeIdx = 0;
      this.foe = FOES[0];
      this.run = { perfect: 0, parry: 0, hits: 0, best: 0, heal: 0, score: 0, wins: 0 };
      this.player = mk(232, 1, false, this.foe);
      this.enemy = mk(368, -1, true, this.foe);
      this.particles = [];
      this.phase = "fight";
      this.resetFeel();
      this.applyArena();
      this.sfx.ensure();
      this.sfx.swell(true);
      this.pushHud();
    }
    nextFight() {
      if (this.phase !== "won") return;
      const heal = 26;
      const before = this.player.hp;
      const keep = Math.min(100, before + heal);
      this.run.heal += keep - before;
      this.foeIdx += 1;
      this.foe = FOES[Math.min(this.foeIdx, FOES.length - 1)];
      this.player = mk(232, 1, false, this.foe);
      this.player.hp = keep;
      this.enemy = mk(368, -1, true, this.foe);
      this.particles = [];
      this.phase = "fight";
      this.resetFeel();
      this.applyArena();
      this.sfx.ensure();
      this.sfx.swell(true);
      this.pushHud();
    }
    scoreOf() {
      return this.run.wins * 1000 + Math.round(Math.max(0, this.player.hp) * 12) + this.run.perfect * 150 + this.run.parry * 120 + this.run.best * 60;
    }
    finishRun(kind) {
      this.run.score = this.scoreOf();
      this.phase = kind;
      this.endT = 0;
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
        const inRecovery = p.st === "recover" && p.combo < 3 && p.stT > p.stDur * 0.3;
        if (!canStart && !inRecovery) return;
        const counter = p.counterWin > 0;
        const idx = counter ? 3 : inRecovery ? p.combo : 0;
        p.counter = counter;
        p.combo = Math.min(3, idx + 1);
        const h = counter ? COUNTER : LIGHT[Math.min(idx, LIGHT.length - 1)];
        p.st = "windup";
        p.stT = 0;
        p.stDur = h.w;
        p.hit = h;
        p.hitDone = false;
        p.whiff = false;
        if (counter) {
          p.counterWin = 0;
          p.vx = p.face * 250;
          this.sfx.counter();
        } else {
          this.sfx.swing(1, 1);
        }
        return;
      }
      if (action === "parry") {
        if (p.st === "idle" || p.st === "walk" || p.st === "recover") {
          p.st = "block";
          p.stT = 0;
          p.stDur = 0;
          p.parryWin = 240;
          p.combo = 0;
          this.sfx.swing(0.6, 0.5);
        }
        return;
      }
      if (action === "dodge") {
        if (p.st === "idle" || p.st === "walk" || p.st === "block" || p.st === "recover") {
          const e = this.enemy;
          const d = Math.abs(e.x - p.x);
          const incoming = e.st === "windup" && e.stDur - e.stT < 240 && d < REACH + 60 || e.st === "swing" && d < REACH + 34;
          p.st = "dodge";
          p.stT = 0;
          p.stDur = incoming ? 230 : 270;
          p.invuln = 240;
          p.combo = 0;
          const dir = this.move !== 0 ? Math.sign(this.move) : -p.face;
          p.vx = dir * (incoming ? 250 : 366);
          this.dust(p.x, GROUND - 2, 7, 1);
          if (incoming) this.perfectDodge();
          else this.sfx.dodge(false);
        }
      }
    }
    release(action) {
      if (action === "parry" && this.player.st === "block") {
        this.player.st = "idle";
        this.player.parryWin = 0;
      }
    }
    perfectDodge() {
      const p = this.player;
      p.counterWin = 700;
      this.perfectT = 520;
      this.slowT = 300;
      this.timeScale = 0.42;
      this.hitstop = 55;
      this.shake = 5;
      this.punch = 0.05;
      this.whiteT = 60;
      this.sfx.dodge(true);
      for (let i = 0; i < 12; i++) {
        this.particles.push({ x: p.x + rnd(-10, 10), y: GROUND - rnd(16, 118) * S, vx: rnd(-60, 60), vy: rnd(-40, 12), life: rnd(200, 420), max: 420, size: rnd(1.4, 3), col: "#c8f4ff", grav: 90, kind: "spark" });
      }
      this.particles.push({ x: p.x, y: GROUND - 74 * S, vx: 0, vy: 0, life: 380, max: 380, size: 10, col: "#e2fbff", grav: 0, kind: "ring" });
      this.afterimages(p, 4);
      this.run.perfect += 1;
      if (this.onFx) this.onFx("perfect");
    }
    loop = (ts) => {
      if (!this.running) return;
      if (!this.last) this.last = ts;
      const raw = Math.min(64, ts - this.last);
      this.last = ts;
      this.frameAvg = this.frameAvg * 0.94 + raw * 0.06;
      if (this.frameAvg > 21 && this.dprCap > 1.05) {
        this.perfFrames += 1;
        if (this.perfFrames > 90) {
          this.perfFrames = 0;
          this.dprCap = this.dprCap > 1.6 ? 1.5 : 1;
          this.resize();
        }
      } else if (this.perfFrames > 0 && this.frameAvg < 19) {
        this.perfFrames = Math.max(0, this.perfFrames - 1);
      }
      this.acc += raw * this.timeScale;
      let guard = 0;
      while (this.acc >= 16.6667 && guard < 5) {
        this.step(16.6667);
        this.acc -= 16.6667;
        guard++;
      }
      if (this.acc > 70) this.acc = 0;
      this.render();
      this.raf = requestAnimationFrame(this.loop);
    };
    step(dt) {
      const s = dt / 1e3;
      this.t += s;
      this.bannerPhase += s * 1.4;
      if (this.slowT > 0) {
        this.slowT -= dt;
        this.timeScale = 0.36;
        if (this.slowT <= 0) this.timeScale = 1;
      }
      this.shake = Math.max(0, this.shake - dt * 0.05);
      this.punch = Math.max(0, this.punch - dt * 34e-4);
      this.kickX *= Math.max(0, 1 - dt * 0.012);
      this.kickY *= Math.max(0, 1 - dt * 0.012);
      this.flashT = Math.max(0, this.flashT - dt);
      this.whiteT = Math.max(0, this.whiteT - dt);
      this.perfectT = Math.max(0, this.perfectT - dt);
      if (this.comboT > 0) {
        this.comboT -= dt;
        if (this.comboT <= 0) this.comboCount = 0;
      }
      this.updateMotes(dt);
      if (this.hitstop > 0) {
        this.hitstop -= dt;
        this.updateParticles(dt * 0.2);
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
      if (this.endT > 0) {
        this.endT -= dt;
        if (this.endT <= 0) {
          this.finishRun(this.endKind || "lose");
          return;
        }
      }
      this.pushHud();
    }
    tickFighter(f, dt, live) {
      const s = dt / 1e3;
      f.stT += dt;
      f.invuln = Math.max(0, f.invuln - dt);
      f.flash = Math.max(0, f.flash - dt);
      f.parryWin = Math.max(0, f.parryWin - dt);
      f.counterWin = Math.max(0, f.counterWin - dt);
      if (f.hurtT > 0) {
        f.hurtT -= dt;
        if (f.hurtT <= 0) f.stunStack = 0;
      }
      f.breathe += s * 2.1;
      for (let i = f.after.length - 1; i >= 0; i--) {
        const a = f.after[i];
        a.life -= dt;
        if (a.life <= 0) f.after.splice(i, 1);
      }
      const grounded = f.st !== "dodge";
      f.x += f.vx * s;
      const drag = grounded ? 9e-4 : 4e-4;
      f.vx *= Math.max(0, 1 - drag * dt);
      if (Math.abs(f.vx) < 4) f.vx = 0;
      switch (f.st) {
        case "idle":
        case "walk": {
          if (live && !f.isEnemy) {
            const target = this.move * WALK_SPEED;
            f.vx += (target - f.vx) * Math.min(1, s * 11);
            if (this.move !== 0) {
              f.st = "walk";
              f.walkPhase += s * (Math.abs(f.vx) / WALK_SPEED) * 9;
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
            if (f.isEnemy) this.sfx.swing(f.hit && f.hit.dmg >= 15 ? 0.7 : 0.95, 1.25);
          }
          break;
        case "swing":
          if (f.stT >= f.stDur) {
            f.st = "recover";
            f.stT = 0;
            f.stDur = (f.hit ? f.hit.r : 200) + (f.hitDone ? 0 : 90);
            f.whiff = !f.hitDone;
            f.trail.length = 0;
          }
          break;
        case "recover":
          if (f.stT >= f.stDur) {
            f.st = "idle";
            f.combo = 0;
            if (f.isEnemy) {
            if (f.whiff) f.aiCool = Math.max(f.aiCool, 560);
            if (this.foe.ai.retreat > 0 && Math.random() < 0.55) f.retreatT = this.foe.ai.retreat;
          }
          }
          break;
        case "hit":
          if (f.stT >= f.stDur) f.st = "idle";
          break;
        case "stagger":
          if (f.stT >= f.stDur) f.st = "idle";
          break;
        case "block":
          if (f.stDur > 0 && f.stT >= f.stDur) {
            f.st = "idle";
            f.set = false;
          }
          break;
        case "dodge":
          if (f.stT >= f.stDur) {
            f.st = "idle";
            f.vx *= 0.2;
            this.dust(f.x, GROUND - 2, 6, 0.85);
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
      f.x = clamp(f.x, ARENA_L, ARENA_R);
      if (f.st === "walk" && Math.abs(f.vx) > 60) {
        this.stepTimer += dt;
        if (this.stepTimer > 250) {
          this.stepTimer = 0;
          this.sfx.step();
          this.dust(f.x - f.face * 10 * S, GROUND - 2, 2, 0.5);
        }
      }
      if (f.st === "idle" || f.st === "walk" || (f.set && f.st === "block")) {
        const other = f.isEnemy ? this.player : this.enemy;
        f.face = other.x >= f.x ? 1 : -1;
      }
    }
    ai(dt) {
      const e = this.enemy;
      const p = this.player;
      const A = this.foe.ai;
      if (e.st === "dead" || p.st === "dead") return;
      e.aiCool -= dt;
      e.aiHold -= dt;
      e.guardCool -= dt;
      e.setCool -= dt;
      const inStance = !!(A.set && e.set && e.st === "block");
      if (e.st !== "idle" && e.st !== "walk" && !inStance) return;
      const s = dt / 1e3;
      const dist = Math.abs(p.x - e.x);
      e.retreatT -= dt;
      if (A.set && e.st !== "block") {
        e.st = "block";
        e.stT = 0;
        e.stDur = 0;
        e.set = true;
        e.vx *= 0.5;
      }
      const setStance = !!(A.set && e.set && e.st === "block");
      if (!A.set && p.st === "windup" && p.stT < 50 && dist < REACH + 34 && e.guardCool <= 0) {
        if (Math.random() < A.block) {
          e.st = "block";
          e.stT = 0;
          e.set = !!A.set;
          e.stDur = A.set ? A.setDur : 360;
          e.guardCool = A.set ? (A.setCool || 1100) : A.guard;
          e.vx *= 0.4;
          e.hit = null;
          if (A.set) this.sfx.clang(0.45);
          return;
        }
        e.guardCool = A.guard;
      }
      const want = A.want;
      let dir = 0;
      if (e.retreatT > 0) {
        dir = -Math.sign(p.x - e.x);
      } else if (e.aiHold <= 0) {
        if (dist > want + 14) dir = Math.sign(p.x - e.x);
        else if (dist < want - 34) dir = -Math.sign(p.x - e.x) * 0.7;
      }
      if (setStance) {
        const sp = WALK_SPEED * A.walk * 0.5;
        const sd = Math.abs(dist - want) > 26 ? Math.sign(p.x - e.x) : 0;
        e.vx += (sd * sp - e.vx) * Math.min(1, s * 6);
        e.walkPhase += s * 3.2;
      } else if (dir !== 0) {
        const sp = WALK_SPEED * A.walk;
        e.vx += (dir * sp - e.vx) * Math.min(1, s * 8);
        e.st = "walk";
        e.walkPhase += s * 7.4;
      } else {
        e.st = "idle";
        e.vx *= 0.88;
      }
      const inRange = dist < REACH + 20;
      const punishRecover = p.st === "recover" && p.stT > p.stDur * 0.35 && dist < REACH + 46;
      const whiff = p.st === "recover" && p.whiff && dist < REACH + 56;
      if (A.punish && whiff) e.aiCool = Math.min(e.aiCool, 0);
      const playerHelpless = p.st === "hit" && p.stT < 140;
      const wakeUp = A.wakeUp && e.stunStack >= 2 && inRange;
      const stanceReady = !setStance || e.stT >= (A.setDur || 0);
      if (e.aiCool <= 0 && stanceReady && !playerHelpless && (inRange || punishRecover)) {
        let mv;
        if (wakeUp) mv = this.foe.moves.jab;
        else if (A.punish && whiff && this.foe.moves.punish) mv = this.foe.moves.punish;
        else if (e.chainLeft > 0) mv = this.foe.moves.light;
        else if (Math.random() < (p.st === "block" ? Math.min(0.62, A.heavy + 0.3) : A.heavy)) mv = this.foe.moves.heavy;
        else mv = this.foe.moves.light;
        e.chainLeft = Math.max(0, e.chainLeft - 1);
        e.set = false;
        e.st = "windup";
        e.stT = 0;
        e.stDur = mv.w;
        e.hit = mv;
        e.hitDone = false;
        e.whiff = false;
        e.aiCool = rnd(A.cool[0], A.cool[1]) + (this.hurtStreak >= 2 ? 420 : 0);
        this.sfx.tell(mv.dmg >= 15);
      }
    }
    separate() {
      const a = this.player;
      const b = this.enemy;
      const min = SEPARATE;
      const d = b.x - a.x;
      if (Math.abs(d) < min) {
        const push = (min - Math.abs(d)) / 2 * Math.sign(d || 1);
        a.x -= push;
        b.x += push;
        a.x = clamp(a.x, ARENA_L, ARENA_R);
        b.x = clamp(b.x, ARENA_L, ARENA_R);
      }
    }
    checkHits() {
      this.tryHit(this.player, this.enemy);
      this.tryHit(this.enemy, this.player);
    }
    tryHit(att, def) {
      if (att.st !== "swing" || att.hitDone || !att.hit) return;
      if (def.st === "dead") return;
      const reach = att.counter ? REACH + 44 : REACH;
      const ahead = (def.x - att.x) * att.face;
      if (ahead < -26 || ahead > reach) return;
      if (def.invuln > 0) return;
      att.hitDone = true;
      const contact = { x: att.x + att.face * REACH * 0.52, y: GROUND - 86 * S };
      const parried = def.st === "block" && def.parryWin > 0 && (def.x - att.x) * def.face < 0;
      if (parried) {
        this.onParry(att, def, contact);
        return;
      }
      const guarding = def.st === "block" && (def.x - att.x) * def.face < 0;
      const setGuard = guarding && !!def.set;
      const guardBreak = guarding && !setGuard && att.hit.dmg >= 15;
      const armored = !guarding && def.st === "windup" && def.hit && def.hit.armor && att.hit.dmg < 15;
      const superArmor = !guarding && !armored && def.isEnemy && this.foe.ai.superArmor && !att.counter && att.hit.dmg < 15;
      const dmg = Math.round(att.hit.dmg * (setGuard ? 0 : guardBreak ? 0.4 : guarding ? 0.18 : 1));
      if (!setGuard) def.hp = Math.max(0, def.hp - dmg);
      def.flash = 55;
      this.flashSpot = contact;
      this.flashT = 74;
      const heavy = att.hit.dmg >= 15;
      this.hitstop = att.hit.hs || (heavy ? 140 : 90);
      this.shake = heavy ? 10 : 6;
      this.shakeDir = att.face;
      this.punch = heavy ? 0.075 : 0.045;
      this.kickX = att.face * (heavy ? 10 : 5);
      this.kickY = heavy ? -4 : -2;
      if (armored) {
        this.sfx.clang(0.62);
        def.vx += att.face * att.hit.kb * 0.18;
        this.sparks(contact, 10, "#ffe3b8");
        this.dust(contact.x, GROUND - 4, 4, 0.7);
        if (def.hp <= 0) this.kill(def);
        this.pushHud();
        return;
      }
      if (setGuard) {
        // his set guard only opens to a parry: the hit rings off it and he answers
        this.sfx.clang(1.45);
        def.vx = att.face * att.hit.kb * 0.1;
        this.sparks(contact, 15, "#ffe9b0");
        this.dust(contact.x, GROUND - 4, 4, 0.6);
        if (this.onFx) this.onFx("bounce");
        if (def.isEnemy && this.foe.moves.punish && Math.abs(this.player.x - def.x) < REACH + 44) {
          const pv = this.foe.moves.punish;
          def.st = "windup";
          def.stT = 0;
          def.stDur = pv.w;
          def.hit = pv;
          def.hitDone = false;
          def.set = false;
          def.aiCool = rnd(this.foe.ai.cool[0], this.foe.ai.cool[1]);
          this.sfx.tell(true);
        }
        this.pushHud();
        return;
      }
      if (guarding) {
        this.sfx.clang(guardBreak ? 0.8 : 1.3);
        def.vx = att.face * att.hit.kb * (guardBreak ? 0.7 : 0.3);
        this.sparks(contact, guardBreak ? 16 : 9, "#ffe9b0");
        this.dust(contact.x, GROUND - 4, 4, 0.6);
        if (!guardBreak && def.isEnemy && Math.random() < (this.foe.ai.counter || 0)) {
          def.st = "block";
          def.stT = 0;
          def.stDur = 70;
          def.aiCool = 0;
          def.chainLeft = 0;
          def.guardCool = 900;
        }
        if (guardBreak) {
          def.st = "stagger";
          def.stT = 0;
          def.stDur = 280;
          def.flash = 45;
          if (def.isEnemy) def.aiCool = Math.max(def.aiCool, 240);
        }
      } else if (superArmor) {
        this.sfx.hit(heavy);
        def.vx += att.face * att.hit.kb * 0.22;
        this.sparks(contact, heavy ? 26 : 14, "#ffd9a0");
        this.dust(contact.x, GROUND - 4, 6, 0.8);
        this.comboCount += 1;
        this.run.best = Math.max(this.run.best, this.comboCount);
        this.comboT = 1400;
        this.hurtStreak = 0;
        if (def.hp <= 0) this.kill(def);
        this.pushHud();
        return;
      } else {
        this.sfx.hit(heavy);
        def.st = "hit";
        def.stT = 0;
        def.stunStack = Math.min(6, (def.stunStack || 0) + 1);
        def.hurtT = 900;
        def.stDur = (heavy ? 300 : 172) * Math.max(0.5, 1 - 0.2 * (def.stunStack - 1));
        def.vx = att.face * att.hit.kb;
        def.trail.length = 0;
        this.sparks(contact, heavy ? 26 : 14, "#ffd9a0");
        this.sparks(contact, heavy ? 9 : 4, "#c0392f");
        this.dust(contact.x, GROUND - 4, heavy ? 10 : 6, 1);
        if (def.isEnemy) {
          def.aiCool = def.stunStack >= 3 ? 0 : Math.min(def.aiCool, 420);
          if (att.counter) {
            this.comboCount += 1;
            this.run.best = Math.max(this.run.best, this.comboCount);
            this.comboT = 1600;
            if (this.onFx) this.onFx("counter", dmg);
          } else {
            this.comboCount += 1;
            this.run.best = Math.max(this.run.best, this.comboCount);
            this.comboT = 1400;
            if (this.onFx && this.comboCount >= 2) this.onFx("combo", this.comboCount);
          }
          this.hurtStreak = 0;
        } else {
          this.hurtStreak += 1;
          const A = this.foe.ai;
          if (A.chain > 0 && this.enemy.chainLeft === 0) {
            this.enemy.chainLeft = A.chain;
            this.enemy.aiCool = 30;
          } else {
            this.enemy.aiCool = 240;
          }
        }
        if (def.hp <= 0) this.kill(def);
      }
      this.pushHud();
    }
    onParry(att, def, contact) {
      this.hitstop = 130;
      this.shake = 9;
      this.punch = 0.09;
      this.kickX = -att.face * 8;
      this.slowT = 420;
      this.timeScale = 0.34;
      this.flashSpot = contact;
      this.flashT = 90;
      this.whiteT = 70;
      this.sfx.parry();
      att.st = "stagger";
      att.stT = 0;
      att.stDur = 900;
      att.vx = -att.face * 90;
      att.combo = 0;
      att.trail.length = 0;
      def.hp = Math.min(def.hpMax, def.hp + 2);
      def.counterWin = 700;
      if (att.isEnemy && (att.set || this.foe.ai.set)) {
        // a parry is the only thing that breaks the warden's set guard
        att.set = false;
        att.stDur = 1400;
        att.guardCool = 1900;
      }
      this.sparks(contact, 30, "#fff6cf");
      this.particles.push({ x: contact.x, y: contact.y, vx: 0, vy: 0, life: 320, max: 320, size: 10, col: "#fff2c4", grav: 0, kind: "ring" });
      this.run.parry += 1;
      if (this.onFx) this.onFx("parry");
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
      if (this.phase !== "fight" || this.endT > 0) return;
      if (this.player.hp <= 0) {
        this.endKind = "lose";
        this.endT = 900;
      } else if (this.enemy.hp <= 0) {
        this.run.wins += 1;
        this.endKind = this.foeIdx + 1 >= FOES.length ? "done" : "won";
        this.endT = 1000;
      }
    }
    // ---------- particles ----------
    sparks(at, n, col) {
      for (let i = 0; i < n; i++) {
        const a = rnd(-Math.PI, 0);
        const sp = rnd(110, 520) * S;
        this.particles.push({
          x: at.x,
          y: at.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 40,
          life: rnd(200, 480),
          max: 480,
          size: rnd(1.2, 2.8) * S,
          col,
          grav: 900,
          kind: "spark"
        });
      }
    }
    dust(x, y, n, pow) {
      for (let i = 0; i < n; i++) {
        this.particles.push({
          x: x + rnd(-14, 14) * S,
          y: y + rnd(-6, 2),
          vx: rnd(-80, 80) * pow,
          vy: rnd(-60, -10) * pow,
          life: rnd(280, 620),
          max: 620,
          size: rnd(3, 9) * pow * S,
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
      if (this.particles.length > 200) this.particles.splice(0, this.particles.length - 200);
    }
    updateMotes(dt) {
      const s = dt / 1e3;
      for (const m of this.motes) {
        m.p += s * 1.2;
        m.x -= m.v * s * 0.5;
        m.y += Math.sin(m.p) * 6 * s;
        if (m.x < ARENA_L - 40) {
          m.x = ARENA_R + 40;
          m.y = rnd(GROUND - 300, GROUND - 10);
        }
      }
    }
    afterimages(f, n) {
      const pose = this.poseOf(f);
      for (let i = 0; i < n; i++) {
        f.after.push({
          pose: clone(pose),
          face: f.face,
          x: f.x - f.vx * 0.0006 * (i + 1) * 26,
          a: 0.4 - i * 0.07,
          life: 280 - i * 30,
          max: 280 - i * 30
        });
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
          const k = Math.min(1, f.stT / Math.max(1, f.stDur * 0.72));
          const from = f.combo === 3 ? P.windup3 : f.combo === 2 ? P.windup2 : P.windup1;
          const heavy = f.hit && f.hit.dmg >= 15;
          pose = lerpPose(b, heavy ? P.heavyWind : from, ease(k));
          break;
        }
        case "swing": {
          const k = Math.min(1, f.stT / Math.max(1, f.stDur));
          const heavy = f.hit && f.hit.dmg >= 15;
          const from = heavy ? P.heavyWind : f.combo === 3 ? P.windup3 : f.combo === 2 ? P.windup2 : P.windup1;
          const to = heavy ? P.heavySwing : f.combo === 3 ? P.swing3 : f.combo === 2 ? P.swing2 : P.swing1;
          pose = lerpPose(from, to, ease(Math.min(1, k * 1.7)));
          break;
        }
        case "recover": {
          const k = Math.min(1, f.stT / Math.max(1, f.stDur));
          const from = f.hit && f.hit.dmg >= 15 ? P.heavySwing : f.combo === 3 ? P.swing3 : f.combo === 2 ? P.swing2 : P.swing1;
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
      const dpr = this.dpr;
      const punch = this.punch;
      const k = this.z * (1 + punch);
      const sx = this.shake > 0.2 ? rnd(-this.shake, this.shake) : 0;
      const sy = this.shake > 0.2 ? rnd(-this.shake, this.shake) * 0.6 : 0;
      const kickX = (this.shake > 0.2 ? this.kickX : 0) + sx;
      const kickY = (this.shake > 0.2 ? this.kickY : 0) + sy;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#0b0712";
      ctx.fillRect(0, 0, this.cssW, this.cssH);
      const si = 1 + punch;
      const ax = this.cssW / 2;
      const ay = this.groundY;
      const bgImg = this.bgDraw || this.bg;
      if (bgImg) ctx.drawImage(bgImg, ax - ax * si + kickX, ay - ay * si + kickY, this.cssW * si, this.cssH * si);
      const lx = this.cssW / 2 + kickX + (396 - 300) * k;
      const ly = this.groundY + kickY + 16 * k;
      const lr = 260 * k;
      const sunPool = ctx.createRadialGradient(lx, ly, 8 * k, lx, ly, lr);
      sunPool.addColorStop(0, "rgba(255,206,146,0.26)");
      sunPool.addColorStop(0.45, "rgba(255,184,116,0.10)");
      sunPool.addColorStop(1, "rgba(255,172,100,0)");
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = sunPool;
      ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
      ctx.globalCompositeOperation = "source-over";
      const ox = this.cssW / 2 + kickX - 300 * k;
      const oy = this.groundY + kickY - GROUND * k;
      ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy);
      drawBrazier(ctx, 136, this.t, 0.4);
      drawBrazier(ctx, 464, this.t, 2.3);
      for (const m of this.motes) {
        ctx.globalAlpha = 0.16 + Math.sin(m.p) * 0.07;
        ctx.fillStyle = "#ffd9a8";
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawCrowd(ctx, this.t);
      drawCastShadow(ctx, this.player.x, GROUND + 3, 34 * S, 210, 1);
      drawCastShadow(ctx, this.enemy.x, GROUND + 3, 38 * S * (this.enemy.scale || 1), 230, 1);
      drawShadow(ctx, this.player.x, GROUND + 2, 34 * S, 1);
      drawShadow(ctx, this.enemy.x, GROUND + 2, 40 * S * (this.enemy.scale || 1), 1);
      ctx.save();
      ctx.translate(this.player.x, GROUND + 2);
      ctx.scale(S, S);
      drawPlayerRing(ctx, 0, 0, this.t);
      ctx.restore();
      if (this.enemy.set && this.enemy.st === "block") {
        const sg = ctx.createRadialGradient(this.enemy.x, GROUND - 90 * S, 6, this.enemy.x, GROUND - 90 * S, 94 * S);
        sg.addColorStop(0, "rgba(255,214,120,0.24)");
        sg.addColorStop(0.55, "rgba(255,170,70,0.10)");
        sg.addColorStop(1, "rgba(255,150,60,0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(this.enemy.x, GROUND - 90 * S, 94 * S, 0, Math.PI * 2);
        ctx.fill();
      }
      const enemyFirst = this.player.st === "swing" || this.player.st === "windup";
      if (enemyFirst) {
      this.drawGroundMarks && this.drawGroundMarks(ctx);
        this.drawF(this.enemy, ctx);
        this.drawF(this.player, ctx);
      } else {
        this.drawF(this.player, ctx);
        this.drawF(this.enemy, ctx);
      }
      this.drawParticles(ctx);
      drawEmbers(ctx, this.t);
      if (this.flashT > 0 && this.flashSpot) {
        const a = this.flashT / 74;
        const g = ctx.createRadialGradient(this.flashSpot.x, this.flashSpot.y, 2, this.flashSpot.x, this.flashSpot.y, 150 * S);
        g.addColorStop(0, `rgba(255,250,235,${0.8 * a})`);
        g.addColorStop(0.34, `rgba(255,220,160,${0.3 * a})`);
        g.addColorStop(1, "rgba(255,200,140,0)");
        ctx.fillStyle = g;
        ctx.fillRect(this.flashSpot.x - 160 * S, this.flashSpot.y - 160 * S, 320 * S, 320 * S);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.drawNearTorch(ctx, this.cssW * 0.145, this.parTop - 30, this.t, 0.7);
      this.drawNearTorch(ctx, this.cssW * 0.855, this.parTop - 30, this.t, 2.9);
      this.drawScreenFx(ctx);
    }
    drawNearTorch(ctx, x, y, t, seed) {
      const fl = 0.86 + Math.sin(t * 7 + seed) * 0.1 + Math.sin(t * 11.3 + seed * 2) * 0.07;
      const g = ctx.createRadialGradient(x, y - 26, 2, x, y - 26, 78 * fl);
      g.addColorStop(0, "rgba(255,200,126,0.46)");
      g.addColorStop(0.4, "rgba(255,142,64,0.16)");
      g.addColorStop(1, "rgba(255,120,50,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y - 26, 78 * fl, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1a1119";
      ctx.fillRect(x - 3.5, y + 2, 7, Math.max(6, this.cssH - y - 2));
      ctx.beginPath();
      ctx.moveTo(x - 17, y - 4);
      ctx.lineTo(x + 17, y - 4);
      ctx.lineTo(x + 11, y + 13);
      ctx.lineTo(x - 11, y + 13);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,204,146,0.55)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x - 17, y - 4);
      ctx.lineTo(x + 17, y - 4);
      ctx.stroke();
      for (let i = 0; i < 3; i++) {
        const ph = t * (5.6 + i * 1.6) + seed + i;
        const h = (30 + Math.sin(ph) * 9) * (1 - i * 0.17);
        const w = 11 - i * 2.4;
        const sway = Math.sin(ph * 0.8) * 3.4;
        ctx.fillStyle = i === 0 ? "rgba(255,158,58,0.88)" : i === 1 ? "rgba(255,212,128,0.82)" : "rgba(255,246,214,0.92)";
        ctx.beginPath();
        ctx.moveTo(x - w + sway * 0.3, y - 4);
        ctx.quadraticCurveTo(x - w * 0.4 + sway, y - 4 - h * 0.7, x + sway, y - 4 - h);
        ctx.quadraticCurveTo(x + w * 0.4 + sway, y - 4 - h * 0.6, x + w + sway * 0.3, y - 4);
        ctx.closePath();
        ctx.fill();
      }
    }
    drawScreenFx(ctx) {
      const W2 = this.cssW;
      const H2 = this.cssH;
      if (this.whiteT > 0) {
        ctx.fillStyle = `rgba(255,252,240,${0.16 * (this.whiteT / 70)})`;
        ctx.fillRect(0, 0, W2, H2);
      }
      if (this.perfectT > 0) {
        const a = this.perfectT / 520;
        const g = ctx.createRadialGradient(W2 / 2, this.groundY - 90, 10, W2 / 2, this.groundY - 90, W2 * 0.9);
        g.addColorStop(0, `rgba(180,240,255,0)`);
        g.addColorStop(1, `rgba(120,210,255,${0.16 * a})`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W2, H2);
      }
      const php = this.player.hp / this.player.hpMax;
      if (php < 0.34 && this.phase === "fight") {
        const pulse = 0.5 + Math.sin(this.t * 4.4) * 0.5;
        const g = ctx.createRadialGradient(W2 / 2, H2 / 2, H2 * 0.24, W2 / 2, H2 / 2, H2 * 0.78);
        g.addColorStop(0, "rgba(150,20,20,0)");
        g.addColorStop(1, `rgba(150,16,16,${0.1 + 0.16 * pulse * (1 - php / 0.34)})`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W2, H2);
      }
    }
    drawGroundMarks(ctx) {
      // moonlight pool under the player, hard shadow under the enemy: light decides who is the hero
      const S2 = S;
      const pool = (f, light) => {
        const rx = (light ? 108 : 70) * S2 * (f.scale || 1);
        const ry = (light ? 15 : 11) * S2 * (f.scale || 1);
        const g2 = ctx.createRadialGradient(f.x, GROUND, 2, f.x, GROUND, rx);
        if (light) {
          g2.addColorStop(0, "rgba(255,253,240,0.60)");
          g2.addColorStop(0.45, "rgba(255,244,214,0.20)");
          g2.addColorStop(1, "rgba(255,244,214,0)");
        } else {
          g2.addColorStop(0, "rgba(10,4,12,0.62)");
          g2.addColorStop(0.6, "rgba(10,4,12,0.28)");
          g2.addColorStop(1, "rgba(10,4,12,0)");
        }
        ctx.save();
        ctx.translate(f.x, GROUND);
        ctx.scale(1, ry / rx);
        ctx.translate(-f.x, -GROUND);
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.arc(f.x, GROUND, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      if (this.player) pool(this.player, true);
      if (this.enemy) pool(this.enemy, false);
    }
    drawF(f, ctx) {
      const pose = this.poseOf(f);
      const fs = S * (f.scale || 1);
      for (const a of f.after) {
        ctx.save();
        ctx.translate(a.x, GROUND);
        ctx.scale(a.face * fs, fs);
        ctx.globalAlpha = a.a * (a.life / a.max);
        drawFighter(ctx, a.pose, GHOST_LOOK(f.look), 1, 1);
        ctx.restore();
      }
      ctx.save();
      ctx.translate(f.x, GROUND);
      ctx.scale(f.face * fs, fs);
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
        ctx.globalAlpha = Math.min(0.78, f.flash / 55);
        drawFighter(ctx, pose, FLASH_LOOK(f.look), 1, 1);
        ctx.globalAlpha = 1;
      }
      if (f.st === "windup" && f.hit) this.drawTelegraph(ctx, f, pose);
      if (f.isEnemy && f.st === "stagger") this.drawStaggerStars(ctx, pose);
      ctx.restore();
    }
    drawStaggerStars(ctx, pose) {
      const y = pose.head.y - 16;
      for (let i = 0; i < 3; i++) {
        const a = this.t * 6 + i * 2.1;
        const px = pose.head.x + Math.cos(a) * 13;
        const py = y + Math.sin(a) * 4;
        ctx.fillStyle = `rgba(255,236,170,${0.5 + 0.4 * Math.sin(a * 2)})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawTelegraph(ctx, f, pose) {
      const k = clamp(f.stT / Math.max(1, f.stDur), 0, 1);
      const tip = weaponTip(pose, f.look);
      const heavy = f.hit && f.hit.dmg >= 15;
      const col = heavy ? "255,86,58" : "255,186,92";
      const cx = pose.chest.x;
      const cy = pose.chest.y - 6;
      const a0 = Math.atan2(tip.y - cy, tip.x - cx);
      const r = Math.hypot(tip.x - cx, tip.y - cy);
      const a1 = a0 + f.face * (heavy ? 1.55 : 1.15);
      const N = 16;
      const fade = 0.16 + 0.46 * k;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.beginPath();
      for (let i = 0; i <= N; i++) {
        const a = a0 + (a1 - a0) * (i / N) * (0.3 + 0.7 * k);
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = `rgba(${col},${fade})`;
      ctx.lineWidth = 5.5 * k + 1;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.strokeStyle = `rgba(255,255,240,${fade * 0.75})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const g = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 15 + 22 * k);
      g.addColorStop(0, `rgba(255,255,235,${0.8 * k})`);
      g.addColorStop(0.35, `rgba(${col},${0.5 * k})`);
      g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 15 + 22 * k, 0, Math.PI * 2);
      ctx.fill();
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
        return { x: pt.b.x + (pt.t.x - pt.b.x) * k, y: pt.b.y + (pt.t.y - pt.b.y) * k };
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
      const cap = 1.25;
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
        const w = 0.42 * Math.pow(Math.sin(Math.PI * t), 0.6);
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
      g.addColorStop(0, `rgba(255,238,196,${0.05 * fade})`);
      g.addColorStop(0.5, `rgba(255,246,220,${0.17 * fade})`);
      g.addColorStop(1, `rgba(255,253,244,${0.45 * fade})`);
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
        ctx.lineWidth = pass === 0 ? 7 : 3;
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
      const key = `${this.phase}|${this.foeIdx}|${this.player.hp}|${this.enemy.hp}|${this.comboCount}|${this.player.counterWin > 0 ? 1 : 0}`;
      if (key === this.lastHud) return;
      this.lastHud = key;
      this.onHud({
        phase: this.phase,
        php: this.player.hp / this.player.hpMax,
        ehp: this.enemy.hp / this.enemy.hpMax,
        combo: this.comboCount,
        counter: this.player.counterWin > 0,
        foe: this.foe.name,
        round: this.foeIdx + 1,
        nextHint: (FOES[this.foeIdx + 1] && FOES[this.foeIdx + 1].hint) || "",
        rounds: FOES.length,
        hp: this.player.hp,
        score: this.run.score,
        run: { perfect: this.run.perfect, parry: this.run.parry, best: this.run.best, heal: this.run.heal, wins: this.run.wins }
      });
    }
    get averageFrameMs() {
      return this.frameAvg;
    }
    get renderedScale() {
      return this.z;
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
    /** warning cue before an enemy attack lands */
    tell(heavy = false) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = "triangle";
      const g = ctx.createGain();
      o.frequency.setValueAtTime(heavy ? 150 : 220, t);
      o.frequency.exponentialRampToValueAtTime(heavy ? 96 : 168, t + 0.16);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.linearRampToValueAtTime(heavy ? 0.13 : 0.09, t + 0.02);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.2);
      o.connect(g).connect(this.master);
      o.start(t);
      o.stop(t + 0.22);
      const { g: ng } = this.noise(0.12, heavy ? 0.16 : 0.1);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = heavy ? 420 : 780;
      bp.Q.value = 0.9;
      ng.disconnect();
      ng.connect(bp).connect(this.master);
    }
    /** air slip of a dodge; brighter and chiming when it is a perfect one */
    dodge(perfect = false) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const { g } = this.noise(perfect ? 0.3 : 0.18, perfect ? 0.4 : 0.26);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1.1;
      bp.frequency.setValueAtTime(perfect ? 900 : 700, t);
      bp.frequency.exponentialRampToValueAtTime(perfect ? 3200 : 2100, t + (perfect ? 0.26 : 0.15));
      g.disconnect();
      g.connect(bp).connect(this.master);
      if (perfect) {
        [1, 1.98, 3.02].forEach((p2, i) => {
          const o = ctx.createOscillator();
          o.type = "sine";
          o.frequency.value = 1480 * p2;
          const og = ctx.createGain();
          og.gain.setValueAtTime(0.1 / (i + 1), t + 0.02);
          og.gain.exponentialRampToValueAtTime(1e-4, t + 0.55 - i * 0.08);
          o.connect(og).connect(this.master);
          o.start(t + 0.02);
          o.stop(t + 0.6);
        });
      }
    }
    /** the heavy answer a perfect dodge or a parry unlocks */
    counter() {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      const g = ctx.createGain();
      o.frequency.setValueAtTime(520, t);
      o.frequency.exponentialRampToValueAtTime(150, t + 0.18);
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.24);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 2400;
      o.connect(g).connect(lp).connect(this.master);
      o.start(t);
      o.stop(t + 0.28);
      this.noise(0.2, 0.34);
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
  var canvas = el("canvas", "nz-canvas");
  canvas.setAttribute("aria-label", "\u0633\u0627\u062D\u0629 \u0627\u0644\u0646\u0632\u0627\u0644");
  page.appendChild(canvas);

  var hud = el("div", "nz-top");
  var mkBar = (name, side) => {
    const bar = el("div", "nz-bar");
    bar.dataset.side = side;
    const top = el("div", "nz-btop");
    const nm = el("span", "nz-name", name);
    const cmb = el("span", "nz-combo", "\u00D70");
    cmb.dataset.on = "0";
    top.append(nm, cmb);
    bar.appendChild(top);
    const track = el("div", "nz-track");
    const ghost = el("i", "nz-ghost");
    const fill = el("i", "nz-fill");
    track.append(ghost, fill);
    bar.appendChild(track);
    return { bar, nm, fill, ghost, cmb };
  };
  var meBar = mkBar("\u0627\u0646\u062A", "me");
  var foeBar = mkBar("\u062E\u0635\u0645\u0643", "foe");
  var roundChip = el("div", "nz-round", "1/3");
  hud.append(meBar.bar, roundChip, foeBar.bar);
  page.appendChild(hud);

  var tools = el("div", "nz-tools");
  var soundBtn = el("button", "nz-tool", "\u{1F50A}");
  soundBtn.type = "button";
  soundBtn.setAttribute("aria-label", "\u0627\u0644\u0635\u0648\u062A");
  var lookBtn = el("button", "nz-tool", "\u{1F3A8}");
  lookBtn.type = "button";
  lookBtn.setAttribute("aria-label", "\u0644\u0648\u062D\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646");
  tools.append(soundBtn, lookBtn);
  page.appendChild(tools);

  var fx = el("div", "nz-fx");
  page.appendChild(fx);

  var pad = el("div", "nz-pad");
  var moveGroup = el("div", "nz-group nz-movegroup");
  var actGroup = el("div", "nz-group nz-actgroup");
  var btn = (label, cls, aria) => {
    const b = el("button", cls, label);
    b.type = "button";
    b.setAttribute("aria-label", aria);
    return b;
  };
  var left = btn("\u25C0", "nz-key nz-dir", "\u0627\u062A\u062D\u0631\u0643 \u0634\u0645\u0627\u0644");
  var right = btn("\u25B6", "nz-key nz-dir", "\u0627\u062A\u062D\u0631\u0643 \u064A\u0645\u064A\u0646");
  var attack = btn("\u0636\u0631\u0628\u0629", "nz-key nz-attack", "\u0627\u0636\u0631\u0628");
  var parry = btn("\u0635\u062F", "nz-key nz-parry", "\u0635\u062F");
  var dodge = btn("\u062A\u0641\u0627\u062F\u064A", "nz-key nz-dodge", "\u062A\u0641\u0627\u062F\u064A");
  moveGroup.append(left, right);
  actGroup.append(dodge, parry, attack);
  pad.append(moveGroup, actGroup);
  page.appendChild(pad);

  var overlay = el("div", "nz-overlay");
  page.appendChild(overlay);
  root.appendChild(page);

  var sfx = new Sfx();
  var fight = new Fight(canvas, (h) => paintHud(h), sfx, (kind, val) => popFx(kind, val));
  window.__nz = { fight, sfx };

  var popTimers = [];
  function popFx(kind, val) {
    const node = el("div", "nz-pop");
    node.dataset.kind = kind;
    if (kind === "perfect") node.textContent = "\u062A\u0641\u0627\u062F\u064A \u0645\u062B\u0627\u0644\u064A";
    else if (kind === "parry") node.textContent = "\u0635\u062F\u0651 \u0645\u062B\u0627\u0644\u064A";
    else if (kind === "counter") node.textContent = "\u0636\u0631\u0628\u0629 \u0645\u0636\u0627\u062F\u0629";
    else if (kind === "combo") node.textContent = "\u00D7" + String(val);
    else if (kind === "bounce") node.textContent = "\u0635\u062F\u0647 \u062D\u062F\u064A\u062F";
    else node.textContent = String(kind);
    fx.appendChild(node);
    const t = window.setTimeout(() => {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 900);
    popTimers.push(t);
    if (popTimers.length > 12) {
      window.clearTimeout(popTimers.shift());
    }
  }
  var shownCombo = 0;
  var lastHud = null;
  function paintHud(h) {
    lastHud = h;
    meBar.fill.style.width = `${Math.max(0, h.php) * 100}%`;
    foeBar.fill.style.width = `${Math.max(0, h.ehp) * 100}%`;
    meBar.ghost.style.width = `${Math.max(0, h.php) * 100}%`;
    foeBar.ghost.style.width = `${Math.max(0, h.ehp) * 100}%`;
    meBar.fill.dataset.low = h.php < 0.34 ? "1" : "0";
    foeBar.fill.dataset.low = h.ehp < 0.34 ? "1" : "0";
    attack.dataset.counter = h.counter ? "1" : "0";
    if (h.foe) foeBar.nm.textContent = h.foe;
    roundChip.textContent = `${h.round || 1}/${h.rounds || 3}`;
    const c = h.combo || 0;
    if (c >= 2) {
      meBar.cmb.textContent = "\u00D7" + String(c);
      meBar.cmb.dataset.on = "1";
    } else {
      meBar.cmb.dataset.on = "0";
    }
    shownCombo = c;
    setPhase(h.phase);
  }
  var shown = null;
  function setPhase(phase) {
    if (phase === shown) return;
    shown = phase;
    overlay.innerHTML = "";
    overlay.dataset.on = phase === "fight" ? "0" : "1";
    pad.dataset.on = phase === "fight" ? "1" : "0";
    if (phase === "ready") {
      overlay.appendChild(el("p", "nz-ov-kicker", "\u062A\u0644\u0627\u062A \u062C\u0648\u0644\u0627\u062A"));
      overlay.appendChild(el("h1", "nz-ov-title", "\u0646\u0632\u0627\u0644"));
      overlay.appendChild(el("p", "nz-ov-text", "\u0633\u064A\u0641 \u0641\u064A \u0625\u064A\u062F\u0643 \u0648\u062A\u0644\u0627\u062A \u062E\u0635\u0648\u0645 \u0648\u0631\u0627 \u0628\u0639\u0636. \u0642\u0631\u0651\u0628\u060C \u0627\u0636\u0631\u0628 \u062A\u0644\u0627\u062A\u0629 \u0648\u0631\u0627 \u0628\u0639\u0636\u060C \u0648\u0627\u062A\u0641\u0627\u062F\u0649 \u0644\u0645\u0627 \u064A\u0634\u064A\u0644 \u0633\u0644\u0627\u062D\u0647."));
      const go = btn("\u064A\u0644\u0627 \u0628\u064A\u0646\u0627", "nz-start", "\u064A\u0644\u0627 \u0628\u064A\u0646\u0627 \u0627\u0644\u0646\u0632\u0627\u0644");
      go.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        sfx.ensure();
        fight.begin();
      });
      overlay.appendChild(go);
      overlay.appendChild(el("p", "nz-mark", "\u00A9 \u062C\u0645\u0627\u0644 \u0623\u064A\u0645\u0646"));
    } else if (phase === "won") {
      const st = lastHud || {};
      overlay.appendChild(el("p", "nz-ov-kicker", `\u062E\u0644\u0635\u062A \u0627\u0644\u062C\u0648\u0644\u0629 ${st.round || 1}`));
      overlay.appendChild(el("h2", "nz-ov-title", "\u0643\u0645\u0651\u0644"));
      overlay.appendChild(el("p", "nz-ov-text", `\u062F\u0645\u0643 ${Math.round(st.hp || 0)}. ${st.nextHint || ""}`));
      overlay.appendChild(scoreBlock(st));
      const go = btn("\u0627\u0644\u062C\u0648\u0644\u0629 \u0627\u0644\u062C\u0627\u064A\u0629", "nz-start", "\u0627\u0644\u062C\u0648\u0644\u0629 \u0627\u0644\u062C\u0627\u064A\u0629");
      go.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        sfx.ensure();
        fight.nextFight();
      });
      overlay.appendChild(go);
      overlay.appendChild(el("p", "nz-mark", "\u00A9 \u062C\u0645\u0627\u0644 \u0623\u064A\u0645\u0646"));
    } else if (phase === "done" || phase === "lose") {
      const st = lastHud || {};
      overlay.appendChild(el("p", "nz-ov-kicker", phase === "done" ? "\u062E\u0644\u0635\u062A \u0627\u0644\u062A\u0644\u0627\u062A\u0629" : "\u062E\u0633\u0631\u062A"));
      const ovTitle = el("h2", "nz-ov-title", phase === "done" ? "\u0643\u0633\u0628\u062A\u0647\u0645" : "\u0645\u0634 \u0627\u0644\u0645\u0631\u0629 \u062F\u064A");
      if (phase !== "done") ovTitle.classList.add("nz-long");
      overlay.appendChild(ovTitle);
      overlay.appendChild(el("p", "nz-ov-text", phase === "done" ? "\u062A\u0644\u0627\u062A \u062E\u0635\u0648\u0645 \u0648\u062F\u0645 \u0648\u0627\u062D\u062F. \u062C\u0631\u0651\u0628 \u062A\u062E\u0644\u0635 \u0628\u062F\u0645 \u0623\u0643\u062A\u0631." : "\u0648\u0642\u0639\u062A \u0641\u064A \u0627\u0644\u062C\u0648\u0644\u0629 " + String(st.round || 1) + ". \u0627\u0644\u0635\u062F \u0648\u0627\u0644\u062A\u0641\u0627\u062F\u0649 \u0647\u0645\u0627 \u0627\u0644\u0644\u064A \u0628\u064A\u0639\u062F\u0651\u0648\u0643."));
      overlay.appendChild(scoreBlock(st));
      const again = btn("\u0623\u0639\u062F \u0645\u0646 \u0627\u0644\u0623\u0648\u0644", "nz-start", "\u0623\u0639\u062F \u0645\u0646 \u0627\u0644\u0623\u0648\u0644");
      again.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        sfx.ensure();
        fight.startRun();
      });
      overlay.appendChild(again);
      overlay.appendChild(el("p", "nz-mark", "\u00A9 \u062C\u0645\u0627\u0644 \u0623\u064A\u0645\u0646"));
    }
  }
  function scoreBlock(st) {
    const run = st.run || {};
    const wrap = el("div", "nz-score");
    const big = el("div", "nz-score-num", String(st.score || 0));
    wrap.appendChild(big);
    const rows = [
      ["\u062C\u0648\u0644\u0627\u062A \u0643\u0633\u0628\u062A\u0647\u0627", String(run.wins || 0)],
      ["\u0623\u0637\u0648\u0644 \u0633\u0644\u0633\u0644\u0629 \u0636\u0631\u0628\u0627\u062A", String(run.best || 0)],
      ["\u062A\u0641\u0627\u062F\u064A \u0645\u062B\u0627\u0644\u064A", String(run.perfect || 0)],
      ["\u0635\u062F\u0651", String(run.parry || 0)]
    ];
    for (const [k, v] of rows) {
      const row = el("div", "nz-score-row");
      row.append(el("span", "nz-score-k", k), el("span", "nz-score-v", v));
      wrap.appendChild(row);
    }
    return wrap;
  }
  var hold = (node, down, up) => {
    let active = false;
    const start = (e) => {
      e.preventDefault();
      active = true;
      node.dataset.down = "1";
      try {
        node.setPointerCapture(e.pointerId);
      } catch (err) {
      }
      sfx.ensure();
      down();
    };
    const end = (e) => {
      if (!active) return;
      if (e && e.preventDefault) e.preventDefault();
      active = false;
      node.dataset.down = "0";
      if (up) up();
    };
    node.addEventListener("pointerdown", start);
    node.addEventListener("pointerup", end);
    node.addEventListener("pointercancel", end);
    node.addEventListener("lostpointercapture", end);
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

  var LOOKS = ["\u0645\u0631\u0633\u0648\u0645\u0629", "\u063A\u0631\u0648\u0628 \u0630\u0647\u0628\u064A", "\u0636\u062D\u0649 \u0635\u0627\u0641\u064A", "\u0644\u064A\u0644 \u0642\u0645\u0631\u064A", "\u0645\u0644\u0635\u0642"];
  var lookIdx = 4;
  try {
    const v = parseInt(localStorage.getItem("look-grade") || "0", 10);
    if (v >= 0 && v < LOOKS.length) lookIdx = v;
  } catch (e) {
  }
  function applyLook() {
    document.body.setAttribute("data-look", String(lookIdx));
    try {
      localStorage.setItem("look-grade", String(lookIdx));
    } catch (e) {
    }
  }
  lookBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    lookIdx = (lookIdx + 1) % LOOKS.length;
    applyLook();
    popFx("look", LOOKS[lookIdx]);
  });
  applyLook();

  var keys = /* @__PURE__ */ new Set();
  var keyMap = { j: "attack", k: "parry", l: "dodge", " ": "dodge" };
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
      if (e.repeat) return;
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
    resizeTimer = window.setTimeout(() => fight.resize(), 90);
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", onResize);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) sfx.setMuted(true);
    else if (soundBtn.dataset.muted !== "1") sfx.setMuted(false);
  });
  fight.start();
  setPhase("ready");
})();
