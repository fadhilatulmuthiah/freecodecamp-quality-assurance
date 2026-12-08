'use strict';

const SudokuSolver = require('../controllers/sudoku-solver.js');

module.exports = function (app) {
  const solver = new SudokuSolver();

  app.route('/api/check').post((req, res) => {
    const { puzzle, coordinate, value } = req.body;

    if (!puzzle || !coordinate || value === undefined || value === null || String(value) === '') {
      return res.json({ error: 'Required field(s) missing' });
    }

    const validation = solver.validate(puzzle);
    if (!validation.valid) {
      return res.json({ error: validation.error });
    }

    if (typeof coordinate !== 'string' || !/^[A-Ia-i][1-9]$/.test(coordinate.trim())) {
      return res.json({ error: 'Invalid coordinate' });
    }

    const valStr = String(value).trim();
    if (!/^[1-9]$/.test(valStr)) {
      return res.json({ error: 'Invalid value' });
    }

    const cleanCoord = coordinate.trim();
    const rowLetter = cleanCoord[0].toUpperCase();
    const colNumber = Number(cleanCoord[1]);
    const rowIdx = solver.getRowIndex(rowLetter);
    const colIdx = solver.getColIndex(colNumber);
    const cellIdx = rowIdx * 9 + colIdx;

    if (puzzle[cellIdx] === valStr) {
      return res.json({ valid: true });
    }

    const conflicts = [];
    if (!solver.checkRowPlacement(puzzle, rowLetter, colNumber, valStr)) {
      conflicts.push('row');
    }
    if (!solver.checkColPlacement(puzzle, rowLetter, colNumber, valStr)) {
      conflicts.push('column');
    }
    if (!solver.checkRegionPlacement(puzzle, rowLetter, colNumber, valStr)) {
      conflicts.push('region');
    }

    if (conflicts.length === 0) {
      return res.json({ valid: true });
    }

    return res.json({
      valid: false,
      conflict: conflicts
    });
  });

  app.route('/api/solve').post((req, res) => {
    const { puzzle } = req.body;

    if (!puzzle) {
      return res.json({ error: 'Required field missing' });
    }

    const validation = solver.validate(puzzle);
    if (!validation.valid) {
      return res.json({ error: validation.error });
    }

    const result = solver.solve(puzzle);
    if (result.error) {
      return res.json({ error: result.error });
    }

    return res.json({ solution: result.solution });
  });
};