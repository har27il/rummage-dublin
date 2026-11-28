(function (root) {
  'use strict';

  // The four Vibes. Names, lines and memes are gender-neutral; the emoji "stickers"
  // change with the shopping section the Visitor picks (menswear / womenswear / both).
  var VIBES = {
    y2k: {
      name: 'Y2K Chaos Agent',
      line: 'Low battery, high aura. The flash is permanently on.',
      theme: { card: '#ff4fa3', ink: '#15101f', artFrom: '#7ee8fa', artTo: '#b8a4ff', pattern: 'sparkles', ribbon: '#d7ff27' },
      emoji: {
        menswear: ['📟', '🕶️', '💿', '⚡', '📸', '🛹'],
        womenswear: ['🦋', '📸', '💿', '✨', '💅', '📟'],
        both: ['📟', '🦋', '💿', '✨', '📸', '🕶️']
      },
      memes: ['POV: your flip phone has more aura than you', 'Flash on. Shame off.', 'Mogging the group chat in 2003 font'],
      stat: ['BATTERY', '2% 🪫']
    },
    grunge: {
      name: 'Certified Grunge Goblin',
      line: 'Your wardrobe has lore, texture and excellent headphones.',
      theme: { card: '#231d2b', ink: '#d7ff27', artFrom: '#3a3340', artTo: '#6b2d3a', pattern: 'plaid', ribbon: '#ff4fa3' },
      emoji: {
        menswear: ['🎸', '🥾', '🎧', '🖤', '⛓️', '📼'],
        womenswear: ['🖤', '🎧', '🥀', '📼', '⛓️', '🎸'],
        both: ['🎸', '🎧', '🖤', '📼', '⛓️', '🥾']
      },
      memes: ['Unc-coded since birth', "Hasn't washed the flannel. It's called lore.", 'Main character in a sad indie film'],
      stat: ['COOKED', 'medium rare']
    },
    oldmoney: {
      name: 'Old Money Cosplayer',
      line: 'Quiet flex, loud knitwear, zero notes.',
      theme: { card: '#f4ecd8', ink: '#173528', artFrom: '#1f4a37', artTo: '#3d7358', pattern: 'stripes', ribbon: '#e8c766' },
      emoji: {
        menswear: ['🎾', '⛵', '⌚', '🐎', '🥂', '🧶'],
        womenswear: ['🎾', '🦢', '🎀', '🐎', '🥂', '🧶'],
        both: ['🎾', '⛵', '🥂', '🐎', '🧶', '⌚']
      },
      memes: ['Mogging quietly. Bank account: loading…', 'Inherited the vibe, not the money', 'Linen-maxxing on a Penneys budget'],
      stat: ['TRUST FUND', 'imaginary']
    },
    streetwear: {
      name: 'Streetwear Menace',
      line: 'The graphic tee has entered the chat.',
      theme: { card: '#ff7a1a', ink: '#15101f', artFrom: '#15101f', artTo: '#2b2533', pattern: 'caution', ribbon: '#d7ff27' },
      emoji: {
        menswear: ['👟', '🧢', '🛹', '🔥', '💸', '📦'],
        womenswear: ['👟', '💸', '🔥', '🛍️', '🧢', '✨'],
        both: ['👟', '🧢', '🔥', '💸', '🛹', '📦']
      },
      memes: ['Drip-maxxing. Wallet: cooked.', 'Queued 6 hours for a tote bag', 'Resell value: priceless. Rent: due.'],
      stat: ['WALLET', 'cooked']
    }
  };

  var SECTIONS = ['menswear', 'womenswear', 'both'];
  var AURA = ['+6,700', '+67,000', '+9,001', '+1,067', '+10,000', '+∞'];

  function pick(list, random) { return list[Math.floor((random || Math.random)() * list.length)]; }

  // Everything a card needs, picked once so the screen and the shared image match.
  function cardContent(vibe, section, random) {
    var v = VIBES[vibe];
    var s = SECTIONS.indexOf(section) === -1 ? 'both' : section;
    return { vibe: vibe, name: v.name, line: v.line, theme: v.theme, emoji: v.emoji[s],
      meme: pick(v.memes, random), aura: pick(AURA, random), stat: v.stat };
  }

  // A product fits the section if it is unisex, in that section, or the Visitor picked "both".
  function fitsSection(product, section) {
    return !section || section === 'both' || product.section === 'unisex' || product.section === section;
  }

  function shuffle(items, random) {
    var out = items.slice();
    for (var i = out.length - 1; i > 0; i -= 1) {
      var j = Math.floor((random || Math.random)() * (i + 1));
      var t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }

  // Cop or Drop queue: own-Vibe pieces within budget, then cheapest own-Vibe "stretch" picks,
  // then other Vibes within budget, until there are at least 6. All filtered by section.
  function makeQueue(products, vibe, budget, section, random) {
    var pool = products.filter(function (p) { return fitsSection(p, section); });
    var ownAffordable = shuffle(pool.filter(function (p) { return p.vibe === vibe && p.price <= budget; }), random);
    var ownStretch = pool.filter(function (p) { return p.vibe === vibe && p.price > budget; })
      .sort(function (a, b) { return a.price - b.price; })
      .map(function (p) { return Object.assign({}, p, { stretch: true }); });
    var ownPicks = ownAffordable.concat(ownStretch.slice(0, Math.max(0, 6 - ownAffordable.length)));
    var fallback = shuffle(pool.filter(function (p) { return p.vibe !== vibe && p.price <= budget; }), random);
    return ownPicks.concat(fallback.slice(0, Math.max(0, 6 - ownPicks.length)));
  }

  var Vibes = { VIBES: VIBES, SECTIONS: SECTIONS, cardContent: cardContent, fitsSection: fitsSection, makeQueue: makeQueue };
  root.Vibes = Vibes;
  if (typeof module !== 'undefined') module.exports = Vibes;
}(typeof window !== 'undefined' ? window : globalThis));
