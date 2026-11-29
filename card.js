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

  // Biggest font size at which the text, wrapped, fits its box.
  function fitCaption(ctx, text, bw, bh) {
    for (var size = 90; size > 16; size -= 2) {
      ctx.font = size + 'px ' + DISPLAY;
      var lines = wrap(ctx, text, bw);
      var widest = Math.max.apply(null, lines.map(function (l) { return ctx.measureText(l).width; }));
      if (lines.length * size * 1.08 <= bh && widest <= bw) return size;
    }
    return 16;
  }

  function captionText(text, style) { return style === 'impact' ? String(text).toUpperCase() : String(text); }

  // Draws one caption at a given size, centred in its box (optionally rotated).
  function caption(ctx, text, bx, by, bw, bh, style, rot, size) {
    text = captionText(text, style);
    ctx.font = size + 'px ' + DISPLAY;
    var lines = wrap(ctx, text, bw);
    ctx.save();
    ctx.translate(bx + bw / 2, by + bh / 2);
    ctx.rotate((rot || 0) * Math.PI / 180);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    var top = -(lines.length - 1) * size * 1.08 / 2;
    lines.forEach(function (l, i) {
      var ly = top + i * size * 1.08;
      if (style === 'impact') {
        ctx.lineWidth = Math.max(4, size / 6); ctx.strokeStyle = '#000'; ctx.strokeText(l, 0, ly);
        ctx.fillStyle = '#fff';
      } else {
        ctx.fillStyle = '#000';
      }
      ctx.fillText(l, 0, ly);
    });
    ctx.restore();
  }

  // The Vibe's meme: template cropped to fill the panel (like a meme post), or with fit 'contain'
  // shown whole with white caption bands. Captions on top.
  // Caption boxes are fractions of the panel; all captions in one meme share a font size.
  function drawMeme(ctx, card, img, x, y, w, h) {
    ctx.fillStyle = INK; ctx.fillRect(x + 16, y + 16, w, h);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, w, h);
    var ix = x + 4, iy = y + 4, iw = w - 8, ih = h - 8;
    if (img) {
      if (card.meme.fit === 'contain') {
        // Whole image centred, white bands above and below for the captions.
        var cs = Math.min(iw / img.width, ih / img.height);
        ctx.drawImage(img, ix + (iw - img.width * cs) / 2, iy + (ih - img.height * cs) / 2, img.width * cs, img.height * cs);
      } else {
        var s = Math.max(iw / img.width, ih / img.height);
        var sw = iw / s, sh = ih / s;
        ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, ix, iy, iw, ih);
      }
      var boxes = card.meme.boxes.map(function (b) { return [ix + b[0] * iw, iy + b[1] * ih, b[2] * iw, b[3] * ih, b[4], b[5], b[6]]; });
      var size = Math.min.apply(null, boxes.map(function (b) { return fitCaption(ctx, captionText(b[4], b[5]), b[2], b[3]); }));
      boxes.forEach(function (b) { caption(ctx, b[4], b[0], b[1], b[2], b[3], b[5], b[6], size); });
    }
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

  // Loads the web fonts and the meme template (same origin, so the canvas can still be
  // exported), then draws. Resolves with the canvas.
  function render(canvas, card, opts) {
    var base = (opts && opts.assetBase) || 'assets/memes/';
    return Promise.all([fontsReady(), loadImage(base + card.meme.img + '.jpg')]).then(function (r) {
      return draw(canvas, card, r[1], opts);
    });
  }

  root.VibeCard = { render: render, W: W, H: H };
}(typeof window !== 'undefined' ? window : globalThis));
