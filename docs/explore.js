const examples = {12: [1, 2, 3, 4, 6], 70: [1, 2, 5, 7, 10, 14, 35]};
const byId = id => document.getElementById(id);
let number;
let selected;
let cells;

function updateSum() {
  const values = [...selected].sort((a, b) => a - b);
  const sum = values.reduce((a, b) => a + b, 0);
  byId('sum').textContent = (values.length ? values.join(' + ') + ' = ' : '') + sum +
    (sum === number ? ' · Exact match' : ' · Target ' + number);
  for (const button of byId('choices').children) {
    button.setAttribute('aria-pressed', selected.has(Number(button.value)));
  }
  cells.forEach((cell, i) => cell.classList.toggle('current', i === sum));
}

function showExample(n) {
  number = n;
  selected = new Set(n === 12 ? [1, 2, 3, 6] : []);
  for (const button of byId('cases').children) {
    button.setAttribute('aria-pressed', Number(button.dataset.n) === n);
  }
  const reachable = new Set([0]);
  const divisors = examples[n];
  byId('choices').replaceChildren(...divisors.map(value => {
    for (const previous of [...reachable]) reachable.add(previous + value);
    const button = document.createElement('button');
    button.textContent = button.value = value;
    button.onclick = () => {
      if (selected.has(value)) selected.delete(value);
      else selected.add(value);
      updateSum();
    };
    return button;
  }));
  const max = divisors.reduce((a, b) => a + b);
  cells = Array.from({length: max + 1}, (_, i) => {
    const cell = document.createElement('span');
    cell.textContent = i;
    cell.className = reachable.has(i) ? 'hit' : 'gap';
    return cell;
  });
  byId('grid').replaceChildren(...cells);
  byId('count').textContent = reachable.size + ' of ' + (max + 1) + ' totals from 0 to ' + max + ' are reachable.';
  byId('totals').textContent = [...reachable].sort((a, b) => a - b).join(', ');
  updateSum();
}
for (const button of byId('cases').children) {
  button.onclick = () => showExample(Number(button.dataset.n));
}
showExample(12);
