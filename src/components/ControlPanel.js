/**
 * ================================================================
 * ControlPanel.js — User Input Controls
 * Mesh Circular Shift Visualizer
 * Student: Ali Naqi — 23F-3052 — SE-6B
 * ================================================================
 */

import { validateInputs } from '../utils/shiftLogic.js';

export function createControlPanel(container, { onSubmit, onAnimate, onReset }) {
  const panel = document.createElement('div');
  panel.id = 'control-panel';
  panel.className = 'control-panel';

  panel.innerHTML = `
    <div class="panel-header">
      <i class="fa-solid fa-sliders"></i>
      <h2>Control Panel</h2>
    </div>

    <div class="input-group">
      <label for="input-p">
        <span class="label-text">Number of Nodes (p)</span>
        <span class="label-hint">Perfect square: 4 &ndash; 64</span>
      </label>
      <div class="input-wrapper">
        <select id="input-p" class="styled-select">
          <option value="4">4  (2 &times; 2)</option>
          <option value="9">9  (3 &times; 3)</option>
          <option value="16" selected>16 (4 &times; 4)</option>
          <option value="25">25 (5 &times; 5)</option>
          <option value="36">36 (6 &times; 6)</option>
          <option value="49">49 (7 &times; 7)</option>
          <option value="64">64 (8 &times; 8)</option>
        </select>
      </div>
    </div>

    <div class="input-group">
      <label for="input-q">
        <span class="label-text">Shift Amount (q)</span>
        <span class="label-hint" id="q-hint">Range: 1 to 15</span>
      </label>
      <div class="input-wrapper">
        <input type="number" id="input-q" class="styled-input" 
               value="5" min="1" max="15" step="1" />
        <div class="input-slider-container">
          <input type="range" id="input-q-slider" class="styled-slider"
                 value="5" min="1" max="15" step="1" />
        </div>
      </div>
    </div>

    <div id="validation-error" class="validation-error hidden"></div>

    <div class="button-group">
      <button id="btn-run" class="btn btn-primary">
        <i class="fa-solid fa-play"></i> Run Shift
      </button>
      <button id="btn-animate" class="btn btn-accent">
        <i class="fa-solid fa-film"></i> Animate
      </button>
      <button id="btn-reset" class="btn btn-secondary">
        <i class="fa-solid fa-rotate-left"></i> Reset
      </button>
    </div>

    <div class="shift-info" id="shift-info">
      <div class="info-row">
        <span class="info-label">Row Shift</span>
        <span class="info-value" id="info-row-shift">&mdash;</span>
      </div>
      <div class="info-row">
        <span class="info-label">Column Shift</span>
        <span class="info-value" id="info-col-shift">&mdash;</span>
      </div>
      <div class="info-row">
        <span class="info-label">Grid Size</span>
        <span class="info-value" id="info-grid-size">4 &times; 4</span>
      </div>
      <div class="info-row formula-row">
        <span class="info-label">Formula</span>
        <span class="info-value" id="info-formula">node<sub>i</sub> &rarr; node<sub>(i+q) mod p</sub></span>
      </div>
    </div>
  `;

  container.appendChild(panel);

  const inputP = panel.querySelector('#input-p');
  const inputQ = panel.querySelector('#input-q');
  const sliderQ = panel.querySelector('#input-q-slider');
  const qHint = panel.querySelector('#q-hint');
  const errorDiv = panel.querySelector('#validation-error');
  const btnRun = panel.querySelector('#btn-run');
  const btnAnimate = panel.querySelector('#btn-animate');
  const btnReset = panel.querySelector('#btn-reset');
  const infoRowShift = panel.querySelector('#info-row-shift');
  const infoColShift = panel.querySelector('#info-col-shift');
  const infoGridSize = panel.querySelector('#info-grid-size');

  function updateQRange() {
    const p = parseInt(inputP.value);
    const maxQ = p - 1;
    inputQ.max = maxQ;
    sliderQ.max = maxQ;
    qHint.textContent = `Range: 1 to ${maxQ}`;

    if (parseInt(inputQ.value) > maxQ) {
      inputQ.value = maxQ;
      sliderQ.value = maxQ;
    }

    const side = Math.sqrt(p);
    infoGridSize.innerHTML = `${side} &times; ${side}`;
    updateShiftInfo();
  }

  inputQ.addEventListener('input', () => {
    sliderQ.value = inputQ.value;
    updateShiftInfo();
  });

  sliderQ.addEventListener('input', () => {
    inputQ.value = sliderQ.value;
    updateShiftInfo();
  });

  inputP.addEventListener('change', updateQRange);

  function updateShiftInfo() {
    const p = parseInt(inputP.value);
    const q = parseInt(inputQ.value);
    const side = Math.sqrt(p);
    const rowShift = q % side;
    const colShift = Math.floor(q / side);
    infoRowShift.innerHTML = `${rowShift} positions <i class="fa-solid fa-arrow-right" style="font-size:0.65rem"></i>`;
    infoColShift.innerHTML = `${colShift} positions <i class="fa-solid fa-arrow-down" style="font-size:0.65rem"></i>`;
    clearError();
  }

  function showError(msg) {
    errorDiv.textContent = msg;
    errorDiv.classList.remove('hidden');
  }

  function clearError() {
    errorDiv.classList.add('hidden');
  }

  function getValues() {
    return { p: parseInt(inputP.value), q: parseInt(inputQ.value) };
  }

  btnRun.addEventListener('click', () => {
    const { p, q } = getValues();
    const v = validateInputs(p, q);
    if (!v.valid) { showError(v.error); return; }
    clearError();
    onSubmit(p, q);
  });

  btnAnimate.addEventListener('click', () => {
    const { p, q } = getValues();
    const v = validateInputs(p, q);
    if (!v.valid) { showError(v.error); return; }
    clearError();
    onAnimate(p, q);
  });

  btnReset.addEventListener('click', () => {
    inputP.value = '16';
    inputQ.value = '5';
    sliderQ.value = '5';
    updateQRange();
    clearError();
    onReset();
  });

  updateQRange();
  return { getValues, updateQRange };
}
