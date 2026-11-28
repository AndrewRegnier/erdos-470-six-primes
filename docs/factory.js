(() => {
  const sourceRoot = 'https://github.com/AndrewRegnier/erdos-470-six-primes/blob/eb93cfff8fcd7112f83ff2bff7b6b45f96aeedf4/proof/';
  const records = [
    { n: 1851759n, powers: [[3n,2n],[7n,2n],[13n,1n],[17n,1n],[19n,1n]],
      weights: [1729n,29393n], source: 'LiteralPart002.lean#L11' },
    { n: 7067292687n, powers: [[3n,8n],[7n,2n],[13n,1n],[19n,1n],[89n,1n]],
      weights: [46683n,980343n], source: 'LiteralPart001.lean#L414' },
    { n: 2443439408866789809375n, powers: [[3n,7n],[5n,5n],[31n,4n],[41n,4n],[137n,1n]],
      weights: [476625n,14245844625n,1622443415625n,978618609180375n], source: 'LiteralPart004.lean#L525' }
  ];

  function prime(p) {
    for (let q = 2n; q*q <= p; q++) if (p % q === 0n) return false;
    return p >= 2n;
  }

  function verify({ n, powers, weights, source }) {
    let product = 1n, sigma = 1n, count = 1n;
    const primes = new Set();
    for (const [p, e] of powers) {
      if (!prime(p) || e < 1n || primes.has(p)) throw Error('Invalid prime power');
      primes.add(p);
      product *= p ** e;
      sigma *= (p ** (e + 1n) - 1n) / (p - 1n);
      count *= e + 1n;
    }
    const proper = sigma - n, excess = proper - n;
    if (product !== n || excess <= 0n || new Set(weights).size !== weights.length ||
        weights.some(d => d <= 0n || d >= n || n % d !== 0n) ||
        weights.reduce((a,b) => a+b, 0n) !== excess) throw Error('Invalid certificate');
    return { n, powers, weights, source, proper, excess, count: count - 1n };
  }

  const specimens = records.map(verify);
  const el = id => document.getElementById(id);
  const fmt = n => n.toLocaleString('en-US');
  const power = ([p,e]) => p.toString() + (e === 1n ? '' : [...String(e)].map(x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(x)]).join(''));
  const names = ['Load', 'Assemble', 'Extract', 'Balance'];
  let stage = 0, timer = null;

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function render(animate = false) {
    const {n,powers,weights,proper,excess,count,source} = specimens[Number(el('specimen').value)];
    el('station').textContent = '0' + (stage+1) + ' / 04 · ' + names[stage];
    el('reading').textContent = ['Five prime powers', fmt(n), fmt(excess), 'An exact match.'][stage];
    const remaining = count - BigInt(weights.length);
    el('caption').textContent = [
      'Each hopper supplies one distinct prime raised to its own exponent.',
      'The five powers multiply into this odd number. Its ' + fmt(count) + ' proper divisors together weigh more than the number itself.',
      'This is the excess. The press sets aside the divisors below. Together they weigh exactly the extra amount.',
      'The remaining ' + fmt(remaining) + ' different proper divisors add up to the original number. That makes this specimen pseudoperfect and rules it out as weird.'
    ][stage];
    el('hoppers').replaceChildren(...powers.map(pair => {
      const b = document.createElement('b'); b.textContent = power(pair); return b;
    }));
    const tags = stage === 2 ? weights.map(fmt) : stage === 3 ? [fmt(proper) + ' − ' + fmt(excess), '= ' + fmt(n)] : [];
    el('tokens').replaceChildren(...tags.map((value,i) => {
      const span = document.createElement('span'); span.textContent = value;
      span.style.setProperty('--order', i); return span;
    }));
    el('audit').replaceChildren(...[
      powers.map(power).join(' × ') + ' = ' + fmt(n),
      'Proper-divisor total: ' + fmt(proper) + ' across ' + fmt(count) + ' divisors.',
      'Set aside: ' + weights.map(fmt).join(' + ') + ' = ' + fmt(excess),
      'Remaining sum: ' + fmt(proper) + ' − ' + fmt(excess) + ' = ' + fmt(n)
    ].map(line => { const p = document.createElement('p'); p.textContent = line; return p; }));
    el('source').href = sourceRoot + source;
    el('machine').dataset.stage = stage;
    el('machine').classList.toggle('running', animate);
    el('play').textContent = timer !== null ? 'Ⅱ Pause' : stage === 3 ? '↻ Replay' : '▶ Run press';
    el('step').disabled = stage === 3;
    [...el('stages').children].forEach((button,i) => button.setAttribute('aria-pressed', i === stage));
  }

  function advance() {
    stage++;
    if (stage === 3) stop();
    render(true);
  }
  for (const [i,name] of names.entries()) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => { stop(); stage = i; render(true); };
    el('stages').append(button);
  }
  el('specimen').onchange = () => { stop(); stage = 0; render(); };
  el('step').onclick = () => { stop(); advance(); };
  el('play').onclick = () => {
    if (timer !== null) { stop(); render(); return; }
    stage = stage === 3 ? 0 : stage + 1;
    if (stage < 3) timer = setInterval(advance, 5000);
    render(true);
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && timer !== null) { stop(); render(); }
  });
  render();
})();
