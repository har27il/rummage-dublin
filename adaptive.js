(function (root) {
  'use strict';

  var vibes = ['grunge', 'y2k', 'streetwear', 'oldmoney'];
  var budgetQuestion = ["What's your budget? Are you cheap?", [["â‚¬20. I'm literally cheap ðŸ§", 'budget20'], ['â‚¬50. Mid-range menace', 'budget50'], ["Money isn't real. I have aura", 'budgetâˆž']]];

  function question(text, answers, level) {
    return { text: text, answers: answers.map(function (label, index) {
      return [label, vibes[index]];
    }), level: level };
  }

  var levelOne = [
    question('Be honest. Are you unemployed?', ['Unemployed and thriving ðŸ’€', 'Student. Broke. Delulu.', "I resell on Vinted, I'm basically a CEO", 'Employed. Quietly judging everyone'], 1),
    question('Your screen time last week wasâ€¦', ['9 hours a day. Doom scrolling is cardio', '6-7 hours ðŸ¤· (6-7!!)', "I don't check. I AM the algorithm", '2 hours. I touch grass, unc'], 1),
    question('Pick your last crash-out:', ['Missed the last Luas home', 'Someone wore my fit first ðŸ˜¤', 'WiFi died mid-game', 'Barista spelt my name wrong. Again.'], 1),
    question('Your aura right now is:', ['-1000. Villain arc loading', '+1000. Main character, obviously', 'Locked in. Fresh drip only', 'Quiet luxury. Unbothered'], 1)
  ];

  var levelTwo = [
    question('Spice bag or chicken fillet roll?', ['Spice bag at 2am, no regrets', "Both. I'm delulu and hungry", 'Chicken fillet roll, Centra royalty', 'Brunch board in Ranelagh, actually'], 2),
    question("It's lashing rain (again). Your move?", ['Docs on, puddles fear me', 'Fluffy pink coat. Ruined. Worth it', 'Puffer jacket, hood up, locked in', 'Waxed jacket and a flask of tea â˜•'], 2),
    question('The Luas is late. You:', ['Walk. Villain arc.', 'Film a TikTok rant about it', 'Lime scooter, no cap', 'Taxi. Obviously.'], 2),
    question('Pick your Irish mammy phrase:', ['"Wear a coat, you\'ll get your death"', '"Is THAT what you\'re wearing out?"', '"There\'s food at home"', '"Don\'t be getting notions"'], 2),
    question('Your Irish dancing era:', ['Quit after one feis. Rebel.', 'Riverdance in my bedroom, iconic', 'Only at weddings after 11pm', 'Watched from the balcony, as one does'], 2),
    question('Tayto or King?', ['King. I\'m a rebel', "Whatever's pink for the aesthetic", "Whatever the Spar has, I'm not picky", 'Tayto cheese and onion. It\'s heritage ðŸ‡®ðŸ‡ª'], 2),
    question('Your county GAA jersey isâ€¦', ['Vintage, faded, 1990s', 'Cropped and styled with a mini skirt', 'Worn with Air Forces daily', 'Framed. On the wall.'], 2),
    question('Pick a Dublin side quest:', ["Gig at Whelan's", 'Grafton Street photo dump ðŸ“¸', 'Sneaker hunt on Drury Street', 'Afternoon tea at the Shelbourne'], 2),
    question("Someone says 'it's grand'. They mean:", ['It is absolutely not grand', 'Slay, actually', 'Chill, no stress', 'A strongly worded email is coming'], 2)
  ];

  var levelThree = [
    question('Your Debs entrance is:', ['Combat boots through the side door', 'Pink limo, camera already rolling', 'Fresh runners, entrance timed perfectly', 'Driver waits outside. Naturally.'], 3),
    question('Penneys haul, one item survives:', ['Band tee with mysterious stains', 'Fuzzy bag, obviously iconic', 'Three-pack socks and a hoodie', 'Linen shirt, receipts filed'], 3),
    question('GAA club disco photo gets posted. You:', ['Delete the evidence immediately', 'Comment "serving" fourteen times', 'Tag the whole group chat', 'Request it be taken down politely'], 3),
    question('Leaving Cert study break means:', ['Stare at the wall dramatically', 'Rearrange highlighters by vibe', 'Twenty push-ups, then back in', 'Tea tray and a colour-coded plan'], 3),
    question('Aldi middle aisle has you:', ['Buying a chainsaw for the plot', 'Trying every glittery gadget', 'Grabbing trainers and a speaker', 'Considering the cashmere throws'], 3),
    question("Your cousin's 21st dress code is 'smart casual'.", ['Black denim and mild rebellion', 'Sparkles, heels, no explanation', 'Clean trainers, perfect overshirt', 'Blazer pressed before breakfast'], 3),
    question("Supermac's order after a long day:", ['Taco fries, extra chaos', 'Chicken tenders and a milkshake', 'Snack box, efficiently demolished', 'Grilled chicken, sparkling water'], 3),
    question('Irish weather app says four seasons today. You:', ['Wear layers and accept defeat', 'Plan four outfit changes', 'Puffer, cap, ready for anything', 'Trench coat, umbrella, composure'], 3)
  ];

  function askedQuestions(history) {
    return history.reduce(function (asked, entry) {
      if (entry && typeof entry.question === 'string') asked[entry.question] = true;
      return asked;
    }, {});
  }

  function scores(history) {
    return history.reduce(function (result, entry) {
      if (entry && vibes.indexOf(entry.value) !== -1) result[entry.value] += 1;
      return result;
    }, { grunge: 0, y2k: 0, streetwear: 0, oldmoney: 0 });
  }

  function pick(pool, asked, history) {
    var choices = pool.filter(function (item) { return !asked[item.text]; });
    if (!choices.length) return null;

    // Every option maps cleanly to a Vibe; shuffle tied candidates so the quiz stays fresh.
    var currentScores = scores(history);
    choices.sort(function (a, b) {
      var aSpread = a.answers.reduce(function (total, answer) { return total + currentScores[answer[1]]; }, 0);
      var bSpread = b.answers.reduce(function (total, answer) { return total + currentScores[answer[1]]; }, 0);
      return bSpread - aSpread || Math.random() - 0.5;
    });
    return choices[Math.floor(Math.random() * choices.length)];
  }

  function asTuple(item) {
    return [item.text, item.answers.map(function (answer) { return [answer[0], answer[1]]; })];
  }

  var roasts = {
    grunge: ['Chaos with excellent boots.', 'Respectfully, the villain arc fits.', 'Dramatic, but make it iconic.'],
    y2k: ['Main-character behaviour detected.', 'Cute chaos. Own it.', 'The camera roll is thriving.'],
    streetwear: ['Locked in. The fit agrees.', 'Clean choice. No notes.', 'Aura secured, apparently.'],
    oldmoney: ['Tasteful menace. Expected.', 'Quietly expensive energy.', 'Notions detected, respectfully.'],
    budget20: ['Budget warrior behaviour.', 'Cheap, but spiritually rich.', 'Penneys CFO energy.'],
    budget50: ['Mid-range menace confirmed.', 'A sensible little splurge.', 'Balanced chaos. Respect.'],
    'budgetâˆž': ['Aura has no price tag.', 'Financial consequences later.', 'The card is trembling.']
  };

  function roast(label, value, history) {
    var lines = roasts[value] || ['Interesting. Say more.'];
    var prior = Array.isArray(history) ? history.slice(0, -1) : [];
    if (value === 'grunge' && prior.some(function (entry) { return entry.value === 'budget20'; })) {
      return 'Cheap and chaotic? Respect.';
    }
    return lines[Math.floor(Math.random() * lines.length)];
  }

  var Adaptive = {
    nextQuestion: function (history) {
      history = Array.isArray(history) ? history : [];
      if (history.length >= 5) return null;
      if (history.length === 1) return [budgetQuestion[0], budgetQuestion[1].map(function (answer) { return [answer[0], answer[1]]; })];

      var pool = history.length === 0 ? levelOne : history.length === 2 ? levelTwo : levelThree;
      var selected = pick(pool, askedQuestions(history), history);
      return selected ? asTuple(selected) : null;
    },
    roast: roast
  };

  root.Adaptive = Adaptive;
  if (typeof module !== 'undefined') module.exports = Adaptive;
}(typeof window !== 'undefined' ? window : globalThis));
