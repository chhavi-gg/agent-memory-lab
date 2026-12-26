// A short chat with a shop's helper, and four ways to choose what the AI is sent.
// The AI can only use what is in that message, so an answer is right only if its clue was sent.
export const CHAT = [
  { from: 'you', text: "Hi, I'm Meera. My order number is 48213." },
  { from: 'ai', text: 'Hi Meera. What went wrong with it?' },
  { from: 'you', text: 'The lamp arrived with a cracked base.' },
  { from: 'ai', text: "I'm sorry. Would you like a refund or a new one?" },
  { from: 'you', text: 'A new one please, but in green this time.' },
  { from: 'ai', text: "Of course. We'll send it free of charge." },
  { from: 'you', text: 'Can it come on a weekday?' },
  { from: 'ai', text: 'Yes. Our courier works Monday to Friday.' },
  { from: 'you', text: "Great. I'm home after 4 pm." },
  { from: 'ai', text: 'It will come on Thursday, after 4 pm.' }
];

export const SUMMARY = "The customer's lamp arrived with a cracked base. She wants a new one, free of charge.";
export const FACTS = 'Name: Meera. Order number: 48213. Problem: cracked base.';

export const QUESTIONS = [
  { text: 'What is the order number?', clue: '48213', answer: '48213' },
  { text: 'What went wrong?', clue: 'cracked base', answer: 'A cracked base' },
  { text: 'Which colour does she want?', clue: 'green', answer: 'Green' },
  { text: 'When will it come?', clue: 'Thursday', answer: 'Thursday, after 4 pm' }
];

const RECENT = 4;
const texts = (messages) => messages.map((m) => m.text);

// What the AI is sent with each method: an extra note, then part of the chat.
export const METHODS = [
  { id: 'all', name: 'Send everything', send: (chat) => texts(chat) },
  { id: 'recent', name: 'Keep the last few', send: (chat) => texts(chat.slice(-RECENT)) },
  { id: 'summary', name: 'Write a summary', send: (chat) => [SUMMARY, ...texts(chat.slice(-RECENT))] },
  { id: 'facts', name: 'Save key facts', send: (chat) => [FACTS, ...texts(chat.slice(-RECENT))] }
];

export const knows = (sent, question) => sent.some((text) => text.includes(question.clue));
export const words = (sent) => sent.join(' ').split(/\s+/).filter(Boolean).length;

// How many words the AI reads for one reply when the chat has grown to `messages`.
// Only "send everything" grows with the chat. The others stay the same size.
export function wordsAt(method, messages) {
  const now = words(method.send(CHAT));
  return method.id === 'all' ? Math.round((now / CHAT.length) * messages) : now;
}
