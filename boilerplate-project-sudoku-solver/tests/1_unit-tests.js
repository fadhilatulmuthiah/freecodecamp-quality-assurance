const chai = require('chai');
const assert = chai.assert;

const Solver = require('../controllers/sudoku-solver.js');
const { puzzlesAndSolutions } = require('../controllers/puzzle-strings.js');

const solver = new Solver();

suite('Unit Tests', () => {
  const validPuzzle = puzzlesAndSolutions[0][0];
  const validSolution = puzzlesAndSolutions[0][1];

  test('Logic handles a valid puzzle string of 81 characters', function (done) {
    assert.deepEqual(solver.validate(validPuzzle), { valid: true });
    done();
  });

  test('Logic handles a puzzle string with invalid characters (not 1-9 or .)', function (done) {
    const badChars = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37a';
    assert.deepEqual(solver.validate(badChars), {
      valid: false,
      error: 'Invalid characters in puzzle'
    });
    done();
  });

  test('Logic handles a puzzle string that is not 81 characters in length', function (done) {
    const shortPuzzle = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37';
    assert.deepEqual(solver.validate(shortPuzzle), {
      valid: false,
      error: 'Expected puzzle to be 81 characters long'
    });
    done();
  });

  test('Logic handles a valid row placement', function (done) {
    assert.isTrue(solver.checkRowPlacement(validPuzzle, 'A', 2, '3'));
    done();
  });

  test('Logic handles an invalid row placement', function (done) {
    assert.isFalse(solver.checkRowPlacement(validPuzzle, 'A', 2, '1'));
    done();
  });

  test('Logic handles a valid column placement', function (done) {
    assert.isTrue(solver.checkColPlacement(validPuzzle, 'A', 2, '3'));
    done();
  });

  test('Logic handles an invalid column placement', function (done) {
    assert.isFalse(solver.checkColPlacement(validPuzzle, 'A', 2, '6'));
    done();
  });

  test('Logic handles a valid region (3x3 grid) placement', function (done) {
    assert.isTrue(solver.checkRegionPlacement(validPuzzle, 'A', 2, '3'));
    done();
  });

  test('Logic handles an invalid region (3x3 grid) placement', function (done) {
    assert.isFalse(solver.checkRegionPlacement(validPuzzle, 'A', 2, '2'));
    done();
  });

  test('Valid puzzle strings pass the solver', function (done) {
    const res = solver.solve(validPuzzle);
    assert.property(res, 'solution');
    assert.equal(res.solution.length, 81);
    done();
  });

  test('Invalid puzzle strings fail the solver', function (done) {
    const unsolvable = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.371';
    const res = solver.solve(unsolvable);
    assert.property(res, 'error');
    assert.equal(res.error, 'Puzzle cannot be solved');
    done();
  });

  test('Solver returns the expected solution for an incomplete puzzle', function (done) {
    const res = solver.solve(validPuzzle);
    assert.equal(res.solution, validSolution);
    done();
  });
});