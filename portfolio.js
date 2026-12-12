// Preserve the section when switching between the two static documents.
const languageLinks = document.querySelectorAll('.lang a');
function syncSection() {
  for (const link of languageLinks) link.hash = location.hash;
}
syncSection();
window.addEventListener('hashchange', syncSection);

// The 4/3/2 example is a local model of the threshold, not a running cluster.
const tr = document.documentElement.lang === 'tr';
const lab = document.querySelector('.lab');
const nodes = [...lab.querySelectorAll('.nodes button')];
const result = lab.querySelector('output');
const reset = lab.querySelector('.reset');
const offline = new Set();

function render() {
  let remaining = 0;
  for (const node of nodes) {
    const off = offline.has(node);
    const count = Number(node.dataset.count);
    if (!off) remaining += count;
    node.setAttribute('aria-pressed', String(off));
    node.querySelector('.state').textContent = off
      ? (tr ? 'Kapalı' : 'Offline')
      : count + (tr ? ' parça' : ' shards');
  }
  const recoverable = remaining >= 6;
  const label = recoverable
    ? (tr ? 'Kurtarılabilir' : 'Recoverable')
    : (tr ? 'Parça yetersiz' : 'Too few shards');
  result.textContent = remaining + ' / 9 · ' + label;
  result.classList.toggle('lost', !recoverable);
  reset.disabled = offline.size === 0;
}
for (const node of nodes) {
  node.disabled = false;
  node.addEventListener('click', () => {
    if (offline.has(node)) offline.delete(node);
    else offline.add(node);
    render();
  });
}
reset.addEventListener('click', () => {
  offline.clear();
  render();
  nodes[0].focus({preventScroll: true});
});
render();
