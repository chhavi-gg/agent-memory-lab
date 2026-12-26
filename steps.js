// Shows one step at a time. Each step is { name, title, text, picture, draw }.
export const $ = (selector, root = document) => root.querySelector(selector);
export const icon = (name, size = 28) => `<img src="img/${name}.svg" alt="" width="${size}" height="${size}">`;

export function start(steps) {
  const read = () => Math.min(steps.length, Math.max(1, parseInt(location.hash.slice(1)) || 1));
  const show = (first) => {
    const now = read(), step = steps[now - 1];
    $('#tabs').innerHTML = steps.map((s, i) => `<li><a href="#${i + 1}"${i + 1 === now ? ' aria-current="step"' : ''}><b>${i + 1}</b><span>${s.name}</span></a></li>`).join('');
    $('#title').innerHTML = step.title;
    $('#text').textContent = step.text;
    $('#picture').innerHTML = step.picture.map(([name, title, text]) => `<li><span>${icon(name, 36)}</span><div><b>${title}</b><small>${text}</small></div></li>`).join('');
    $('#picture').className = step.plus ? 'plus' : '';
    $('#work').replaceChildren(document.createElement('div'));
    step.draw($('#work').firstChild);
    $('#back').disabled = now === 1;
    $('#next').textContent = now === steps.length ? 'Start again' : 'Next step';
    $('#back').onclick = () => { location.hash = now - 1; };
    $('#next').onclick = () => { location.hash = now === steps.length ? 1 : now + 1; };
    if (!first) { scrollTo(0, 0); $('#title').focus({ preventScroll: true }); }
  };
  addEventListener('hashchange', () => show());
  show(true);
}

// A question with answers to click. Each answer is [text, right?, why].
export function quiz(root, question, answers) {
  root.innerHTML = `<h2>${question}</h2><p class="answers">${answers.map(([text]) => `<button type="button">${text}</button>`).join('')}</p><p class="why" role="status"></p>`;
  root.querySelectorAll('button').forEach((button, i) => {
    button.onclick = () => {
      root.querySelectorAll('button').forEach((b) => { b.className = ''; });
      button.className = answers[i][1] ? 'right' : 'wrong';
      $('.why', root).textContent = answers[i][2];
    };
  });
}

// A row of buttons where one is chosen.
export function choices(root, names, chosen, pick) {
  root.innerHTML = names.map((name, i) => `<button type="button" aria-pressed="${i === chosen}">${name}</button>`).join('');
  root.querySelectorAll('button').forEach((button, i) => {
    button.onclick = () => {
      root.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      pick(i);
    };
  });
}
