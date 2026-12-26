// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAT, METHODS, QUESTIONS, knows, words, wordsAt } from './memory.js';

const score = (id) => { const sent = METHODS.find((m) => m.id === id).send(CHAT); return QUESTIONS.map((q) => knows(sent, q)); };

test('each method forgets something different', () => {
  assert.deepEqual(score('all'), [true, true, true, true]);
  assert.deepEqual(score('recent'), [false, false, false, true]);
  assert.deepEqual(score('summary'), [false, true, false, true]); // the summary left out the exact number
  assert.deepEqual(score('facts'), [true, true, false, true]); // nobody saved the colour
});

test('the order number is only in the first message', () => {
  for (let count = 1; count < CHAT.length; count++) assert.equal(knows(CHAT.slice(-count).map((m) => m.text), QUESTIONS[0]), false);
  assert.equal(knows(CHAT.map((m) => m.text), QUESTIONS[0]), true);
});

test('only sending everything grows with the chat', () => {
  for (const method of METHODS) {
    assert.equal(wordsAt(method, CHAT.length), words(method.send(CHAT)), method.id);
    assert.equal(wordsAt(method, 1000) > wordsAt(method, 10), method.id === 'all', method.id);
  }
});
