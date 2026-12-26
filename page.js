import { CHAT, FACTS, METHODS, QUESTIONS, SUMMARY, knows, wordsAt } from './memory.js';
import { $, choices, icon, quiz, start } from './steps.js';

const bubble = (m, extra = '') => `<li class="${m.from} ${extra}">${m.text}</li>`;
const ASK = { from: 'you', text: 'Has it been sent yet?' };
const AGAIN = { from: 'ai', text: 'What is your order number?' };
const FIXES = {
  all: 'Nothing is lost. But the AI reads the whole chat again for every reply, so a long chat gets slow and expensive.',
  recent: 'Cheap, but the order number was in the first message, so it is gone.',
  summary: 'It knows the story, but the exact number was left out. Summaries lose small details.',
  facts: 'The order number is safe. The colour is not, because nobody chose to save it.'
};
const CHART = [
  ['Order numbers, dates, prices', 'star', 'Save as a key fact', 'It must stay exact'],
  ['An allergy or a safety rule', 'star', 'Save as a key fact', 'Send it every time, without exception'],
  ['What happened so far', 'text-edit-style', 'Write a summary', 'The story matters more than each word'],
  ['The last few messages', 'history', 'Send them as they are', '“Yes, that one” makes no sense without them'],
  ['Long policies and manuals', 'search-sparkle', 'Look it up when asked', 'Send only the part that answers the question'],
  ['Passwords and card numbers', 'dismiss-circle', 'Don’t keep them', 'What isn’t saved can’t leak']
];

