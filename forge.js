const steps = [...document.querySelectorAll('.tabs button')];
const view = document.querySelector('.viewport');
const action = document.querySelector('#advance');
const stages = [
  ['Set the boundaries','Only the lighting layer can change. The scene agent will place two guide lights and a second agent will check the route.', 'Preview changes','Original'],
  ['Scene artist · 2 additions','Two amber lights now mark the foot of the stairs. The original pair still frames the gate. No stonework has moved.', 'Run checks','Proposed lighting'],
  ['Playtester · Checks passed','Both guide lights sit outside the walking path. The stairs and gate match the original scene. Undo to compare the two versions.', 'Undo changes','Verified lighting']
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
