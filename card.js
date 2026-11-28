(function (root) {
  'use strict';

  // Draws a 1080×1920 (Instagram story) Vibe card onto a canvas.
  // Only fonts and emoji are drawn (no external images), so the canvas never gets
  // "tainted" and can always be exported for Share / Save.
  var W = 1080, H = 1920;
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
  function fitSize(ctx, text, family, maxWidth, max) {
    var size = max;
    var words = String(text).split(/\s+/);
    while (size > 40) {
      ctx.font = size + 'px ' + family;
      if (words.every(function (w) { return ctx.measureText(w).width <= maxWidth; })) return size;
      size -= 4;
    }
    return size;
  }

  function pattern(ctx, kind, x, y, w, h, ink) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    if (kind === 'sparkles') {
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.font = '64px ' + DISPLAY;
      [[0.08, 0.12], [0.86, 0.1], [0.5, 0.06], [0.12, 0.62], [0.9, 0.55], [0.6, 0.9], [0.3, 0.38], [0.75, 0.33]].forEach(function (p, i) {
        ctx.font = (i % 2 ? 48 : 80) + 'px ' + DISPLAY;
        ctx.fillText('✦', x + p[0] * w, y + p[1] * h);
      });
    } else if (kind === 'plaid') {
      ctx.globalAlpha = 0.28;
      for (var i = -2; i < 12; i += 1) {
        ctx.fillStyle = i % 2 ? '#ff4fa3' : '#000';
        ctx.fillRect(x + i * 110, y, 36, h);
        ctx.fillRect(x, y + i * 110, w, 36);
      }
    } else if (kind === 'stripes') {
      ctx.fillStyle = 'rgba(244,236,216,.12)';
      for (var s = 0; s < w; s += 90) ctx.fillRect(x + s, y, 45, h);
    } else if (kind === 'caution') {
      ctx.translate(x, y + h - 120);
      ctx.fillStyle = '#d7ff27'; ctx.fillRect(0, 0, w, 90);
      ctx.fillStyle = ink;
      for (var c = -100; c < w + 100; c += 120) {
        ctx.beginPath(); ctx.moveTo(c, 0); ctx.lineTo(c + 60, 0); ctx.lineTo(c + 10, 90); ctx.lineTo(c - 50, 90); ctx.fill();
      }
    }
    ctx.restore();
  }

  function draw(canvas, card, opts) {
    opts = opts || {};
    var t = card.theme;
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    ctx.textBaseline = 'alphabetic';

    // Card background + frame
    ctx.fillStyle = t.card; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = t.ink; ctx.lineWidth = 16; ctx.strokeRect(8, 8, W - 16, H - 16);

    // Header
    ctx.fillStyle = t.ink;
    ctx.font = '500 34px ' + MONO;
    ctx.fillText('RUMMAGE DUBLIN™', 64, 104);
    ctx.textAlign = 'right'; ctx.fillText('VIBE RECEIPT', W - 64, 104); ctx.textAlign = 'left';

    // Art panel with offset shadow
    var ax = 64, ay = 150, aw = W - 128, ah = 860;
    ctx.fillStyle = t.ink; ctx.fillRect(ax + 18, ay + 18, aw, ah);
    var g = ctx.createLinearGradient(ax, ay, ax + aw, ay + ah);
    g.addColorStop(0, t.artFrom); g.addColorStop(1, t.artTo);
    ctx.fillStyle = g; ctx.fillRect(ax, ay, aw, ah);
    pattern(ctx, t.pattern, ax, ay, aw, ah, t.ink);
    ctx.lineWidth = 8; ctx.strokeStyle = t.ink; ctx.strokeRect(ax, ay, aw, ah);

    // Emoji stickers: one hero plus five around it
    var spots = [
      [0.5, 0.47, 330, -6], [0.17, 0.2, 170, -14], [0.83, 0.19, 160, 12],
      [0.15, 0.74, 150, 10], [0.85, 0.72, 170, -10], [0.52, 0.12, 110, 8]
    ];
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    card.emoji.forEach(function (e, i) {
      var s = spots[i]; if (!s) return;
      ctx.save();
      ctx.translate(ax + s[0] * aw, ay + s[1] * ah);
      ctx.rotate(s[3] * Math.PI / 180);
      ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 12; ctx.shadowBlur = 0;
      ctx.font = s[2] + 'px ' + EMOJI_FONT;
      ctx.fillText(e, 0, 0);
      ctx.restore();
    });
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

    // Meme ribbon across the bottom of the art panel
    ctx.save();
    ctx.translate(W / 2, ay + ah - 40);
    ctx.rotate(-3 * Math.PI / 180);
    ctx.font = '50px ' + DISPLAY;
    var memeLines = wrap(ctx, card.meme.toUpperCase(), 820);
    var rh = 40 + memeLines.length * 60;
    ctx.fillStyle = '#15101f'; ctx.fillRect(-450 + 12, -rh / 2 + 12, 900, rh);
    ctx.fillStyle = t.ribbon; ctx.fillRect(-450, -rh / 2, 900, rh);
    ctx.lineWidth = 6; ctx.strokeStyle = '#15101f'; ctx.strokeRect(-450, -rh / 2, 900, rh);
    ctx.fillStyle = '#15101f'; ctx.textAlign = 'center';
    memeLines.forEach(function (l, i) { ctx.fillText(l, 0, -rh / 2 + 70 + i * 60); });
    ctx.restore();

    // Vibe name, sized so no word splits
    var y = ay + ah + 150;
    var nameText = card.name.toUpperCase();
    var size = fitSize(ctx, nameText, DISPLAY, W - 128, 150);
    ctx.font = size + 'px ' + DISPLAY; ctx.fillStyle = t.ink;
    var nameLines = wrap(ctx, nameText, W - 128);
    nameLines.forEach(function (l, i) { ctx.fillText(l, 64, y + i * size * 0.92); });
    y += (nameLines.length - 1) * size * 0.92 + 80;

    // One-liner
    ctx.font = '38px ' + MONO;
    wrap(ctx, card.line, W - 128).forEach(function (l, i) { ctx.fillText(l, 64, y + i * 52); y = y; });
    y += wrap(ctx, card.line, W - 128).length * 52 + 40;

    // Stat chips
    function chip(x, label, value) {
      ctx.font = '500 30px ' + MONO;
      var text = label + ': ' + value;
      var w = ctx.measureText(text).width + 56;
      ctx.fillStyle = '#15101f'; ctx.fillRect(x + 8, y + 8, w, 76);
      ctx.fillStyle = '#fffaf0'; ctx.fillRect(x, y, w, 76);
      ctx.lineWidth = 5; ctx.strokeStyle = '#15101f'; ctx.strokeRect(x, y, w, 76);
      ctx.fillStyle = '#15101f'; ctx.fillText(text, x + 28, y + 50);
      return x + w + 28;
    }
    var nx = chip(64, 'AURA', card.aura);
    ctx.font = '500 30px ' + MONO;
    var secondW = ctx.measureText(card.stat[0] + ': ' + card.stat[1]).width + 56;
    if (nx + secondW > W - 64) { y += 104; nx = 64; }
    chip(nx, card.stat[0], card.stat[1]);

    // Footer
    ctx.fillStyle = t.ink;
    ctx.font = '500 30px ' + MONO;
    ctx.fillText('100% SECOND-HAND CERTIFIED', 64, H - 112);
    ctx.fillText('find yours → ' + (opts.url || 'Rummage Dublin'), 64, H - 66);
    return canvas;
  }

  // Load the web fonts before drawing so the card doesn't fall back to system fonts.
  function ready() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load('80px "Archivo Black"'),
      document.fonts.load('30px "DM Mono"'),
      document.fonts.load('500 30px "DM Mono"')
    ]).catch(function () {});
  }

  root.VibeCard = { draw: draw, ready: ready, W: W, H: H };
}(typeof window !== 'undefined' ? window : globalThis));
