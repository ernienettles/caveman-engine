const steps = [...document.querySelectorAll('.tabs button')];
const view = document.querySelector('.viewport');
const action = document.querySelector('#advance');
const stages = [
  ['Set the boundaries','The scene artist will place one lamp post on each side of the stairs. The playtester will check that the path stays clear.', 'Preview changes','Original'],
  ['Scene artist · 2 lamp posts added','Two new lamp posts flank the bottom step. Their lanterns cast warm light up the stairs.', 'Run checks','Proposed additions'],
  ['Playtester · Checks passed','Both posts sit outside the walking path. The stairs and gate are unchanged.', 'Undo changes','Verified additions']
];
function select(index) {
  const [title, detail, label, state] = stages[index];
  steps.forEach((step,i) => step.setAttribute('aria-pressed', String(i === index)));
  view.querySelector('[role=img]').setAttribute('aria-label', index ? 'Two new lamp posts light the stairs to the arched gate.' : 'Bare stone stairs leading to an arched gate.');
  view.classList.toggle('lit',index !== 0);
  view.querySelector('.legend').textContent = state;
  document.querySelector('#result h3').textContent = title;
  document.querySelector('#result p').textContent = detail;
  action.firstChild.textContent = label + ' ';
  action.querySelector('b').textContent = index === 2 ? '↶' : '→';
  action.onclick = () => select((index + 1) % stages.length);
}
steps.forEach((step,i) => step.onclick = () => select(i));
select(0);
