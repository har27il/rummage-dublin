(function (root) {
  'use strict';

  // Draws a 1080×1920 (Instagram story) Vibe card: a "starter pack" of relatable items with
  // joke labels, the Vibe name, four "this is so me" callouts and aura stats.
  // Only text and emoji are drawn, so the canvas can always be exported for Share / Save.
  var W = 1080, H = 1920, PAD = 64;
  var INK = '#15101f';
  var EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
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


  function drawPack(ctx, card, x, y, w, h) {
    // White meme panel with the classic "starter pack" title.
    ctx.fillStyle = INK; ctx.fillRect(x + 16, y + 16, w, h);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, w, h);
    ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.strokeRect(x, y, w, h);

    var title = (card.name + ' starter pack').toUpperCase();
    var ts = fitSize(ctx, title, DISPLAY, w - 60, 52, 34);
    ctx.font = ts + 'px ' + DISPLAY;
    var tl = wrap(ctx, title, w - 60);
    ctx.fillStyle = INK; ctx.textAlign = 'center';
    tl.forEach(function (l, i) { ctx.fillText(l, x + w / 2, y + 30 + ts + i * ts * 1.05); });
    ctx.textAlign = 'left';
    var gy = y + 40 + tl.length * ts * 1.05 + 20;

    // 2×2 grid of items, each slightly tilted like cut-outs.
    var gap = 28, cw = (w - gap * 3) / 2, chh = (y + h - gy - gap) / 2 - gap / 2;
    var imgH = chh - 74;
    var tilts = [-2.5, 2, 1.5, -2];
    card.pack.forEach(function (piece, i) {
      var cx = x + gap + (i % 2) * (cw + gap);
      var cy = gy + Math.floor(i / 2) * (chh + gap);
      ctx.save();
      ctx.translate(cx + cw / 2, cy + chh / 2);
      ctx.rotate(tilts[i] * Math.PI / 180);
      ctx.translate(-cw / 2, -chh / 2);
      // Sticker tile: big emoji on paper, joke label underneath.
      ctx.fillStyle = '#f6f1e7'; ctx.fillRect(0, 0, cw, imgH);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = Math.round(imgH * 0.62) + 'px ' + EMOJI_FONT;
      ctx.fillText(piece.emoji, cw / 2, imgH / 2 + 8);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeRect(0, 0, cw, imgH);
      ctx.fillStyle = INK; ctx.font = '500 27px ' + MONO;
      wrap(ctx, piece.label, cw - 4).slice(0, 2).forEach(function (l, j) { ctx.fillText(l, 2, imgH + 34 + j * 32); });
      ctx.restore();
    });
  }

  function draw(canvas, card, opts) {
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

    // Starter pack
    var packY = 132, packH = 800;
    drawPack(ctx, card, PAD, packY, W - PAD * 2 - 16, packH);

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

  // Loads the web fonts, then draws. Resolves with the canvas.
  function render(canvas, card, opts) {
    return fontsReady().then(function () { return draw(canvas, card, opts); });
  }

  root.VibeCard = { render: render, W: W, H: H };
}(typeof window !== 'undefined' ? window : globalThis));
