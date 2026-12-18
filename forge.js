const steps = document.querySelectorAll('[data-stage]');
const demo = document.querySelector('.grid-demo');
function selectStep(stage) {
  demo.dataset.state = stage;
  steps.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stage === stage)));
  document.querySelectorAll('[data-panel]').forEach(panel => {
    panel.hidden = panel.dataset.panel !== stage;
  });
}
steps.forEach(button => button.addEventListener('click', () => selectStep(button.dataset.stage)));
selectStep('direct');
document.documentElement.classList.add('ready');
