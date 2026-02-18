import { useState, useCallback, useEffect } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export type Difficulty = 'beginner' | 'intermediate' | 'expert';

export interface DifficultyConfig {
  rows: number;
  cols: number;
  mines: number;
  label: string;
}

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  beginner:     { rows: 9,  cols: 9,  mines: 10, label: 'Beginner' },
  intermediate: { rows: 16, cols: 16, mines: 40, label: 'Intermediate' },
  expert:       { rows: 16, cols: 30, mines: 99, label: 'Expert' },
};

export type CellState = 'hidden' | 'revealed' | 'flagged' | 'question';

export interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  state: CellState;
  adjacentMines: number;
}

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export interface MinesweeperState {
  grid: Cell[][];
  status: GameStatus;
  minesLeft: number;
  elapsedTime: number;
  difficulty: Difficulty;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function createEmptyGrid(rows: number, cols: number): Cell[][] {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col): Cell => ({
      row,
      col,
      isMine: false,
      state: 'hidden',
      adjacentMines: 0,
    }))
  );
}

function placeMines(grid: Cell[][], mines: number, safeRow: number, safeCol: number): Cell[][] {
  const rows = grid.length;
  const cols = grid[0].length;
  const newGrid = grid.map(r => r.map(c => ({ ...c })));

  // Build a pool of valid positions (exclude the first-click cell and its neighbours)
  const forbidden = new Set<string>();
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const nr = safeRow + dr;
      const nc = safeCol + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        forbidden.add(`${nr},${nc}`);
      }
    }
  }

  let placed = 0;
  while (placed < mines) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    const key = `${r},${c}`;
    if (!newGrid[r][c].isMine && !forbidden.has(key)) {
      newGrid[r][c].isMine = true;
      placed++;
    }
  }

  // Calculate adjacentMines for every cell
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!newGrid[r][c].isMine) {
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && newGrid[nr][nc].isMine) {
              count++;
            }
          }
        }
        newGrid[r][c].adjacentMines = count;
      }
    }
  }

  return newGrid;
}

function floodReveal(grid: Cell[][], startRow: number, startCol: number): Cell[][] {
  const rows = grid.length;
  const cols = grid[0].length;
  const newGrid = grid.map(r => r.map(c => ({ ...c })));

  const stack: [number, number][] = [[startRow, startCol]];
  const visited = new Set<string>();

  while (stack.length > 0) {
    const [r, c] = stack.pop()!;
    const key = `${r},${c}`;
    if (visited.has(key)) continue;
    visited.add(key);

    const cell = newGrid[r][c];
    if (cell.state === 'flagged' || cell.state === 'question') continue;
    if (cell.isMine) continue;

    cell.state = 'revealed';

    // Only spread from blank cells (0 adjacent mines)
    if (cell.adjacentMines === 0) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            const neighbour = newGrid[nr][nc];
            if (neighbour.state === 'hidden' && !visited.has(`${nr},${nc}`)) {
              stack.push([nr, nc]);
            }
          }
        }
      }
    }
  }

  return newGrid;
}

function revealAllMines(grid: Cell[][], triggeredRow: number, triggeredCol: number): Cell[][] {
  return grid.map(row =>
    row.map(cell => {
      if (cell.isMine) {
        // The mine that was hit gets a special 'revealed' state
        if (cell.row === triggeredRow && cell.col === triggeredCol) {
          return { ...cell, state: 'revealed' };
        }
        // Flagged mines stay flagged (correct guess)
        if (cell.state === 'flagged') return cell;
        // Other mines get revealed
        return { ...cell, state: 'revealed' };
      }
      // Wrong flags get revealed too (so user can see mistakes)
      if (cell.state === 'flagged' && !cell.isMine) {
        return { ...cell, state: 'revealed' };
      }
      return cell;
    })
  );
}

