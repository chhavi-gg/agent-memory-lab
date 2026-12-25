// What fits in an agent's memory, and what it can still answer.
// Real models count tokens. About four letters make one token, so that's the estimate here.
export const size = (text) => Math.ceil(text.length / 4);

export const CHAT = [
  { from: 'you', text: "Hi! My name is Asha and I'm planning a trip to Kochi.", fact: 'name', short: 'Asha, going to Kochi.' },
  { from: 'agent', text: 'Lovely choice. Tell me what matters to you and I will keep track of it.' },
  { from: 'you', text: 'I have a serious peanut allergy, so please be careful with food.', fact: 'allergy', short: 'Peanut allergy.' },
  { from: 'agent', text: 'Understood. I will check every place for that before I suggest it.' },
  { from: 'you', text: 'The hotel is booked. The door code is 4921 for late arrival.', fact: 'code', short: 'Hotel is booked.' },
  { from: 'agent', text: 'Great, one less thing to do. Shall we look at things to see?' },
  { from: 'you', text: 'Yes. I like old streets, art and boats, and not many crowds.' },
  { from: 'agent', text: 'Then start with Fort Kochi early in the day, and take the ferry back at sunset.' },
  { from: 'you', text: 'My train home leaves at 7:40 on Sunday morning.', fact: 'train', short: 'Train home on Sunday.' },
  { from: 'agent', text: 'I would leave the hotel by 6:45 then. The roads are quiet at that hour.' },
  { from: 'you', text: 'Perfect. Is there anywhere good for coffee near the water?' },
  { from: 'agent', text: 'There are a few small places by the fishing nets. Most of them open at nine.' }
];

// `clue` is the exact detail that has to be in memory to answer.
export const QUESTIONS = [
  { text: 'What is my name?', clue: 'Asha', answer: 'Asha.' },
  { text: 'Can I order the satay?', clue: 'eanut allergy', answer: 'Not safely. Satay is usually made with peanuts.' },
  { text: 'What is the door code?', clue: '4921', answer: '4921.' },
  { text: 'What time is my train?', clue: '7:40', answer: '7:40 on Sunday morning.' }
];

const COMMON = new Set("a an and are at be can for i in is it my of on or order the there time to what".split(' '));
const words = (text) => new Set((text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).filter((w) => !COMMON.has(w)));

// Newest first, until the space runs out.
function newest(chat, room) {
  let from = chat.length;
  while (from > 0 && size(chat[from - 1].text) <= room) room -= size(chat[--from].text);
  return from;
}

// Returns what the agent sees: `extra` (a summary or old messages it looked up) and the chat from `from` on.
export function remember(chat, room, method, question = '') {
  if (method === 'recent') return { extra: [], from: newest(chat, room) };

  const extraRoom = Math.floor(room * 0.3), from = newest(chat, room - extraRoom), old = chat.slice(0, from);
  let left = extraRoom;
  const fits = (text) => size(text) <= left && ((left -= size(text)), true);

  if (method === 'summary') return { extra: old.map((m) => m.short).filter((text) => text && fits(text)), from };

  const wanted = words(question);
  const shared = (m) => [...words(m.text)].filter((w) => wanted.has(w)).length;
  const found = old.filter(shared).sort((a, b) => shared(b) - shared(a));
  return { extra: found.map((m) => m.text).filter(fits), from };
}

export function ask(chat, room, method, question) {
  const { extra, from } = remember(chat, room, method, question.text);
  return [...extra, ...chat.slice(from).map((m) => m.text)].some((text) => text.includes(question.clue));
}
