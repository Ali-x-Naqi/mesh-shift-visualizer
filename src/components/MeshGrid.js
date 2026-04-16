/**
 * ================================================================
 * MeshGrid.js — Grid Rendering + Animation
 * Mesh Circular Shift Visualizer
 * Student: Ali Naqi — 23F-3052 — SE-6B
 * ================================================================
 */

export function createMeshGrid(container) {
  const wrapper = document.createElement('div');
  wrapper.id = 'mesh-grid-wrapper';
  wrapper.className = 'mesh-grid-wrapper';

  wrapper.innerHTML = `
    <div class="panel-header">
      <i class="fa-solid fa-table-cells"></i>
      <h2>Mesh Grid Visualization</h2>
    </div>
    <div class="stage-indicator" id="stage-indicator">
      <span class="stage-badge initial active" id="badge-initial">Initial</span>
      <span class="stage-arrow"><i class="fa-solid fa-chevron-right" style="font-size:0.6rem"></i></span>
      <span class="stage-badge stage1" id="badge-stage1">Stage 1: Row Shift</span>
      <span class="stage-arrow"><i class="fa-solid fa-chevron-right" style="font-size:0.6rem"></i></span>
      <span class="stage-badge stage2" id="badge-stage2">Stage 2: Column Shift</span>
    </div>
    <div class="grids-container" id="grids-container">
      <div class="grid-panel">
        <h3 class="grid-title"><i class="fa-solid fa-square"></i> Before Shift</h3>
        <div class="svg-container" id="grid-before"></div>
      </div>
      <div class="grid-panel">
        <h3 class="grid-title"><i class="fa-solid fa-arrows-left-right"></i> After Row Shift</h3>
        <div class="svg-container" id="grid-after-row"></div>
      </div>
      <div class="grid-panel">
        <h3 class="grid-title"><i class="fa-solid fa-arrows-up-down"></i> After Col Shift</h3>
        <div class="svg-container" id="grid-after-col"></div>
      </div>
    </div>
    <div class="animation-container hidden" id="animation-container">
      <h3 class="grid-title"><i class="fa-solid fa-film"></i> Animation View</h3>
      <div class="svg-container large" id="grid-animation"></div>
      <div class="animation-controls">
        <span class="anim-status" id="anim-status">Ready</span>
      </div>
    </div>
  `;

  container.appendChild(wrapper);

  // Softer color palette for light mode
  const colors = [
    '#60a5fa', '#4ade80', '#fbbf24', '#f87171',
    '#a78bfa', '#22d3ee', '#a3e635', '#fb923c',
    '#f472b6', '#94a3b8', '#818cf8', '#2dd4bf',
    '#e879f9', '#facc15', '#38bdf8', '#fb7185',
    '#34d399', '#c084fc', '#fcd34d', '#67e8f9',
    '#86efac', '#fda4af', '#a5b4fc', '#6ee7b7',
    '#fdba74', '#93c5fd', '#d8b4fe', '#5eead4',
    '#f9a8d4', '#bef264', '#7dd3fc', '#fca5a5',
    '#6366f1', '#10b981', '#f59e0b', '#ef4444',
    '#8b5cf6', '#06b6d4', '#84cc16', '#f97316',
    '#ec4899', '#64748b', '#6366f1', '#14b8a6',
    '#d946ef', '#eab308', '#0ea5e9', '#f43f5e',
    '#059669', '#7c3aed', '#ca8a04', '#0891b2',
    '#65a30d', '#e11d48', '#4f46e5', '#0d9488',
    '#9333ea', '#d97706', '#0284c7', '#be123c',
    '#047857', '#6d28d9', '#a16207', '#0e7490'
  ];

  function getNodeColor(value) {
    return colors[value % colors.length];
  }

  function renderGrid(containerId, grid, highlightMoves = null, moveType = null) {
    const el = wrapper.querySelector(`#${containerId}`);
    el.innerHTML = '';

    const side = grid.length;
    const cellSize = Math.min(70, 300 / side);
    const padding = 20;
    const width = side * cellSize + padding * 2;
    const height = side * cellSize + padding * 2;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.style.maxWidth = `${width}px`;

    // Grid lines
    for (let r = 0; r <= side; r++) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', padding);
      line.setAttribute('y1', padding + r * cellSize);
      line.setAttribute('x2', padding + side * cellSize);
      line.setAttribute('y2', padding + r * cellSize);
      line.setAttribute('stroke', '#e2e6ec');
      line.setAttribute('stroke-width', '1');
      svg.appendChild(line);
    }
    for (let c = 0; c <= side; c++) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', padding + c * cellSize);
      line.setAttribute('y1', padding);
      line.setAttribute('x2', padding + c * cellSize);
      line.setAttribute('y2', padding + side * cellSize);
      line.setAttribute('stroke', '#e2e6ec');
      line.setAttribute('stroke-width', '1');
      svg.appendChild(line);
    }

    // Nodes
    for (let r = 0; r < side; r++) {
      for (let c = 0; c < side; c++) {
        const val = grid[r][c];
        const cx = padding + c * cellSize + cellSize / 2;
        const cy = padding + r * cellSize + cellSize / 2;
        const radius = cellSize * 0.36;

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', cx);
        circle.setAttribute('cy', cy);
        circle.setAttribute('r', radius);
        circle.setAttribute('fill', getNodeColor(val));
        circle.setAttribute('stroke', '#fff');
        circle.setAttribute('stroke-width', '2');
        circle.style.filter = 'drop-shadow(0 1px 2px rgba(0,0,0,0.12))';
        svg.appendChild(circle);

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', cx);
        text.setAttribute('y', cy);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'central');
        text.setAttribute('fill', '#fff');
        text.setAttribute('font-size', `${Math.max(10, cellSize * 0.28)}px`);
        text.setAttribute('font-weight', '700');
        text.setAttribute('font-family', "'Inter', sans-serif");
        text.textContent = val;
        svg.appendChild(text);

        const idx = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        idx.setAttribute('x', cx);
        idx.setAttribute('y', cy + radius + 10);
        idx.setAttribute('text-anchor', 'middle');
        idx.setAttribute('fill', '#94a3b8');
        idx.setAttribute('font-size', `${Math.max(7, cellSize * 0.17)}px`);
        idx.setAttribute('font-family', "'Inter', sans-serif");
        idx.textContent = `[${r},${c}]`;
        svg.appendChild(idx);
      }
    }

    // Movement arrows
    if (highlightMoves && highlightMoves.length > 0) {
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
      marker.setAttribute('id', `arrow-${containerId}`);
      marker.setAttribute('viewBox', '0 0 10 10');
      marker.setAttribute('refX', '8');
      marker.setAttribute('refY', '5');
      marker.setAttribute('markerWidth', '6');
      marker.setAttribute('markerHeight', '6');
      marker.setAttribute('orient', 'auto-start-reverse');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z');
      path.setAttribute('fill', moveType === 1 ? '#f59e0b' : '#22c55e');
      marker.appendChild(path);
      defs.appendChild(marker);
      svg.insertBefore(defs, svg.firstChild);

      for (const move of highlightMoves) {
        const x1 = padding + move.fromCol * cellSize + cellSize / 2;
        const y1 = padding + move.fromRow * cellSize + cellSize / 2;
        const x2 = padding + move.toCol * cellSize + cellSize / 2;
        const y2 = padding + move.toRow * cellSize + cellSize / 2;

        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.sqrt(dx * dx + dy * dy);
        const radius = cellSize * 0.36;
        if (len === 0) continue;

        const sx = x1 + (dx / len) * (radius + 3);
        const sy = y1 + (dy / len) * (radius + 3);
        const ex = x2 - (dx / len) * (radius + 8);
        const ey = y2 - (dy / len) * (radius + 8);

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', sx);
        line.setAttribute('y1', sy);
        line.setAttribute('x2', ex);
        line.setAttribute('y2', ey);
        line.setAttribute('stroke', moveType === 1 ? '#f59e0b' : '#22c55e');
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-dasharray', '4,3');
        line.setAttribute('marker-end', `url(#arrow-${containerId})`);
        line.setAttribute('opacity', '0.7');
        svg.appendChild(line);
      }
    }

    el.appendChild(svg);
  }

  function displayShiftResult({ initialGrid, afterRowShift, finalGrid, rowMovements, colMovements }) {
    const animContainer = wrapper.querySelector('#animation-container');
    animContainer.classList.add('hidden');

    const gridsContainer = wrapper.querySelector('#grids-container');
    gridsContainer.classList.remove('hidden');

    renderGrid('grid-before', initialGrid);
    renderGrid('grid-after-row', afterRowShift, rowMovements, 1);
    renderGrid('grid-after-col', finalGrid, colMovements, 2);

    wrapper.querySelectorAll('.stage-badge').forEach(b => b.classList.add('active'));
  }

  async function animateShift({ initialGrid, afterRowShift, finalGrid, rowMovements, colMovements, side }) {
    const gridsContainer = wrapper.querySelector('#grids-container');
    gridsContainer.classList.add('hidden');

    const animContainer = wrapper.querySelector('#animation-container');
    animContainer.classList.remove('hidden');

    const status = wrapper.querySelector('#anim-status');
    wrapper.querySelectorAll('.stage-badge').forEach(b => b.classList.remove('active'));

    wrapper.querySelector('#badge-initial').classList.add('active');
    status.textContent = 'Showing initial state...';
    renderGrid('grid-animation', initialGrid);
    await sleep(1500);

    wrapper.querySelector('#badge-stage1').classList.add('active');
    status.textContent = 'Stage 1: Row Shift in progress...';
    renderGrid('grid-animation', initialGrid, rowMovements, 1);
    await sleep(2000);

    status.textContent = 'Stage 1: Row Shift complete';
    renderGrid('grid-animation', afterRowShift);
    await sleep(1500);

    wrapper.querySelector('#badge-stage2').classList.add('active');
    status.textContent = 'Stage 2: Column Shift in progress...';
    renderGrid('grid-animation', afterRowShift, colMovements, 2);
    await sleep(2000);

    status.textContent = 'Shift complete';
    renderGrid('grid-animation', finalGrid);

    gridsContainer.classList.remove('hidden');
    renderGrid('grid-before', initialGrid);
    renderGrid('grid-after-row', afterRowShift, rowMovements, 1);
    renderGrid('grid-after-col', finalGrid, colMovements, 2);
  }

  function clear() {
    ['grid-before', 'grid-after-row', 'grid-after-col', 'grid-animation'].forEach(id => {
      const el = wrapper.querySelector(`#${id}`);
      if (el) el.innerHTML = '';
    });

    wrapper.querySelector('#animation-container').classList.add('hidden');
    wrapper.querySelectorAll('.stage-badge').forEach(b => b.classList.remove('active'));
    wrapper.querySelector('#badge-initial').classList.add('active');
    wrapper.querySelector('#anim-status').textContent = 'Ready';
  }

  return { displayShiftResult, animateShift, clear };
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
