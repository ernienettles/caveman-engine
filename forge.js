const steps = [...document.querySelectorAll('.tabs button')];
const view = document.querySelector('.viewport');
const action = document.querySelector('#advance');
const stages = [
  ['Set the boundaries','The scene artist can adjust the two lanterns. The playtester will check that the route stays clear.', 'Preview changes','Original'],
  ['Scene artist · 2 lanterns lit','Warm light spills across the steps and reaches the inside of the arch. Both lanterns stay on their original posts.', 'Run checks','Proposed lighting'],
  ['Playtester · Checks passed','The path is clear. The stairs, gate and lantern posts match the original scene. Undo to compare the lighting.', 'Undo changes','Verified lighting']
];
function select(index) {
  const [title, detail, label, state] = stages[index];
  steps.forEach((step,i) => step.setAttribute('aria-pressed', String(i === index)));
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
