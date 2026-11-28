const body = document.body;
const voltageToggle = document.getElementById('voltageToggle');
const electronToggle = document.getElementById('electronToggle');
const pauseButton = document.getElementById('pauseButton');
const lightSlider = document.getElementById('lightSlider');
const r1Slider = document.getElementById('r1Slider');
const ldrScene = document.getElementById('ldrScene');

function bindArrowToggle(button, bodyClass, invert = false) {
  button.addEventListener('click', () => {
    const enabled = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(enabled));
    button.classList.toggle('active', enabled);
    button.querySelector('.toggle-state').textContent = enabled ? 'ON' : 'OFF';
    const arrowName = button.id === 'voltageToggle' ? 'voltage and conventional-current' : 'electron';
    button.setAttribute('aria-label', `Turn ${arrowName} arrows ${enabled ? 'off' : 'on'}`);
    body.classList.toggle(bodyClass, invert ? !enabled : enabled);
  });
}
bindArrowToggle(voltageToggle, 'voltage-off', true);
bindArrowToggle(electronToggle, 'electron-on');

pauseButton.addEventListener('click', () => {
  const paused = body.classList.toggle('paused');
  pauseButton.setAttribute('aria-pressed', String(paused));
  pauseButton.setAttribute('aria-label', paused ? 'Resume animated arrows' : 'Pause animated arrows');
  pauseButton.querySelector('.pause-icon').textContent = paused ? '▶' : 'Ⅱ';
  pauseButton.querySelector('span:last-child').textContent = paused ? 'Resume flow' : 'Pause flow';
});

function updateLight() {
  const light = Number(lightSlider.value);
  // Illustrative photoresistor curve: about 1 MΩ in darkness and 0.1 kΩ in bright light.
  const resistanceK = 1000 * Math.pow(10, -light / 25);
  const r1K = Number(r1Slider.value);
  const rawBaseVoltage = 9 * resistanceK / (r1K + resistanceK);
  const transistorOn = rawBaseVoltage >= 0.68;
  const mode = light < 30 ? 'dark' : light < 61 ? 'dim' : 'bright';
  const baseVoltage = transistorOn ? 0.78 : rawBaseVoltage;

  document.getElementById('lightPercent').textContent = light;
  document.getElementById('lightMode').textContent = mode === 'dark' ? 'Dark' : mode === 'dim' ? 'Dim' : 'Bright';
  document.getElementById('resistanceValue').textContent = resistanceK >= 10
    ? `~ ${Math.round(resistanceK)} kΩ`
    : `~ ${resistanceK.toFixed(1)} kΩ`;
  document.getElementById('baseVoltage').textContent = `~ ${baseVoltage.toFixed(2)} V`;
  document.getElementById('r1Value').textContent = `${r1K} kΩ`;
  document.getElementById('r1SvgLabel').textContent = `R1 · ${r1K} kΩ`;
  document.getElementById('transistorState').textContent = transistorOn ? 'SWITCHED ON' : 'SWITCHED OFF';
  document.getElementById('sensorStatus').textContent = transistorOn ? 'LED ON · TRIGGERED' : 'LED OFF · BELOW TRIP';
  document.getElementById('outputState').textContent = transistorOn ? 'LED ON' : 'LED OFF';
  document.getElementById('sensorBadge').classList.toggle('is-off', !transistorOn);
  ldrScene.dataset.mode = mode;
  ldrScene.dataset.led = transistorOn ? 'on' : 'off';
  ldrScene.classList.toggle('no-current', !transistorOn);

  const percent = ((light - Number(lightSlider.min)) / (Number(lightSlider.max) - Number(lightSlider.min))) * 100;
  lightSlider.style.background = `linear-gradient(90deg, #758fa1 0%, #ffc66e ${percent}%, #2d4150 ${percent}%, #2d4150 100%)`;
  const r1Percent = ((r1K - Number(r1Slider.min)) / (Number(r1Slider.max) - Number(r1Slider.min))) * 100;
  r1Slider.style.background = `linear-gradient(90deg, #758fa1 0%, #57d9e8 ${r1Percent}%, #2d4150 ${r1Percent}%, #2d4150 100%)`;
}
lightSlider.addEventListener('input', updateLight);
r1Slider.addEventListener('input', updateLight);
updateLight();

let negativeHalf = false;
window.setInterval(() => {
  if (body.classList.contains('paused')) return;
  negativeHalf = !negativeHalf;
  body.classList.toggle('negative-half', negativeHalf);
  document.getElementById('phaseText').textContent = negativeHalf ? 'Negative half-cycle' : 'Positive half-cycle';
}, 1700);