start([
  {
    name: 'The problem',
    title: 'Why does <mark>AI</mark> ask you twice?',
    text: 'Meera gave her order number in the first message. A few minutes later, the shop’s AI asks for it again.',
    picture: [['person', 'Meera tells it', 'Order number 48213'], ['chat-multiple', 'They keep talking', 'Ten messages'], ['chat-bubbles-question', 'It asks again', '“What is your order number?”']],
    draw(root) {
      root.className = 'two';
      root.innerHTML = `<div class="box"><h2>The chat</h2><ol class="chat">${CHAT.map((m, i) => bubble(m, i ? '' : 'hot')).join('')}${bubble(ASK)}${bubble(AGAIN, 'hot')}</ol></div><div class="stack"><div class="box" id="quiz"></div>
        <div class="box"><h2>In the next three steps</h2><ul class="list"><li>${icon('send', 24)}<span>See exactly what the AI was sent</span></li><li>${icon('star', 24)}<span>Try four ways to help it remember</span></li><li>${icon('clipboard-task', 24)}<span>Get a chart for planning your own</span></li></ul></div></div>`;
      quiz($('#quiz'), 'What do you think happened?', [
        ['Meera typed the number wrong', false, 'No, the number was fine. Try another answer.'],
        ['The AI was never sent that first message', true, 'Yes. The app only sent it the end of the chat. See it for yourself in the next step.'],
        ['The AI remembered, but got confused', false, 'It had nothing to remember. An AI model keeps nothing between replies. Try another answer.']
      ]);
    }
  },
  {
    name: 'What the AI saw',
    title: 'It only knows <mark>what it is sent</mark>',
    text: 'An AI model starts from zero for every reply. The app has to send the chat along each time, and it often leaves out the old part.',
    picture: [['chat-multiple', 'The whole chat', 'Saved in the app'], ['send', 'The part it sends', 'Often only the end'], ['agents', 'The AI', 'Knows this part and nothing else']],
    draw(root) {
      root.className = 'two';
      root.innerHTML = `<div class="box"><h2><label for="count">Move the slider to send more of the chat</label></h2><input id="count" type="range" min="1" max="${CHAT.length}" value="4"><ol class="chat" id="chat"></ol></div>
        <div class="stack"><div class="box"><h2>So this is what happens</h2><ol class="chat" id="reply" aria-live="polite"></ol><p class="why" id="say"></p></div>
        <div class="tip">${icon('lightbulb')}<p>Some AI apps remember you between chats. It works the same way: the app saves a note and sends it along next time.</p></div></div>`;
      const show = () => {
        const count = +$('#count').value, from = CHAT.length - count, found = knows(CHAT.slice(from).map((m) => m.text), QUESTIONS[0]);
        const rows = CHAT.map((m, i) => bubble(m, `${i < from ? 'off' : ''} ${i ? '' : 'hot'}`));
        rows.splice(from, 0, `<li class="cut">${from ? 'The AI sees only this part' : 'The AI sees all of it'}</li>`);
        $('#count').setAttribute('aria-valuetext', `Last ${count} messages`);
        $('#chat').innerHTML = rows.join('');
        $('#reply').innerHTML = bubble(ASK) + bubble(found ? { from: 'ai', text: 'Let me check order 48213 for you.' } : AGAIN, found ? '' : 'hot');
        $('#say').textContent = found ? 'Now the first message is sent too, so it has the number.' : `It was sent ${count === 1 ? 'only the last message' : `the last ${count} messages`}. The number isn’t in there, so it has to ask.`;
      };
      $('#count').oninput = show;
      show();
    }
  },
  {
    name: 'Four ways to fix it',
    title: 'Four ways to <mark>help it remember</mark>',
    text: 'Each one sends the AI something different. Pick one and see what it still knows, and how much it has to read.',
    picture: [],
    draw(root) {
      root.className = 'two';
      root.innerHTML = `<div class="box"><h2>What the AI is sent</h2><ol class="chat" id="sent"></ol></div>
        <div class="stack"><div class="box"><h2>What it can answer</h2><ul class="facts" id="facts" aria-live="polite"></ul><p class="why" id="say"></p></div>
        <div class="box"><h2>Words it reads for each reply</h2><div id="cost"></div></div></div>`;
      const most = wordsAt(METHODS[0], 1000);
      const show = (i) => {
        const method = METHODS[i], sent = method.send(CHAT), notes = { summary: ['Summary', SUMMARY], facts: ['Key facts', FACTS] }[method.id];
        const chat = CHAT.filter((m) => sent.includes(m.text));
        $('#sent').innerHTML = (notes ? `<li class="note"><b>${notes[0]}</b>${notes[1]}</li>` : '') + chat.map((m) => bubble(m)).join('');
        $('#facts').innerHTML = QUESTIONS.map((q) => { const yes = knows(sent, q); return `<li class="${yes ? '' : 'no'}">${icon(yes ? 'checkmark-circle' : 'dismiss-circle', 24)}<b>${q.text}</b><span>${yes ? q.answer : 'Doesn’t know'}</span></li>`; }).join('');
        $('#say').textContent = FIXES[method.id];
        $('#cost').innerHTML = [[10, 'This chat, 10 messages'], [1000, 'A long one, 1,000 messages']].map(([n, name]) => { const w = wordsAt(method, n); return `<p class="bar"><span>${name}</span><b>${w.toLocaleString('en')}</b><i><u style="width:${(w / most) * 100}%"></u></i></p>`; }).join('');
      };
      choices($('#picture'), METHODS.map((m) => `${icon({ all: 'chat-multiple', recent: 'history', summary: 'text-edit-style', facts: 'star' }[m.id], 32)}${m.name}`), 0, show);
      show(0);
    }
  },
  {
    name: 'Which one to use',
    title: 'Which memory for <mark>which fact?</mark>',
    text: 'Good AI helpers mix them. Use this chart when you plan your own.',
    plus: true,
    picture: [['star', 'Key facts', 'Must stay exact'], ['text-edit-style', 'Summary', 'The story so far'], ['history', 'Last messages', 'What was just said']],
    draw(root) {
      root.className = 'stack';
      root.innerHTML = `<div class="box"><table class="stackable"><thead><tr><th scope="col">What it is</th><th scope="col">What to do</th><th scope="col">Why</th></tr></thead><tbody>${CHART.map(([what, name, how, why]) => `<tr><th scope="row">${what}</th><td><span class="how">${icon(name, 26)}${how}</span></td><td>${why}</td></tr>`).join('')}</tbody></table></div>
        <div class="box"><h2>Test your own chatbot in two minutes</h2><ol class="list">
        <li>${icon('chat', 24)}<span>Tell it one exact detail, like an order number.</span></li>
        <li>${icon('chat-multiple', 24)}<span>Talk about other things for about twenty messages.</span></li>
        <li>${icon('question-circle', 24)}<span>Ask for that detail. If it’s gone, save it as a key fact.</span></li></ol></div>`;
    }
  }
]);
