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

test('card has a 4-piece starter pack from the right Vibe and section, plus 4 callouts', () => {
  for (const vibe of vibes) for (const section of Vibes.SECTIONS) {
    const card = Vibes.cardContent(products, vibe, section);
    assert.equal(card.pack.length, 4);
    for (const piece of card.pack) {
      if (piece.product) {
        assert.equal(piece.product.vibe, vibe);
        assert.ok(Vibes.fitsSection(piece.product, section));
      } else {
        assert.ok(piece.emoji);
      }
    }
    assert.deepEqual(card.callouts.map(([label]) => label), ['Toxic trait', 'Roman Empire', 'Red flag', 'Most likely to']);
    assert.ok(card.aura && card.stat.length === 2);
  }
});

test('an unknown section falls back to everything', () => {
  assert.equal(Vibes.makeQueue(products, 'y2k', Infinity, 'nonsense').length, Vibes.makeQueue(products, 'y2k', Infinity, 'both').length);
});
