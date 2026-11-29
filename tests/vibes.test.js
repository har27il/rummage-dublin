const test = require('node:test');
const assert = require('node:assert/strict');
const products = require('../data/products.json');
const Vibes = require('../vibes.js');

const vibes = Object.keys(Vibes.VIBES);
const budgets = [20, 50, Infinity];

test('every product has a section', () => {
  for (const p of products) assert.ok(['menswear', 'womenswear', 'unisex'].includes(p.section), p.id);
});

test('menswear and womenswear never see the other section', () => {
  for (const vibe of vibes) for (const budget of budgets) {
    for (const p of Vibes.makeQueue(products, vibe, budget, 'menswear')) assert.notEqual(p.section, 'womenswear', `${vibe} ${budget} ${p.id}`);
    for (const p of Vibes.makeQueue(products, vibe, budget, 'womenswear')) assert.notEqual(p.section, 'menswear', `${vibe} ${budget} ${p.id}`);
  }
});

test('Cop or Drop always has at least 6 pieces, with no repeats', () => {
  for (const vibe of vibes) for (const budget of budgets) for (const section of Vibes.SECTIONS) {
    const queue = Vibes.makeQueue(products, vibe, budget, section);
    assert.ok(queue.length >= 6, `${vibe} ${budget} ${section}: ${queue.length}`);
    assert.equal(new Set(queue.map((p) => p.id)).size, queue.length);
  }
});

test('every meme is complete (and its picture exists), plus 4 callouts', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  for (const vibe of vibes) for (const section of Vibes.SECTIONS) {
    const card = Vibes.cardContent(products, vibe, section);
    const m = card.meme;
    assert.ok(['gta', 'chic', 'image'].includes(m.kind), `${vibe} ${m.kind}`);
    if (m.kind === 'image') assert.ok(fs.existsSync(path.join(__dirname, '..', 'assets', 'memes', m.img + '.jpg')), m.img);
    if (m.kind === 'gta') assert.ok(m.title && m.reward && m.desc);
    if (m.kind === 'image') assert.ok(m.top);
    if (m.kind === 'chic') assert.ok(m.text && m.stamp);
    assert.deepEqual(card.callouts.map(([label]) => label), ['Toxic trait', 'Roman Empire', 'Red flag', 'Most likely to']);
    assert.ok(card.aura && card.stat.length === 2);
  }
});

test('all 8 memes are complete', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  for (const vibe of vibes) {
    assert.equal(Vibes.VIBES[vibe].memes.length, 2);
    for (const m of Vibes.VIBES[vibe].memes) {
      if (m.kind === 'image') assert.ok(fs.existsSync(path.join(__dirname, '..', 'assets', 'memes', m.img + '.jpg')), m.img);
      else if (m.kind === 'gta') assert.ok(m.title && m.reward && m.desc, vibe);
      else { assert.equal(m.kind, 'chic'); assert.ok(m.text && m.stamp); }
    }
  }
});

test('an unknown section falls back to everything', () => {
  assert.equal(Vibes.makeQueue(products, 'y2k', Infinity, 'nonsense').length, Vibes.makeQueue(products, 'y2k', Infinity, 'both').length);
});
