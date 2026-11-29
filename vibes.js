(function (root) {
  'use strict';

  // The four Vibes. Names, memes and callouts are gender-neutral; the shopping section the
  // Visitor picks (menswear / womenswear / both) only filters Cop or Drop.
  // Memes are Oct–Nov 2026 formats (researched on Know Your Meme, Nov 2026); images in assets/memes/.
  // Each callout slot has two options so friends comparing cards don't all get the same lines.
  var VIBES = {
    y2k: {
      name: 'Y2K Chaos Agent',
      line: 'Low battery, high aura.',
      theme: { card: '#ff4fa3', ink: '#15101f' },
      // Memes (2026 formats). kind 'gta': a "Lucia will appreciate this" GTA 6 mission pop-up;
      // 'chic': the "Kinda chic" text trend on a Y2K digicam shot; 'image': a picture from assets/memes/ with the
      // caption in white bands above/below (never over faces). fit 'contain' shows the whole picture.
      memes: [
        { kind: 'gta', title: 'CHARGE YOUR PHONE', reward: 'Your camera roll will appreciate this', desc: 'Take 400 photos of the same fit on 2% battery' },
        { kind: 'chic', text: 'kinda chic to buy a 2005 digicam off DoneDeal just for the flash', stamp: "'03 11 29" }
      ],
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
      memes: [
        { kind: 'gta', title: 'TOUCH GRASS', reward: 'Your one hoodie will appreciate this', desc: 'Walk home in the rain on purpose. Villain arc.' },
        { kind: 'image', img: 'in-this-town', fit: 'contain', top: 'in this town everybody goes out partying except me', bottom: "(it's 9pm and I'm on the Losercore playlist)" }
      ],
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
      memes: [
        { kind: 'gta', title: 'GET A LITTLE TREAT', reward: 'Your bank will NOT appreciate this', desc: 'Buy a €5 oat latte and call it self-care' },
        { kind: 'image', img: 'gucci-morty', fit: 'contain', top: '€12 in the bank', bottom: 'immeasurable aura' }
      ],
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
      memes: [
        { kind: 'gta', title: 'COP THE DROP', reward: 'Your rent will NOT appreciate this', desc: 'Queue 6 hours on Drury Street for a tote bag' },
        { kind: 'image', img: 'not-me-nan', top: "me checking the 'Jordans' your cousin got on holiday:", bottom: "you're blatantly just not Jordans" }
      ],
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

  // Everything a card needs, picked once so the screen and the shared image match.
  function cardContent(products, vibe, section, random) {
    var v = VIBES[vibe];
    var callouts = Object.keys(v.callouts).map(function (label) { return [label, pick(v.callouts[label], random)]; });
    return { vibe: vibe, name: v.name, line: v.line, theme: v.theme, callouts: callouts,
      aura: pick(AURA, random), stat: v.stat, meme: pick(v.memes, random) };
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
