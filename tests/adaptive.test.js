const test = require('node:test');
const assert = require('node:assert/strict');
const Adaptive = require('../adaptive.js');

const budget = "What's your budget? Are you cheap?";

function answerQuestion(history, value) {
  const next = Adaptive.nextQuestion(history);
  history.push({ question: next[0], value: value || next[1][0][1] });
  return next;
}

test('asks five questions then stops', () => {
  const history = [];
  for (let index = 0; index < 5; index += 1) answerQuestion(history);
  assert.equal(Adaptive.nextQuestion(history), null);
});

test('always puts the budget question second and only once', () => {
  for (let run = 0; run < 50; run += 1) {
    const history = [];
    const questions = [];
    for (let index = 0; index < 5; index += 1) questions.push(answerQuestion(history)[0]);
    assert.equal(questions[1], budget);
    assert.equal(questions.filter((text) => text === budget).length, 1);
  }
});

test('never repeats a question across random runs', () => {
  for (let run = 0; run < 50; run += 1) {
    const history = [];
    const questions = [];
    for (let index = 0; index < 5; index += 1) questions.push(answerQuestion(history)[0]);
    assert.equal(new Set(questions).size, 5);
  }
});

test('escalates after two grunge answers', () => {
  const history = [];
  answerQuestion(history, 'grunge');
  answerQuestion(history, 'budget20');
  const third = answerQuestion(history, 'grunge');
  const fourth = answerQuestion(history, 'grunge');
  const fifth = Adaptive.nextQuestion(history);
  assert.notEqual(third[0], budget);
  assert.notEqual(fourth[0], budget);
  assert.notEqual(fifth[0], budget);
});

test('roasts are brief and non-empty for every answer value', () => {
  ['grunge', 'y2k', 'streetwear', 'oldmoney', 'budget20', 'budget50', 'budgetâˆž'].forEach((value) => {
    for (let index = 0; index < 20; index += 1) {
      const line = Adaptive.roast('anything', value, [{ question: 'Earlier', value }]);
      assert.ok(line.length > 0);
      assert.ok(line.trim().split(/\s+/).length <= 12);
    }
  });
});
