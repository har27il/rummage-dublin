(function (root) {
  'use strict';

  // Draws a 1080×1920 (Instagram story) Vibe card: a captioned meme for the Vibe, the Vibe name,
  // four "this is so me" callouts and aura stats.
  var W = 1080, H = 1920, PAD = 64;
  var INK = '#15101f';
  var DISPLAY = '"Archivo Black", Impact, sans-serif';
  var MONO = '"DM Mono", ui-monospace, monospace';

  function wrap(ctx, text, maxWidth) {
    var words = String(text).split(/\s+/), lines = [], line = '';
    words.forEach(function (word) {
      var test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; } else { line = test; }
    });
    if (line) lines.push(line);
    return lines;
  }

  // Largest font size (≤ max) at which the widest single word fits, so words never split.
  function fitSize(ctx, text, family, maxWidth, max, min) {
    var words = String(text).split(/\s+/);
    for (var size = max; size > (min || 30); size -= 2) {
      ctx.font = size + 'px ' + family;
      if (words.every(function (w) { return ctx.measureText(w).width <= maxWidth; })) return size;
    }
    return min || 30;
  }


  function loadImage(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  // A white caption band (modern meme layout): black text, sized to fit. Returns its height.
  function band(ctx, text, x, y, w, maxH, measureOnly) {
    var size = 58, lines;
    for (; size > 24; size -= 2) {
      ctx.font = size + 'px ' + DISPLAY;
      lines = wrap(ctx, text, w - 48);
      if (lines.length <= 3 && lines.length * size * 1.12 + 40 <= maxH) break;
    }
    var bh = lines.length * size * 1.12 + 40;
    if (!measureOnly) {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, w, bh);
      ctx.fillStyle = '#000'; ctx.font = size + 'px ' + DISPLAY; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      lines.forEach(function (l, i) { ctx.fillText(l, x + 24, y + 20 + i * size * 1.12); });
      ctx.textBaseline = 'alphabetic';
    }
    return bh;
  }

  // Picture in a box: cropped to fill it, or whole and centred on white ('contain').
  function picture(ctx, img, x, y, w, h, fit) {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, w, h);
    if (!img) return;
    if (fit === 'contain') {
      var cs = Math.min(w / img.width, h / img.height);
      ctx.drawImage(img, x + (w - img.width * cs) / 2, y + (h - img.height * cs) / 2, img.width * cs, img.height * cs);
    } else {
      var s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s;
      ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
    }
  }

  // "Lucia will appreciate this": a GTA 6-style mission pop-up over a map, drawn from scratch.
  function gta(ctx, m, x, y, w, h) {
    var g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#7fd1c7'); g.addColorStop(1, '#3f7fd8');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3;
    for (var i = -h; i < w; i += 90) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i + h * 0.6, y + h); ctx.stroke(); }
    for (var j = 60; j < h; j += 110) { ctx.beginPath(); ctx.moveTo(x, y + j); ctx.lineTo(x + w, y + j + 40); ctx.stroke(); }
    ctx.fillStyle = 'rgba(244,226,170,.9)'; ctx.beginPath(); ctx.ellipse(x + w * 0.82, y + h * 0.18, 170, 90, -0.4, 0, Math.PI * 2); ctx.fill();

    var bx = x + 40, bw = w - 80, pad = 34;
    ctx.font = '62px ' + DISPLAY; var titleLines = wrap(ctx, m.title, bw - pad * 2 - 110);
    ctx.font = '40px ' + MONO; var rewardLines = wrap(ctx, m.reward, bw - pad * 2 - 56);
    ctx.font = '40px ' + MONO; var descLines = wrap(ctx, m.desc, bw - pad * 2);
    var bh = pad + Math.max(96, titleLines.length * 66) + 56 + rewardLines.length * 50 + 24 + descLines.length * 52 + pad;
    var by = y + (h - bh) / 2;
    ctx.fillStyle = 'rgba(28,36,92,.94)'; ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#8fa6ff'; ctx.lineWidth = 4; ctx.strokeRect(bx, by, bw, bh);
    // portrait chip
    ctx.fillStyle = '#ff4fa3'; ctx.fillRect(bx + pad, by + pad, 92, 92);
    ctx.fillStyle = '#fff'; ctx.font = '60px ' + DISPLAY; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('♥', bx + pad + 46, by + pad + 50);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#ffffff'; ctx.font = '62px ' + DISPLAY;
    titleLines.forEach(function (l, i) { ctx.fillText(l, bx + pad + 116, by + pad + 64 + i * 66); });
    var ty = by + pad + Math.max(96, titleLines.length * 66) + 56;
    ctx.fillStyle = '#ff5fa8'; ctx.font = '44px ' + DISPLAY; ctx.fillText('+♥', bx + pad, ty + 4);
    ctx.fillStyle = '#ffffff'; ctx.font = '40px ' + MONO;
    rewardLines.forEach(function (l, i) { ctx.fillText(l, bx + pad + 78, ty + i * 50); });
    ty += rewardLines.length * 50 + 24;
    ctx.fillStyle = '#dfe5ff';
    descLines.forEach(function (l, i) { ctx.fillText(l, bx + pad, ty + i * 52); });
  }

  // "Kinda chic": big pastel text on a Y2K flash-photo backdrop with an orange digicam date stamp.
  function chic(ctx, m, x, y, w, h) {
    var g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#ffb3dd'); g.addColorStop(0.5, '#c9b8ff'); g.addColorStop(1, '#8fe3ff');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    // flash glare
    var r = ctx.createRadialGradient(x + w * 0.72, y + h * 0.28, 10, x + w * 0.72, y + h * 0.28, w * 0.55);
    r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.25, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = r; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    [[0.1, 0.12, 70], [0.88, 0.62, 54], [0.16, 0.8, 46], [0.55, 0.08, 40], [0.9, 0.9, 64]].forEach(function (p) {
      ctx.font = p[2] + 'px ' + DISPLAY; ctx.fillText('✦', x + p[0] * w, y + p[1] * h);
    });
    // the text, as the trend posts it: big, centred, pastel with a soft shadow
    var text = m.text.toUpperCase(), size = 96, lines;
    for (; size > 40; size -= 2) {
      ctx.font = size + 'px ' + DISPLAY; lines = wrap(ctx, text, w - 120);
      if (lines.length * size * 1.05 <= h - 200) break;
    }
    var top = y + h / 2 - (lines.length - 1) * size * 1.05 / 2;
    ctx.font = size + 'px ' + DISPLAY;
    lines.forEach(function (l, i) {
      ctx.fillStyle = 'rgba(60,20,90,.35)'; ctx.fillText(l, x + w / 2 + 5, top + i * size * 1.05 + 6);
      ctx.fillStyle = '#ffffff'; ctx.fillText(l, x + w / 2, top + i * size * 1.05);
    });
    // digicam date stamp
    ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.font = '500 54px ' + MONO; ctx.fillStyle = '#ff8a1e';
    ctx.shadowColor = 'rgba(255,120,0,.8)'; ctx.shadowBlur = 12;
    ctx.fillText(m.stamp, x + w - 40, y + h - 40);
    ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; ctx.textAlign = 'left';
  }

  // The Vibe's meme, inside the framed panel.
  function drawMeme(ctx, card, img, x, y, w, h) {
    var m = card.meme;
    ctx.fillStyle = INK; ctx.fillRect(x + 16, y + 16, w, h);
    var ix = x + 4, iy = y + 4, iw = w - 8, ih = h - 8;
    ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip();
    if (m.kind === 'gta') gta(ctx, m, ix, iy, iw, ih);
    else if (m.kind === 'chic') chic(ctx, m, ix, iy, iw, ih);
    else {
      var th = m.top ? band(ctx, m.top, ix, iy, iw, 230, true) : 0;
      var bh = m.bottom ? band(ctx, m.bottom, ix, iy, iw, 170, true) : 0;
      picture(ctx, img, ix, iy + th, iw, ih - th - bh, m.fit);
      if (m.top) band(ctx, m.top, ix, iy, iw, 230);
      if (m.bottom) band(ctx, m.bottom, ix, iy + ih - bh, iw, 170);
    }
    ctx.restore();
    ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.strokeRect(x, y, w, h);
  }

  function draw(canvas, card, img, opts) {
    opts = opts || {};
    var t = card.theme;
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = t.card; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = t.ink; ctx.lineWidth = 16; ctx.strokeRect(8, 8, W - 16, H - 16);

    // Header
    ctx.fillStyle = t.ink; ctx.font = '500 32px ' + MONO;
    ctx.fillText('RUMMAGE DUBLIN™', PAD, 96);
    ctx.textAlign = 'right'; ctx.fillText('VIBE RECEIPT', W - PAD, 96); ctx.textAlign = 'left';

    // Meme
    var packY = 132, packH = 800;
    drawMeme(ctx, card, img, PAD, packY, W - PAD * 2 - 16, packH);

    // Vibe name
    var y = packY + packH + 130;
    var nameText = card.name.toUpperCase();
    // Biggest size where no word splits and the name takes at most 2 lines.
    var size = fitSize(ctx, nameText, DISPLAY, W - PAD * 2, 120, 60), nameLines;
    for (; size > 60; size -= 2) {
      ctx.font = size + 'px ' + DISPLAY;
      nameLines = wrap(ctx, nameText, W - PAD * 2);
      if (nameLines.length <= 2) break;
    }
    ctx.font = size + 'px ' + DISPLAY; ctx.fillStyle = t.ink;
    nameLines = wrap(ctx, nameText, W - PAD * 2);
    nameLines.forEach(function (l, i) { ctx.fillText(l, PAD, y + i * size * 0.92); });
    y += (nameLines.length - 1) * size * 0.92 + 70;

    // Callouts: bold label, then the line, wrapped
    card.callouts.forEach(function (c) {
      ctx.font = '500 37px ' + MONO;
      var label = c[0].toUpperCase() + ':';
      var lw = ctx.measureText(label + ' ').width;
      ctx.fillText(label, PAD, y);
      ctx.font = '37px ' + MONO;
      var lines = wrap(ctx, c[1], W - PAD * 2 - lw);
      lines.forEach(function (l, i) { ctx.fillText(l, PAD + lw, y + i * 48); });
      y += lines.length * 48 + 26;
    });

    // Stat chips
    y += 10;
    function chip(x, label, value) {
      ctx.font = '500 30px ' + MONO;
      var text = label + ': ' + value;
      var w = ctx.measureText(text).width + 48;
      ctx.fillStyle = INK; ctx.fillRect(x + 7, y + 7, w, 68);
      ctx.fillStyle = '#d7ff27'; ctx.fillRect(x, y, w, 68);
      ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.strokeRect(x, y, w, 68);
      ctx.fillStyle = INK; ctx.fillText(text, x + 24, y + 45);
      return x + w + 26;
    }
    var nx = chip(PAD, 'AURA', card.aura);
    ctx.font = '500 30px ' + MONO;
    if (nx + ctx.measureText(card.stat[0] + ': ' + card.stat[1]).width + 48 > W - PAD) { y += 92; nx = PAD; }
    chip(nx, card.stat[0], card.stat[1]);

    // Footer
    ctx.fillStyle = t.ink; ctx.font = '500 28px ' + MONO;
    ctx.fillText('find yours → ' + (opts.url || 'Rummage Dublin'), PAD, H - 56);
    return canvas;
  }

  function fontsReady() {
    if (typeof document === 'undefined' || !document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load('80px "Archivo Black"'),
      document.fonts.load('30px "DM Mono"'),
      document.fonts.load('500 30px "DM Mono"')
    ]).catch(function () {});
  }

  // Loads the web fonts and the meme picture if any (same origin, so the canvas can still be
  // exported), then draws. Resolves with the canvas.
  function render(canvas, card, opts) {
    var base = (opts && opts.assetBase) || 'assets/memes/';
    var img = card.meme.img ? loadImage(base + card.meme.img + '.jpg') : Promise.resolve(null);
    return Promise.all([fontsReady(), img]).then(function (r) {
      return draw(canvas, card, r[1], opts);
    });
  }

  root.VibeCard = { render: render, W: W, H: H };
}(typeof window !== 'undefined' ? window : globalThis));
