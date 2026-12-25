import { CHAT, QUESTIONS, ask, remember, size } from './memory.js';

const $ = (id) => document.getElementById(id);
const make = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? '' });
const chat = [...CHAT];
let chosen = 1;

function show() {
  const room = +$('room').value, method = document.querySelector('[name=method]:checked').value;
  const { extra, from } = remember(chat, room, method, QUESTIONS[chosen].text);
  const used = [...extra, ...chat.slice(from).map((m) => m.text)].reduce((total, text) => total + size(text), 0);

  $('used').textContent = `${used} of ${room} tokens`;
  $('room').style.setProperty('--full', `${(room - 20) / 2}%`);

  $('questions').replaceChildren(...QUESTIONS.map((question, i) => {
    const knows = ask(chat, room, method, question);
    const button = make('button', knows ? 'knows' : 'forgot');
    button.type = 'button';
    button.setAttribute('aria-pressed', i === chosen);
    button.append(make('b', '', question.text), make('span', '', knows ? question.answer : "I don't know."));
    button.onclick = () => { chosen = i; show(); $('questions').children[i].firstChild.focus(); };
    const item = make('li');
    item.append(button);
    return item;
  }));

  const rows = chat.map((m, i) => {
    const row = make('li', `${m.from} ${i < from ? 'out' : 'in'}`);
    row.append(make('p', '', m.text));
    if (i < from) row.append(make('span', 'hidden', '(forgotten)'));
    if (m.text.includes(QUESTIONS[chosen].clue)) row.classList.add('needed');
    return row;
  });
  const edge = make('li', 'edge', from ? 'The agent sees from here down' : 'The agent sees everything');
  const note = extra.length ? [make('li', 'extra')] : [];
  if (note.length) note[0].append(make('b', '', method === 'summary' ? 'Summary' : `Looked up for "${QUESTIONS[chosen].text}"`), ...extra.map((text) => make('p', '', text)));
  rows.splice(from, 0, edge, ...note);
  $('messages').replaceChildren(...rows);
}

$('room').oninput = show;
for (const input of document.querySelectorAll('[name=method]')) input.onchange = show;
$('add').onsubmit = (event) => {
  event.preventDefault();
  const text = $('text').value.trim();
  if (!text) return;
  chat.push({ from: 'you', text });
  $('text').value = '';
  show();
};
show();
