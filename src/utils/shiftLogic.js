/**
 * ================================================================
 * shiftLogic.js — Pure Shift Algorithm (Testable)
 * Mesh Circular Shift Visualizer
 * Student: Ali Naqi — 23F-3052 — SE-6B
 * ================================================================
 * 
 * Implements the 2-stage circular q-shift on a 2D mesh:
 *   Stage 1 — Row Shift:    shift within row by (q mod sqrt(p)) positions
 *   Stage 2 — Column Shift: shift within column by floor(q / sqrt(p)) positions
 * 
 * Global mapping: node i sends data to node (i + q) mod p
 */

/**
 * Validate inputs p and q
 * @param {number} p - Number of nodes (must be perfect square, 4-64)
 * @param {number} q - Shift amount (1 to p-1)
 * @returns {{ valid: boolean, error: string|null }}
 */
export function validateInputs(p, q) {
  if (!Number.isInteger(p) || p < 4 || p > 64) {
    return { valid: false, error: 'p must be an integer between 4 and 64.' };
  }

  const sqrt = Math.sqrt(p);
  if (!Number.isInteger(sqrt)) {
    return { valid: false, error: 'p must be a perfect square (4, 9, 16, 25, 36, 49, 64).' };
  }

  if (!Number.isInteger(q) || q < 1 || q >= p) {
    return { valid: false, error: `q must be an integer between 1 and ${p - 1}.` };
  }

  return { valid: true, error: null };
}

/**
 * Compute the row and column shift amounts
 * @param {number} p - Number of nodes
 * @param {number} q - Shift amount
 * @returns {{ rowShift: number, colShift: number, side: number }}
 */
export function computeShiftAmounts(p, q) {
  const side = Math.sqrt(p);
  const rowShift = q % side;
  const colShift = Math.floor(q / side);
  return { rowShift, colShift, side };
}

/**
 * Generate the initial grid state
 * Each node's data = its index (row-major order)
 * @param {number} side - Grid side length
 * @returns {number[][]} 2D array of data values
 */
export function generateInitialGrid(side) {
  const grid = [];
  for (let r = 0; r < side; r++) {
    const row = [];
    for (let c = 0; c < side; c++) {
      row.push(r * side + c);
    }
    grid.push(row);
  }
  return grid;
}

/**
 * Perform Stage 1: Row Shift
 * Each node shifts its data within its row by rowShift positions to the right.
 * Node at (r, c) sends its data to (r, (c + rowShift) % side)
 * @param {number[][]} grid - Current grid state
 * @param {number} rowShift - Number of positions to shift right
 * @returns {{ grid: number[][], movements: Array }}
 */
export function performRowShift(grid, rowShift) {
  const side = grid.length;
  const newGrid = grid.map(row => [...row]);
  const movements = [];

  for (let r = 0; r < side; r++) {
    for (let c = 0; c < side; c++) {
      const newC = (c + rowShift) % side;
      newGrid[r][newC] = grid[r][c];
      
      if (c !== newC) {
        movements.push({
          fromRow: r, fromCol: c,
          toRow: r, toCol: newC,
          data: grid[r][c],
          stage: 1
        });
      }
    }
  }

  return { grid: newGrid, movements };
}

/**
 * Perform Stage 2: Column Shift
 * Each node shifts its data within its column by colShift positions downward.
 * Node at (r, c) sends its data to ((r + colShift) % side, c)
 * @param {number[][]} grid - Current grid state (after row shift)
 * @param {number} colShift - Number of positions to shift down
 * @returns {{ grid: number[][], movements: Array }}
 */
export function performColShift(grid, colShift) {
  const side = grid.length;
  const newGrid = grid.map(row => [...row]);
  const movements = [];

  for (let r = 0; r < side; r++) {
    for (let c = 0; c < side; c++) {
      const newR = (r + colShift) % side;
      newGrid[newR][c] = grid[r][c];

      if (r !== newR) {
        movements.push({
          fromRow: r, fromCol: c,
          toRow: newR, toCol: c,
          data: grid[r][c],
          stage: 2
        });
      }
    }
  }

  return { grid: newGrid, movements };
}

/**
 * Perform the complete 2-stage circular shift
 * @param {number} p - Number of nodes
 * @param {number} q - Shift amount
 * @returns {{ initialGrid, afterRowShift, finalGrid, rowMovements, colMovements, rowShift, colShift, side }}
 */
export function performFullShift(p, q) {
  const { rowShift, colShift, side } = computeShiftAmounts(p, q);
  const initialGrid = generateInitialGrid(side);

  const stage1 = performRowShift(initialGrid, rowShift);
  const stage2 = performColShift(stage1.grid, colShift);

  return {
    initialGrid,
    afterRowShift: stage1.grid,
    finalGrid: stage2.grid,
    rowMovements: stage1.movements,
    colMovements: stage2.movements,
    rowShift,
    colShift,
    side
  };
}

/**
 * Compute complexity comparison between Mesh and Ring
 * Ring: min(q, p - q)
 * Mesh: (q mod sqrt(p)) + floor(q / sqrt(p))
 * @param {number} p 
 * @param {number} q 
 * @returns {{ ringSteps, meshSteps, rowShift, colShift, side, meshSavings }}
 */
export function computeComplexity(p, q) {
  const side = Math.sqrt(p);
  const ringSteps = Math.min(q, p - q);
  const rowShift = q % side;
  const colShift = Math.floor(q / side);
  const meshSteps = rowShift + colShift;
  const meshSavings = ringSteps > 0 
    ? (((ringSteps - meshSteps) / ringSteps) * 100).toFixed(1)
    : '0.0';

  return {
    ringSteps,
    meshSteps,
    rowShift,
    colShift,
    side,
    meshSavings
  };
}

/**
 * Verify the shift result is correct
 * Node i's data should end up at node (i + q) mod p
 * @param {number[][]} finalGrid 
 * @param {number} p 
 * @param {number} q 
 * @returns {boolean}
 */
export function verifyShift(finalGrid, p, q) {
  const side = Math.sqrt(p);
  for (let r = 0; r < side; r++) {
    for (let c = 0; c < side; c++) {
      const nodeIndex = r * side + c;
      const dataValue = finalGrid[r][c];
      const expectedSource = ((nodeIndex - q) % p + p) % p;
      if (dataValue !== expectedSource) {
        return false;
      }
    }
  }
  return true;
}
