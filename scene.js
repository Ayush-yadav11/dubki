// The stepwell. Everything is drawn on one canvas, only the part on screen.
// World y = 0 is the waterline; one step of depth is PX pixels.
window.DubkiScene = (() => {
  const cv = document.getElementById('scene'), g = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PX = 1.1, FLOOR = 3500 * PX + 70, STOREY = 500 * PX;
  const TW = 180, TH = 110;
  let W = 0, H = 0, dpr = 1, tiles = [];
  let depth = 0, shown = 0, onLand = true, land = 1, anchor = .7, anchorNow = .7, clock = 0, splash = 0;

  const mix = (a, b, t) => {
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b);
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join()})`;
  };
  const SEA = [[0, '#2bb3a3'], [900, '#12809a'], [2000, '#0e4f86'], [3200, '#152c66'], [5000, '#101d4a']];
  const sea = y => {
    for (let i = 1; i < SEA.length; i++) if (y < SEA[i][0]) {
      const [a, p] = SEA[i - 1], [b, q] = SEA[i];
      return hex(p, q, Math.max(0, (y - a) / (b - a)));
    }
    return SEA[4][1];
  };
  const hex = (a, b, t) => '#' + mix(a, b, t).match(/\d+/g).map(v => (+v).toString(16).padStart(2, '0')).join('');

  // One bay of the wall: a pyramid of steps, lit from the left.
  function tile(k) {
    const c = document.createElement('canvas');
    c.width = TW * dpr; c.height = TH * dpr;
    const x = c.getContext('2d');
    x.scale(dpr, dpr);
    const w = k < 0 ? '#e9a04f' : sea(k * STOREY + 250), t = k < 0 ? 0 : Math.min(.88, .7 + k * .03);
    const col = h => mix(h, w, t);
    x.fillStyle = col('#b5653a'); x.fillRect(0, 0, TW, TH);
    const n = 7, sh = TH / n, half = TW / 2;
    for (let i = 0; i < n; i++) {
      const y = i * sh, r = (i + 1) / n * half;
      x.fillStyle = col('#f2bd72'); x.fillRect(half - r, y, r, sh);
      x.fillStyle = col('#d08a48'); x.fillRect(half, y, r, sh);
      x.fillStyle = col('#ffe0a6'); x.fillRect(half - r, y, r, 3);
      x.fillStyle = col('#e9a860'); x.fillRect(half, y, r, 3);
      x.fillStyle = col('#8f4a30'); x.fillRect(half - r, y + sh - 2.5, r * 2, 2.5);
    }
    return c;
  }

  function size() {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    tiles = []; for (let k = -1; k < 8; k++) tiles[k + 1] = tile(k);
    draw();
  }

  const arch = (x, y, w, h) => {
    g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h * .55);
    g.quadraticCurveTo(x - w / 2, y - h * .85, x, y - h);
    g.quadraticCurveTo(x + w / 2, y - h * .85, x + w / 2, y - h * .55); g.lineTo(x + w / 2, y); g.closePath();
  };

  function window_(x, y, k) {
    const w = sea(k * STOREY + 200), t = Math.min(.8, .45 + k * .05), col = h => mix(h, w, t);
    g.fillStyle = col('#ffdf9f'); g.fillRect(x - 47, y - 122, 94, 122);
    g.fillStyle = col('#c77f45'); g.fillRect(x + 34, y - 122, 13, 122);
    g.fillStyle = col('#fff0c9'); g.fillRect(x - 58, y - 132, 116, 12);
    g.fillStyle = col('#a65b38'); g.fillRect(x - 58, y, 116, 10);
    g.fillStyle = mix('#2b1238', w, .3); arch(x, y, 62, 104); g.fill();
    // A diya in each window.
    const f = still ? 0 : Math.sin(clock * 6 + x + k) * 1.5;
    const glow = g.createRadialGradient(x, y - 18, 2, x, y - 18, 60);
    glow.addColorStop(0, 'rgba(255,205,110,.85)'); glow.addColorStop(1, 'rgba(255,160,60,0)');
    g.fillStyle = glow; g.fillRect(x - 60, y - 78, 120, 90);
    g.fillStyle = '#b4472a'; g.beginPath(); g.ellipse(x, y - 7, 15, 7, 0, 0, Math.PI); g.fill(); g.fillRect(x - 15, y - 9, 30, 3);
    g.fillStyle = '#fff1b8'; g.beginPath(); g.moveTo(x - 4, y - 10); g.quadraticCurveTo(x - 5, y - 18, x + f * .4, y - 27 - f); g.quadraticCurveTo(x + 5, y - 18, x + 4, y - 10); g.fill();
  }

  function chhatri(x, y, s, c, d, l) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = c; g.fillRect(-62, -14, 124, 14);
    for (const p of [-48, -17, 14, 43]) { g.fillStyle = c; g.fillRect(p - 5, -92, 12, 80); g.fillStyle = l; g.fillRect(p - 5, -92, 4, 80); }
    g.fillStyle = d; g.fillRect(-68, -102, 136, 12);
    g.fillStyle = c; g.beginPath(); g.moveTo(-54, -102); g.bezierCurveTo(-60, -150, -22, -158, 0, -178); g.bezierCurveTo(22, -158, 60, -150, 54, -102); g.fill();
    g.fillStyle = l; g.beginPath(); g.moveTo(-54, -102); g.bezierCurveTo(-60, -150, -22, -158, 0, -178); g.bezierCurveTo(-14, -152, -34, -146, -30, -102); g.fill();
    g.fillStyle = d; g.fillRect(-2, -196, 4, 20); g.beginPath(); g.arc(0, -196, 5, 0, 7); g.fill();
    g.restore();
  }

  function parrot(x, y, s, flap) {
    g.save(); g.translate(x, y); g.scale(s, Math.abs(s));
    g.fillStyle = '#1f8f4e'; g.beginPath(); g.moveTo(-34, 6); g.quadraticCurveTo(-8, -8, 12, -4); g.quadraticCurveTo(4, 10, -34, 6); g.fill();
    g.beginPath(); g.arc(13, -5, 7, 0, 7); g.fill();
    g.fillStyle = '#0f6d3a'; g.beginPath(); g.moveTo(-6, -2); g.quadraticCurveTo(-18, -26 * flap, -28, -28 * flap); g.quadraticCurveTo(0, -20 * flap, 6, -2); g.fill();
    g.fillStyle = '#d3252f'; g.beginPath(); g.moveTo(18, -8); g.quadraticCurveTo(27, -5, 20, 1); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(15, -7, 1.8, 0, 7); g.fill();
    g.restore();
  }

  function fish(x, y, s, c, belly) {
    const w = still ? 0 : Math.sin(clock * 7 + y) * .25;
    g.save(); g.translate(x, y); g.scale(s, Math.abs(s));
    g.fillStyle = c; g.save(); g.translate(-22, 0); g.rotate(w); g.beginPath(); g.moveTo(4, 0); g.lineTo(-17, -13); g.quadraticCurveTo(-10, 0, -17, 13); g.fill(); g.restore();
    g.beginPath(); g.ellipse(0, 0, 27, 12, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(-8, -10); g.quadraticCurveTo(2, -22, 9, -9); g.fill();
    g.fillStyle = belly; g.beginPath(); g.ellipse(2, 5, 20, 5.5, 0, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(16, -3, 3.4, 0, 7); g.fill();
    g.fillStyle = '#201030'; g.beginPath(); g.arc(17, -3, 1.7, 0, 7); g.fill();
    g.restore();
  }

  function turtle(x, y, s) {
    const k = still ? 0 : Math.sin(clock * 2) * .4;
    g.save(); g.translate(x, y); g.scale(s, Math.abs(s));
    g.fillStyle = '#8fbf73';
    for (const [a, b, r] of [[20, 10, .6 + k], [-20, 10, 2.4 - k]]) { g.save(); g.translate(a, b); g.rotate(r); g.beginPath(); g.ellipse(13, 0, 16, 6, 0, 0, 7); g.fill(); g.restore(); }
    g.beginPath(); g.ellipse(43, -4, 12, 9, -.2, 0, 7); g.fill();
    g.fillStyle = '#4c6b3c'; g.beginPath(); g.ellipse(0, 6, 36, 24, 0, Math.PI, 0); g.quadraticCurveTo(0, 18, -36, 6); g.fill();
    g.strokeStyle = '#a9c76f'; g.lineWidth = 2.5; for (const p of [-16, 0, 16]) { g.beginPath(); g.moveTo(p, 9); g.lineTo(p * .7, -14); g.stroke(); }
    g.fillStyle = '#1d1230'; g.beginPath(); g.arc(47, -6, 2, 0, 7); g.fill();
    g.restore();
  }

  // Head points along -y. Upright on the ledge, turned over in the water.
  function diver(x, y, turn, s) {
    const k = still ? .3 : Math.sin(clock * (onLand ? 2 : 8));
    const skin = '#a9683c', dark = '#83492a', kick = onLand ? 1.5 : k * 10;
    g.save(); g.translate(x, y); g.rotate(turn); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
    const limb = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[2], p[3], p[4], p[5]); g.stroke(); };
    limb(dark, 11, 7, 24, 10 + kick * .5, 44, 9 + kick, 63);
    limb(skin, 11, -7, 24, -10 - kick * .5, 44, -9 - kick, 63);
    limb(dark, 10, 9 + kick, 63, 11 + kick, 67, 15 + kick, 68);
    limb(skin, 10, -9 - kick, 63, -11 - kick, 67, -15 - kick, 68);
    limb(dark, 9, 13, -14, 25, -34, 9, -64);
    g.fillStyle = skin; g.beginPath(); g.moveTo(-16, -17); g.quadraticCurveTo(0, -24, 16, -17); g.quadraticCurveTo(15, 6, 13, 22); g.lineTo(-13, 22); g.quadraticCurveTo(-15, 6, -16, -17); g.fill();
    g.fillStyle = dark; g.beginPath(); g.moveTo(16, -17); g.quadraticCurveTo(15, 6, 13, 22); g.lineTo(5, 22); g.quadraticCurveTo(10, 2, 8, -20); g.fill();
    g.fillStyle = '#d3145f'; g.beginPath(); g.moveTo(-14, 12); g.lineTo(14, 12); g.lineTo(17, 36); g.lineTo(3, 36); g.lineTo(0, 28); g.lineTo(-3, 36); g.lineTo(-17, 36); g.fill();
    g.fillStyle = '#f7b32b'; g.fillRect(-14.5, 11, 29, 5);
    limb(skin, 9, -13, -14, -25, -34, -6, -64);
    g.fillStyle = skin; g.beginPath(); g.ellipse(0, -36, 15.5, 16.5, 0, 0, 7); g.fill();
    g.fillStyle = '#24121c'; g.beginPath(); g.moveTo(-16, -36); g.bezierCurveTo(-20, -62, 20, -62, 16, -36); g.quadraticCurveTo(12, -46, 3, -45); g.quadraticCurveTo(-8, -49, -16, -36); g.fill();
    g.strokeStyle = '#d3145f'; g.lineWidth = 3; g.beginPath(); g.moveTo(-15, -37); g.lineTo(15, -37); g.stroke();
    for (const e of [-6.5, 6.5]) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(e, -36, 6, 5, 0, 0, 7); g.fill(); g.strokeStyle = '#d3145f'; g.lineWidth = 2.2; g.stroke(); g.fillStyle = '#24121c'; g.beginPath(); g.arc(e, -36.5, 2.2, 0, 7); g.fill(); }
    g.strokeStyle = '#5a2417'; g.lineWidth = 2; g.beginPath(); g.arc(0, -29, 4.5, .3, 2.84); g.stroke();
    g.restore();
  }

  function pearl(x, y) {
    const glow = g.createRadialGradient(x, y - 40, 5, x, y - 40, 210);
    glow.addColorStop(0, 'rgba(255,235,250,.9)'); glow.addColorStop(1, 'rgba(255,200,240,0)');
    g.fillStyle = glow; g.fillRect(x - 210, y - 250, 420, 420);
    g.fillStyle = '#e98fb0'; g.beginPath(); g.moveTo(x - 74, y - 22);
    for (let i = 0; i < 6; i++) g.quadraticCurveTo(x - 62 + i * 25, y - 118 + Math.abs(i - 2.5) * 20, x - 49 + i * 25, y - 66 + Math.abs(i - 2) * 15);
    g.lineTo(x + 74, y - 22); g.fill();
    g.fillStyle = '#b8557f'; g.beginPath(); g.ellipse(x, y - 14, 80, 24, 0, 0, 7); g.fill();
    g.fillStyle = '#ffd3e2'; g.beginPath(); g.ellipse(x, y - 20, 68, 15, 0, 0, 7); g.fill();
    const p = g.createRadialGradient(x - 10, y - 50, 3, x, y - 38, 29);
    p.addColorStop(0, '#fff'); p.addColorStop(.6, '#fdeef6'); p.addColorStop(1, '#cfa6dc');
    g.fillStyle = p; g.beginPath(); g.arc(x, y - 38, 27, 0, 7); g.fill();
  }

  function draw() {
    if (!W) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cx = W / 2, top = shown * PX - H * anchorNow;
    const Y = y => y - top;
    // Sky, sun and the far rim.
    if (top < 0) {
      const s = g.createLinearGradient(0, Y(-H * .7), 0, Y(0));
      s.addColorStop(0, '#fbd79a'); s.addColorStop(.6, '#f9b27a'); s.addColorStop(1, '#f08a6c');
      g.fillStyle = s; g.fillRect(0, 0, W, Math.max(0, Y(0)));
      g.fillStyle = '#fff0c4'; g.beginPath(); g.arc(cx, Y(-175), Math.min(150, W * .3), 0, 7); g.fill();
      const far = Math.max(150, W * .3);
      chhatri(cx - far * .92, Y(-128), .62, '#e58c66', '#d17558', '#f3a679');
      chhatri(cx + far * .92, Y(-128), .62, '#e58c66', '#d17558', '#f3a679');
      g.fillStyle = '#dd8060'; g.fillRect(0, Y(-132), W, 24);
      g.fillStyle = '#c96c50'; for (let x = cx % 34 - 34; x < W; x += 34) { arch(x + 17, Y(-108), 20, 18); g.fill(); }
      const t0 = Y(-110);
      for (let x = (cx - TW / 2) % TW - TW; x < W; x += TW) g.drawImage(tiles[0], x, t0, TW, TH);
      g.fillStyle = '#ffe0a6'; g.fillRect(0, t0, W, 7); g.fillStyle = '#9b5134'; g.fillRect(0, t0 + 7, W, 4);
      if (W > 760) for (const d of [-1, 1]) { chhatri(cx + d * W * .41, Y(-104), 1.35, '#c4633f', '#9b452e', '#ee9f5f'); }
      const f = still ? .8 : Math.sin(clock * 9);
      parrot(cx - W * .3 + (still ? 0 : Math.sin(clock * .4) * 20), Y(-H * .3 - 40), .8, f);
      parrot(cx - W * .3 - 46, Y(-H * .3 - 12), .6, -f);
    }
    // Under water, storey by storey.
    const wy = Math.max(0, Y(0));
    if (top + H > 0) {
      for (let k = Math.max(0, Math.floor(top / STOREY)); k * STOREY < top + H && k < 8; k++) {
        const y0 = k * STOREY, yEnd = Math.min(FLOOR, y0 + STOREY);
        g.save(); g.beginPath(); g.rect(0, Y(y0), W, yEnd - y0); g.clip();
        for (let r = 0; r < 5; r++) {
          const y = y0 + r * TH; if (y > top + H || y + TH < top) continue;
          for (let x = (cx - (r % 2 ? TW : TW / 2)) % TW - TW; x < W; x += TW) g.drawImage(tiles[k + 1], x, Y(y), TW, TH + .5);
        }
        g.restore();
        for (const d of W > 1000 ? [-2, -1, 1, 2] : [-1, 1]) window_(cx + d * Math.max(118, Math.min(270, W * .33)), Y(y0 + 330), k);
        if (k) {
          const c = sea(y0), t = Math.min(.7, .3 + k * .05);
          g.fillStyle = mix('#ffe9bd', c, t); g.fillRect(0, Y(y0) - 13, W, 26);
          g.fillStyle = mix('#8f4a30', c, t); g.fillRect(0, Y(y0) + 13, W, 6);
          g.fillStyle = mix('#5a2032', c, t * .3); g.font = '700 17px "Baloo 2",sans-serif'; g.textAlign = 'center';
          g.fillText((y0 / PX).toLocaleString('en-IN'), cx, Y(y0) + 7);
        }
      }
      if (Y(FLOOR) < H) {
        g.fillStyle = '#251c56'; g.fillRect(0, Y(FLOOR), W, H);
        g.fillStyle = '#3f3278'; g.beginPath(); g.moveTo(0, Y(FLOOR) + 14); for (let x = 0; x <= W; x += 60) g.quadraticCurveTo(x + 30, Y(FLOOR) - 20, x + 60, Y(FLOOR) + 8); g.lineTo(W, H + 50); g.lineTo(0, H + 50); g.fill();
        pearl(cx, Y(FLOOR) + 6);
      }
      // Sunlight near the surface.
      if (top < 700) {
        g.fillStyle = 'rgba(215,255,225,.13)';
        for (const o of [-.34, -.08, .2]) { const x = cx + o * W; g.beginPath(); g.moveTo(x, wy); g.lineTo(x + 70, wy); g.lineTo(x + 10, Y(620)); g.lineTo(x - 190, Y(620)); g.fill(); }
      }
      // Fish, each keeping to its own depth.
      for (let i = 0; i < 17; i++) {
        const y = 130 + i * 222, sy = Y(y); if (sy < -40 || sy > H + 40) continue;
        const dir = i % 2 ? 1 : -1, span = W + 160, p = ((i * 397 + (still ? 0 : clock * (16 + i % 4 * 7))) % span) - 80, x = dir > 0 ? p : W - p;
        if (i % 6 === 3) turtle(x, sy, dir * .9);
        else fish(x, sy + Math.sin(clock + i) * 6, dir * (.8 + i % 3 * .2), ['#f2762e', '#f7b32b', '#e5508b', '#d7e3ec'][i % 4], ['#ffd29a', '#fff0b8', '#ffc3da', '#ffffff'][i % 4]);
      }
      if (top < 0) {
        g.fillStyle = 'rgba(236,255,240,.75)'; g.beginPath(); g.moveTo(0, wy);
        for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, wy + Math.sin(x * .03 + clock * 1.6) * 3);
        g.lineTo(W + 20, wy + 7); g.lineTo(0, wy + 7); g.fill();
      }
    }
    // The diver, and the ledge he jumps from.
    const s = Math.max(.8, Math.min(1.25, H / 720));
    if (top < 0) {
      g.fillStyle = '#ffd694'; g.fillRect(cx - 74, Y(-34), 148, 12);
      g.fillStyle = '#b8683d'; g.fillRect(cx - 74, Y(-22), 148, 9);
      g.fillStyle = '#d58c4b'; g.fillRect(cx - 50, Y(-13), 100, 34); g.fillStyle = '#a65a38'; g.fillRect(cx + 14, Y(-13), 36, 34);
    }
    if (land > .02) {
      const a = 1 - land, hop = Math.sin(a * Math.PI) * 60;
      diver(cx, Y(-34 - 70 * s) - hop + a * 100, a * Math.PI, s);
    } else diver(cx, Y(shown * PX) + (still ? 0 : Math.sin(clock * 1.7) * 5), Math.PI + (still ? 0 : Math.sin(clock * 1.2) * .08), s * .92);
    if (splash > 0) {
      g.fillStyle = `rgba(240,255,250,${splash})`;
      for (let i = 0; i < 12; i++) { const a = -Math.PI * (i + .5) / 12, r = (1 - splash) * 110; g.beginPath(); g.arc(cx + Math.cos(a) * r, Y(0) + Math.sin(a) * r * 1.1 + (1 - splash) ** 2 * 60, 6 * splash + 1, 0, 7); g.fill(); }
    }
    if (land < .02 && !still) {
      g.strokeStyle = 'rgba(235,255,255,.8)'; g.lineWidth = 2;
      for (let i = 0; i < 9; i++) { const q = (clock * .5 + i / 9) % 1, by = shown * PX - 20 - q * 230; if (by < 0) continue; g.beginPath(); g.arc(cx + Math.sin(i * 5 + q * 5) * 24, Y(by), 2 + i % 3 * 2, 0, 7); g.stroke(); }
    }
  }

  let last = 0;
  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    advance(dt); draw();
    requestAnimationFrame(tick);
  }
  function advance(dt) {
    clock += dt;
    const e = 1 - Math.exp(-dt * 2.6), was = land;
    shown += (depth - shown) * e; anchorNow += (anchor - anchorNow) * e;
    land += onLand ? (1 - land) * e * 2 : -Math.min(land, dt * 1.7);
    if (was > .3 && land <= .3 && !onLand) splash = 1;
    splash = Math.max(0, splash - dt * 1.3);
  }
  function settle() { shown = depth; anchorNow = anchor; land = onLand ? 1 : 0; draw(); }

  addEventListener('resize', size);
  size();
  document.fonts?.ready.then(draw);
  if (!still) requestAnimationFrame(tick);
  return {
    home() { onLand = true; depth = 0; anchor = H < 560 ? .66 : .7; if (still) settle(); },
    dive(steps, where) { onLand = false; depth = steps; anchor = where; if (still) settle(); },
    settle, step(dt) { advance(dt); draw(); }
  };
})();