function checkWin(grid: Cell[][]): boolean {
  for (const row of grid) {
    for (const cell of row) {
      // Every non-mine cell must be revealed
      if (!cell.isMine && cell.state !== 'revealed') return false;
    }
  }
  return true;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useMinesweeper(initialDifficulty: Difficulty = 'beginner') {
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [grid, setGrid] = useState<Cell[][]>(() => {
    const cfg = DIFFICULTY_CONFIGS[initialDifficulty];
    return createEmptyGrid(cfg.rows, cfg.cols);
  });
  const [status, setStatus] = useState<GameStatus>('idle');
  const [minesLeft, setMinesLeft] = useState<number>(DIFFICULTY_CONFIGS[initialDifficulty].mines);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [triggeredMine, setTriggeredMine] = useState<{ row: number; col: number } | null>(null);

  // Timer
  useEffect(() => {
    if (status !== 'playing') return;
    const interval = setInterval(() => {
      setElapsedTime(t => Math.min(t + 1, 999));
    }, 1000);
    return () => clearInterval(interval);
  }, [status]);

  const resetGame = useCallback((newDifficulty?: Difficulty) => {
    const d = newDifficulty ?? difficulty;
    if (newDifficulty) setDifficulty(newDifficulty);
    const cfg = DIFFICULTY_CONFIGS[d];
    setGrid(createEmptyGrid(cfg.rows, cfg.cols));
    setStatus('idle');
    setMinesLeft(cfg.mines);
    setElapsedTime(0);
    setTriggeredMine(null);
  }, [difficulty]);

  const revealCell = useCallback((row: number, col: number) => {
    setGrid(prevGrid => {
      const cell = prevGrid[row][col];

      // Ignore already revealed / flagged cells
      if (cell.state === 'revealed' || cell.state === 'flagged') return prevGrid;

      // First click: place mines (safe first click)
      let workingGrid = prevGrid;
      if (status === 'idle') {
        setStatus('playing');
        workingGrid = placeMines(prevGrid, DIFFICULTY_CONFIGS[difficulty].mines, row, col);
      }

      const targetCell = workingGrid[row][col];

      if (targetCell.isMine) {
        // Game over
        const explodedGrid = revealAllMines(workingGrid, row, col);
        setStatus('lost');
        setTriggeredMine({ row, col });
        return explodedGrid;
      }

      // Flood reveal
      const revealedGrid = floodReveal(workingGrid, row, col);

      if (checkWin(revealedGrid)) {
        setStatus('won');
        // Auto-flag remaining mines on win
        const wonGrid = revealedGrid.map(r =>
          r.map(c => (c.isMine && c.state !== 'flagged' ? { ...c, state: 'flagged' as CellState } : c))
        );
        setMinesLeft(0);
        return wonGrid;
      }

      return revealedGrid;
    });
  }, [difficulty, status]);

  const toggleFlag = useCallback((row: number, col: number) => {
    setGrid(prevGrid => {
      const cell = prevGrid[row][col];
      if (cell.state === 'revealed') return prevGrid;

      const newGrid = prevGrid.map(r => r.map(c => ({ ...c })));
      const target = newGrid[row][col];

      if (target.state === 'hidden') {
        target.state = 'flagged';
        setMinesLeft(m => m - 1);
      } else if (target.state === 'flagged') {
        target.state = 'question';
        setMinesLeft(m => m + 1);
      } else if (target.state === 'question') {
        target.state = 'hidden';
      }

      return newGrid;
    });
  }, []);

  // Chord: reveal all neighbours of a revealed numbered cell if flags match
  const chordReveal = useCallback((row: number, col: number) => {
    setGrid(prevGrid => {
      const cell = prevGrid[row][col];
      if (cell.state !== 'revealed' || cell.adjacentMines === 0) return prevGrid;

      const rows = prevGrid.length;
      const cols = prevGrid[0].length;
      let flagCount = 0;
      const toReveal: [number, number][] = [];

      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = row + dr;
          const nc = col + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            const n = prevGrid[nr][nc];
            if (n.state === 'flagged') flagCount++;
            else if (n.state === 'hidden') toReveal.push([nr, nc]);
          }
        }
      }

      if (flagCount !== cell.adjacentMines) return prevGrid;

      let workingGrid = prevGrid;
      let hitMine = false;
      let mineRow = -1, mineCol = -1;

      for (const [nr, nc] of toReveal) {
        if (workingGrid[nr][nc].isMine) {
          hitMine = true;
          mineRow = nr;
          mineCol = nc;
          break;
        }
        workingGrid = floodReveal(workingGrid, nr, nc);
      }

      if (hitMine) {
        const explodedGrid = revealAllMines(workingGrid, mineRow, mineCol);
        setStatus('lost');
        setTriggeredMine({ row: mineRow, col: mineCol });
        return explodedGrid;
      }

      if (checkWin(workingGrid)) {
        setStatus('won');
        const wonGrid = workingGrid.map(r =>
          r.map(c => (c.isMine && c.state !== 'flagged' ? { ...c, state: 'flagged' as CellState } : c))
        );
        setMinesLeft(0);
        return wonGrid;
      }

      return workingGrid;
    });
  }, []);

  return {
    grid,
    status,
    minesLeft,
    elapsedTime,
    difficulty,
    triggeredMine,
    revealCell,
    toggleFlag,
    chordReveal,
    resetGame,
  };
}
