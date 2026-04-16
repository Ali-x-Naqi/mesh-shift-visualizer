/**
 * ================================================================
 * App.js — Main Application
 * Mesh Circular Shift Visualizer
 * Student: Ali Naqi — 23F-3052 — SE-6B
 * ================================================================
 */

import { createControlPanel } from './components/ControlPanel.js';
import { createMeshGrid } from './components/MeshGrid.js';
import { createComplexityPanel } from './components/ComplexityPanel.js';
import { performFullShift, verifyShift } from './utils/shiftLogic.js';

export function initApp() {
  const app = document.getElementById('app');
  app.innerHTML = '';

  // ── Header ──
  const header = document.createElement('header');
  header.className = 'app-header';
  header.innerHTML = `
    <div class="header-content">
      <h1 class="app-title">
        <i class="fa-solid fa-shuffle"></i>
        Mesh Circular Shift Visualizer
      </h1>
      <p class="app-subtitle">
        Interactive 2D Mesh Topology &bull; 2-Stage Circular q-Shift Simulation
      </p>
      <div class="header-meta">
        <span class="meta-badge">Ali Naqi</span>
        <span class="meta-badge">23F-3052</span>
        <span class="meta-badge">SE-6B</span>
        <span class="meta-badge accent">PDC Assignment #02</span>
      </div>
    </div>
  `;
  app.appendChild(header);

  // ── Main Layout ──
  const main = document.createElement('main');
  main.className = 'app-main';

  const sidebar = document.createElement('aside');
  sidebar.className = 'app-sidebar';

  const center = document.createElement('section');
  center.className = 'app-center';

  main.appendChild(sidebar);
  main.appendChild(center);
  app.appendChild(main);

  // ── Create Components ──
  const meshGrid = createMeshGrid(center);
  const complexityPanel = createComplexityPanel(sidebar);

  const controlPanel = createControlPanel(sidebar, {
    onSubmit: (p, q) => {
      const result = performFullShift(p, q);
      meshGrid.displayShiftResult(result);
      complexityPanel.update(p, q);

      const correct = verifyShift(result.finalGrid, p, q);
      showToast(
        correct ? 'Shift verified: CORRECT' : 'Shift verification: INCORRECT',
        correct
      );
    },
    onAnimate: async (p, q) => {
      const result = performFullShift(p, q);
      complexityPanel.update(p, q);
      await meshGrid.animateShift(result);

      const correct = verifyShift(result.finalGrid, p, q);
      showToast(
        correct ? 'Shift verified: CORRECT' : 'Shift verification: INCORRECT',
        correct
      );
    },
    onReset: () => {
      meshGrid.clear();
    }
  });

  // ── Footer ──
  const footer = document.createElement('footer');
  footer.className = 'app-footer';
  footer.innerHTML = `
    <p>Mesh Circular Shift Visualizer &mdash; PDC Assignment #02 &mdash; Spring 2026</p>
    <p>Built by Ali Naqi (23F-3052) &bull; SE-6B</p>
  `;
  app.appendChild(footer);
}

function showToast(message, success) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${success ? 'toast-success' : 'toast-error'}`;
  const icon = success ? 'fa-circle-check' : 'fa-circle-xmark';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('visible'), 50);
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
