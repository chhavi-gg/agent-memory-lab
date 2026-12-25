// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAT, QUESTIONS, ask, remember, size } from './memory.js';

const score = (room, method) => QUESTIONS.map((q) => ask(CHAT, room, method, q));

test('with enough room every method answers everything', () => {
  for (const method of ['recent', 'summary', 'search']) assert.deepEqual(score(400, method), [true, true, true, true], method);
});

test('each method forgets something different when space is short', () => {
  assert.deepEqual(score(100, 'recent'), [false, false, false, true]);
  assert.deepEqual(score(100, 'summary'), [true, true, false, true]); // the summary left out the exact code
  assert.deepEqual(score(100, 'search'), [true, false, true, true]); // "satay" and "peanut" share no words
});

test('memory never goes over its limit', () => {
  for (const method of ['recent', 'summary', 'search']) for (let room = 0; room <= 300; room += 7) for (const q of QUESTIONS) {
    const { extra, from } = remember(CHAT, room, method, q.text);
    const used = [...extra, ...CHAT.slice(from).map((m) => m.text)].reduce((total, text) => total + size(text), 0);
    assert.ok(used <= room, `${method} used ${used} of ${room}`);
  }
});
