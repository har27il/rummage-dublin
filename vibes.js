(function (root) {
  'use strict';

  // The four Vibes. Names and callouts are gender-neutral; the starter-pack pieces and
  // filler emoji follow the shopping section the Visitor picks (menswear / womenswear / both).
  // Each callout slot has two options so friends comparing cards don't all get the same lines.
  var VIBES = {
    y2k: {
      name: 'Y2K Chaos Agent',
      line: 'Low battery, high aura.',
      theme: { card: '#ff4fa3', ink: '#15101f' },
      filler: { menswear: ['📟', '🕶️', '💿', '📸'], womenswear: ['🦋', '📸', '💿', '💅'], both: ['📟', '🦋', '💿', '📸'] },
      callouts: {
        'Toxic trait': ['thinks 2% battery is plenty for a night out', 'takes 400 photos, posts zero'],
        'Roman Empire': ['that Snapchat streak you lost in 2019', 'the Bebo era you were too young for'],
        'Red flag': ['14,000 photos. 13,800 are screenshots.', 'voice notes longer than a podcast'],
        'Most likely to': ['film a TikTok rant because the Luas is late', 'turn the group chat into a photo dump']
      },
      stat: ['DELULU', 'professional']
    },
    grunge: {
      name: 'Certified Grunge Goblin',
      line: 'Your wardrobe has lore.',
      theme: { card: '#231d2b', ink: '#d7ff27' },
      filler: { menswear: ['🎸', '🥾', '🎧', '📼'], womenswear: ['🖤', '🎧', '🥀', '📼'], both: ['🎸', '🎧', '🖤', '📼'] },
      callouts: {
        'Toxic trait': ['says "I\'m not even hungry", then demolishes a 2am spice bag', 'replies to texts 3 business days later'],
        'Roman Empire': ["a gig at Whelan's you won't stop talking about", 'the band you liked before they got famous'],
        'Red flag': ['headphones in, no music playing', 'owns one hoodie. Emotionally.'],
        'Most likely to': ['walk home in the rain on purpose. Villain arc.', 'say "it\'s grand" when it is not grand']
      },
      stat: ['COOKED', 'medium rare']
    },
    oldmoney: {
      name: 'Old Money Cosplayer',
      line: 'Quiet flex, loud knitwear.',
      theme: { card: '#f4ecd8', ink: '#173528' },
      filler: { menswear: ['🎾', '⛵', '⌚', '🥂'], womenswear: ['🎾', '🦢', '🎀', '🥂'], both: ['🎾', '⛵', '🥂', '🧶'] },
      callouts: {
        'Toxic trait': ['calls a €5 oat latte "a little treat". Daily.', 'says "notions" about everyone else\'s notions'],
        'Roman Empire': ['the Shelbourne afternoon tea you went to once', 'a holiday in Kinsale three summers ago'],
        'Red flag': ['a signature scent and €12 in the bank', 'owns a quarter-zip for every mood'],
        'Most likely to': ['take up tennis just for the outfit', 'send a strongly worded email to the council']
      },
      stat: ['TRUST FUND', 'imaginary']
    },
    streetwear: {
      name: 'Streetwear Menace',
      line: 'The graphic tee has entered the chat.',
      theme: { card: '#ff7a1a', ink: '#15101f' },
      filler: { menswear: ['👟', '🧢', '🛹', '📦'], womenswear: ['👟', '🛍️', '🧢', '✨'], both: ['👟', '🧢', '🛹', '💸'] },
      callouts: {
        'Toxic trait': ["won't walk in the rain if the kicks are new", 'checks resell prices before buying lunch'],
        'Roman Empire': ['the drop you missed by 4 seconds', 'the Air Forces you creased in 2021'],
        'Red flag': ['the trainer boxes take up more room than the bed', 'calls a €3 tote "a statement piece"'],
        'Most likely to': ['queue 6 hours on Drury Street', 'refuse to sit down in new jeans']
      },
      stat: ['WALLET', 'cooked']
    }
  };

  var SECTIONS = ['menswear', 'womenswear', 'both'];
  var AURA = ['+6,700', '+67,000', '+9,001', '+1,067', '+10,000', '+∞'];

  function rand(random) { return (random || Math.random)(); }
  function pick(list, random) { return list[Math.floor(rand(random) * list.length)]; }
  function normalSection(section) { return SECTIONS.indexOf(section) === -1 ? 'both' : section; }

  // A product fits the section if it is unisex, in that section, or the Visitor picked "both".
  function fitsSection(product, section) {
    section = normalSection(section);
    return section === 'both' || product.section === 'unisex' || product.section === section;
  }

  function shuffle(items, random) {
    var out = items.slice();
    for (var i = out.length - 1; i > 0; i -= 1) {
      var j = Math.floor(rand(random) * (i + 1));
      var t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }

  // Up to 4 starter-pack pieces: real own-Vibe products for the section, then emoji filler.
  function starterPack(products, vibe, section, random) {
    section = normalSection(section);
    var pieces = shuffle(products.filter(function (p) { return p.vibe === vibe && fitsSection(p, section); }), random)
      .slice(0, 4).map(function (p) { return { product: p }; });
    var filler = VIBES[vibe].filler[section];
    for (var i = 0; pieces.length < 4; i += 1) pieces.push({ emoji: filler[i % filler.length] });
    return pieces;
  }

  // Everything a card needs, picked once so the screen and the shared image match.
  function cardContent(products, vibe, section, random) {
    var v = VIBES[vibe];
    var callouts = Object.keys(v.callouts).map(function (label) { return [label, pick(v.callouts[label], random)]; });
    return { vibe: vibe, name: v.name, line: v.line, theme: v.theme, callouts: callouts,
      aura: pick(AURA, random), stat: v.stat, pack: starterPack(products, vibe, section, random) };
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

  var Vibes = { VIBES: VIBES, SECTIONS: SECTIONS, cardContent: cardContent, starterPack: starterPack, fitsSection: fitsSection, makeQueue: makeQueue };
  root.Vibes = Vibes;
  if (typeof module !== 'undefined') module.exports = Vibes;
}(typeof window !== 'undefined' ? window : globalThis));
