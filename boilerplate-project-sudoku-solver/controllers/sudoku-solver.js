class SudokuSolver {
  validate(puzzleString) {
    if (typeof puzzleString !== 'string') {
      return { valid: false, error: 'Invalid characters in puzzle' };
    }

    if (puzzleString.length !== 81) {
      return {
        valid: false,
        error: 'Expected puzzle to be 81 characters long'
      };
    }

    if (!/^[1-9.]+$/.test(puzzleString)) {
      return { valid: false, error: 'Invalid characters in puzzle' };
    }

    return { valid: true };
  }

  getRowIndex(row) {
    if (typeof row !== 'string') return -1;
    const upper = row.toUpperCase();
    const rows = 'ABCDEFGHI';
    return rows.indexOf(upper);
  }

  getColIndex(column) {
    const colNum = Number(column);
    if (!Number.isInteger(colNum) || colNum < 1 || colNum > 9) {
      return -1;
    }
    return colNum - 1;
  }

  checkRowPlacement(puzzleString, row, column, value) {
    const rowIdx = this.getRowIndex(row);
    const colIdx = this.getColIndex(column);
    const valStr = String(value);

    if (rowIdx === -1 || colIdx === -1 || !/^[1-9]$/.test(valStr)) {
      return false;
    }

    const start = rowIdx * 9;
    for (let c = 0; c < 9; c++) {
      if (c === colIdx) continue;
      if (puzzleString[start + c] === valStr) {
        return false;
      }
    }

    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    const rowIdx = this.getRowIndex(row);
    const colIdx = this.getColIndex(column);
    const valStr = String(value);

    if (rowIdx === -1 || colIdx === -1 || !/^[1-9]$/.test(valStr)) {
      return false;
    }

    for (let r = 0; r < 9; r++) {
      if (r === rowIdx) continue;
      if (puzzleString[r * 9 + colIdx] === valStr) {
        return false;
      }
    }

    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    const rowIdx = this.getRowIndex(row);
    const colIdx = this.getColIndex(column);
    const valStr = String(value);

    if (rowIdx === -1 || colIdx === -1 || !/^[1-9]$/.test(valStr)) {
      return false;
    }

    const regionRowStart = Math.floor(rowIdx / 3) * 3;
    const regionColStart = Math.floor(colIdx / 3) * 3;

    for (let r = regionRowStart; r < regionRowStart + 3; r++) {
      for (let c = regionColStart; c < regionColStart + 3; c++) {
        if (r === rowIdx && c === colIdx) continue;
        if (puzzleString[r * 9 + c] === valStr) {
          return false;
        }
      }
    }

    return true;
  }

  isInitialBoardValid(puzzleString) {
    const rows = 'ABCDEFGHI';
    for (let idx = 0; idx < 81; idx++) {
      const ch = puzzleString[idx];
      if (ch === '.') continue;
      const r = Math.floor(idx / 9);
      const c = idx % 9;
      const rowLetter = rows[r];
      const colNumber = c + 1;

      if (
        !this.checkRowPlacement(puzzleString, rowLetter, colNumber, ch) ||
        !this.checkColPlacement(puzzleString, rowLetter, colNumber, ch) ||
        !this.checkRegionPlacement(puzzleString, rowLetter, colNumber, ch)
      ) {
        return false;
      }
    }
    return true;
  }

  solve(puzzleString) {
    const validation = this.validate(puzzleString);
    if (!validation.valid) {
      return { error: validation.error };
    }

    if (!this.isInitialBoardValid(puzzleString)) {
      return { error: 'Puzzle cannot be solved' };
    }

    const board = puzzleString.split('');
    const rows = 'ABCDEFGHI';

    const backtrack = () => {
      const emptyIndex = board.indexOf('.');
      if (emptyIndex === -1) {
        return true;
      }

      const r = Math.floor(emptyIndex / 9);
      const c = emptyIndex % 9;
      const rowLetter = rows[r];
      const colNumber = c + 1;

      for (let num = 1; num <= 9; num++) {
        const val = String(num);
        const currentBoardStr = board.join('');
        if (
          this.checkRowPlacement(currentBoardStr, rowLetter, colNumber, val) &&
          this.checkColPlacement(currentBoardStr, rowLetter, colNumber, val) &&
          this.checkRegionPlacement(currentBoardStr, rowLetter, colNumber, val)
        ) {
          board[emptyIndex] = val;
          if (backtrack()) {
            return true;
          }
          board[emptyIndex] = '.';
        }
      }

      return false;
    };

    const solved = backtrack();
    if (!solved) {
      return { error: 'Puzzle cannot be solved' };
    }

    return { solution: board.join('') };
  }
}

module.exports = SudokuSolver;