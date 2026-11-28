const body = document.body;
const flowButtons = [...document.querySelectorAll('[data-flow]')];
const pauseButton = document.getElementById('pauseButton');
const lightSlider = document.getElementById('lightSlider');
const ldrScene = document.getElementById('ldrScene');

flowButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const isElectron = button.dataset.flow === 'electron';
    body.classList.toggle('flow-electrons', isElectron);
    flowButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
  });
});

pauseButton.addEventListener('click', () => {
  const paused = body.classList.toggle('paused');
  pauseButton.setAttribute('aria-pressed', String(paused));
  pauseButton.querySelector('.pause-icon').textContent = paused ? '▶' : 'Ⅱ';
  pauseButton.querySelector('span:last-child').textContent = paused ? 'Resume flow' : 'Pause flow';
});

function updateLight() {
  const light = Number(lightSlider.value);
  // A simple illustrative LDR curve: roughly 1 MΩ in darkness and a few kΩ in bright light.
  const resistanceK = 1000 * Math.pow(10, -light / 48);
  const rawBaseVoltage = 9 * resistanceK / (1000 + resistanceK);
  const transistorOn = rawBaseVoltage >= 0.68;
  const mode = light < 30 ? 'dark' : light < 67 ? 'dim' : 'bright';
  const baseVoltage = transistorOn ? 0.78 : rawBaseVoltage;

  document.getElementById('lightPercent').textContent = light;
  document.getElementById('lightMode').textContent = mode === 'dark' ? 'Dark' : mode === 'dim' ? 'Dim' : 'Bright';
  document.getElementById('resistanceValue').textContent = resistanceK >= 10
    ? `~ ${Math.round(resistanceK)} kΩ`
    : `~ ${resistanceK.toFixed(1)} kΩ`;
  document.getElementById('baseVoltage').textContent = `~ ${baseVoltage.toFixed(2)} V`;
  document.getElementById('transistorState').textContent = transistorOn ? 'SWITCHED ON' : 'SWITCHED OFF';
  document.getElementById('sensorStatus').textContent = transistorOn ? 'LED ON · DARK' : 'LED OFF · LIGHT';
  document.getElementById('outputState').textContent = transistorOn ? 'LED ON' : 'LED OFF';
  document.getElementById('sensorBadge').classList.toggle('is-off', !transistorOn);
  ldrScene.dataset.mode = mode;
  ldrScene.classList.toggle('no-current', !transistorOn);

  const percent = ((light - Number(lightSlider.min)) / (Number(lightSlider.max) - Number(lightSlider.min))) * 100;
  lightSlider.style.background = `linear-gradient(90deg, #758fa1 0%, #ffc66e ${Math.max(percent, 0)}%, #2d4150 ${Math.max(percent, 0)}%, #2d4150 100%)`;
}
lightSlider.addEventListener('input', updateLight);
updateLight();

const phases = [
  { label: 'Positive half-cycle', state: 'SMOOTH DC' },
  { label: 'Negative half-cycle', state: 'SMOOTH DC' },
];
let phaseIndex = 0;
window.setInterval(() => {
  if (body.classList.contains('paused')) return;
  phaseIndex = (phaseIndex + 1) % phases.length;
  body.classList.toggle('negative-half', phaseIndex === 1);
  document.getElementById('phaseText').textContent = phases[phaseIndex].label;
  document.getElementById('supplyState').textContent = phases[phaseIndex].state;
}, 1700);
