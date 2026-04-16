/**
 * ================================================================
 * ComplexityPanel.js — Real-Time Complexity Analysis Panel
 * Mesh Circular Shift Visualizer
 * Student: Ali Naqi — 23F-3052 — SE-6B
 * ================================================================
 */

import { computeComplexity } from '../utils/shiftLogic.js';

export function createComplexityPanel(container) {
  const panel = document.createElement('div');
  panel.id = 'complexity-panel';
  panel.className = 'complexity-panel';

  panel.innerHTML = `
    <div class="panel-header">
      <i class="fa-solid fa-chart-column"></i>
      <h2>Complexity Analysis</h2>
    </div>

    <div class="complexity-metrics" id="complexity-metrics">
      <div class="metric-card">
        <div class="metric-label">Row Shift</div>
        <div class="metric-value" id="cx-row-shift">&mdash;</div>
        <div class="metric-formula">q mod &radic;p</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Col Shift</div>
        <div class="metric-value" id="cx-col-shift">&mdash;</div>
        <div class="metric-formula">&lfloor;q / &radic;p&rfloor;</div>
      </div>
      <div class="metric-card accent">
        <div class="metric-label">Total (Mesh)</div>
        <div class="metric-value" id="cx-mesh-steps">&mdash;</div>
        <div class="metric-formula">row + col</div>
      </div>
    </div>

    <div class="formula-comparison">
      <div class="formula-box ring-formula">
        <div class="formula-title"><i class="fa-solid fa-circle-notch"></i> Ring Steps</div>
        <div class="formula-expr">min{q, p &minus; q}</div>
        <div class="formula-result" id="cx-ring-result">= &mdash;</div>
      </div>
      <div class="vs-badge">VS</div>
      <div class="formula-box mesh-formula">
        <div class="formula-title"><i class="fa-solid fa-border-all"></i> Mesh Steps</div>
        <div class="formula-expr">(q mod &radic;p) + &lfloor;q/&radic;p&rfloor;</div>
        <div class="formula-result" id="cx-mesh-result">= &mdash;</div>
      </div>
    </div>

    <div class="efficiency-badge hidden" id="efficiency-badge">
      <i class="fa-solid fa-bolt" id="efficiency-icon"></i>
      <span id="efficiency-text">Mesh is more efficient!</span>
    </div>

    <div class="chart-container">
      <h3 class="chart-title">Steps Comparison</h3>
      <div class="bar-chart" id="bar-chart">
        <div class="bar-group">
          <div class="bar-label">Ring</div>
          <div class="bar-track">
            <div class="bar-fill ring-bar" id="ring-bar"></div>
          </div>
          <div class="bar-value" id="ring-bar-value">&mdash;</div>
        </div>
        <div class="bar-group">
          <div class="bar-label">Mesh</div>
          <div class="bar-track">
            <div class="bar-fill mesh-bar" id="mesh-bar"></div>
          </div>
          <div class="bar-value" id="mesh-bar-value">&mdash;</div>
        </div>
      </div>
    </div>

    <div class="explanation-box" id="explanation-box">
      <p id="explanation-text">
        Select parameters and run the shift to see complexity analysis.
      </p>
    </div>
  `;

  container.appendChild(panel);

  const cxRowShift = panel.querySelector('#cx-row-shift');
  const cxColShift = panel.querySelector('#cx-col-shift');
  const cxMeshSteps = panel.querySelector('#cx-mesh-steps');
  const cxRingResult = panel.querySelector('#cx-ring-result');
  const cxMeshResult = panel.querySelector('#cx-mesh-result');
  const ringBar = panel.querySelector('#ring-bar');
  const meshBar = panel.querySelector('#mesh-bar');
  const ringBarValue = panel.querySelector('#ring-bar-value');
  const meshBarValue = panel.querySelector('#mesh-bar-value');
  const efficiencyBadge = panel.querySelector('#efficiency-badge');
  const efficiencyText = panel.querySelector('#efficiency-text');
  const efficiencyIcon = panel.querySelector('#efficiency-icon');
  const explanationText = panel.querySelector('#explanation-text');

  function update(p, q) {
    const cx = computeComplexity(p, q);

    cxRowShift.textContent = cx.rowShift;
    cxColShift.textContent = cx.colShift;
    cxMeshSteps.textContent = cx.meshSteps;

    cxRingResult.textContent = `= ${cx.ringSteps}`;
    cxMeshResult.textContent = `= ${cx.meshSteps}`;

    const maxSteps = Math.max(cx.ringSteps, cx.meshSteps, 1);
    ringBar.style.width = `${(cx.ringSteps / maxSteps) * 100}%`;
    meshBar.style.width = `${(cx.meshSteps / maxSteps) * 100}%`;
    ringBarValue.textContent = cx.ringSteps;
    meshBarValue.textContent = cx.meshSteps;

    if (cx.meshSteps < cx.ringSteps) {
      efficiencyBadge.classList.remove('hidden');
      efficiencyBadge.className = 'efficiency-badge positive';
      efficiencyIcon.className = 'fa-solid fa-bolt';
      efficiencyText.textContent =
        `Mesh saves ${cx.ringSteps - cx.meshSteps} step(s) — ${cx.meshSavings}% more efficient!`;
    } else if (cx.meshSteps === cx.ringSteps) {
      efficiencyBadge.classList.remove('hidden');
      efficiencyBadge.className = 'efficiency-badge neutral';
      efficiencyIcon.className = 'fa-solid fa-equals';
      efficiencyText.textContent = 'Mesh and Ring have equal steps for this configuration.';
    } else {
      efficiencyBadge.classList.remove('hidden');
      efficiencyBadge.className = 'efficiency-badge negative';
      efficiencyIcon.className = 'fa-solid fa-triangle-exclamation';
      efficiencyText.textContent = 'Ring is more efficient for this edge case.';
    }

    explanationText.innerHTML = `
      For <strong>p = ${p}</strong> and <strong>q = ${q}</strong>:
      The mesh decomposes the shift into <strong>${cx.rowShift}</strong> row step(s)
      and <strong>${cx.colShift}</strong> column step(s), totaling <strong>${cx.meshSteps}</strong> steps.
      A ring would need <strong>min(${q}, ${p - q}) = ${cx.ringSteps}</strong> steps.
      The 2D mesh exploits its grid structure to reduce communication by splitting
      the shift across two dimensions.
    `;
  }

  return { update };
}
