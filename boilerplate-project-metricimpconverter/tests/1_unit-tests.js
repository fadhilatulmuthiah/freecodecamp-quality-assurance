const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function () {
  test('convertHandler should correctly read a whole number input.', function (done) {
    assert.strictEqual(convertHandler.getNum('32L'), 32);
    done();
  });

  test('convertHandler should correctly read a decimal number input.', function (done) {
    assert.strictEqual(convertHandler.getNum('3.2L'), 3.2);
    done();
  });

  test('convertHandler should correctly read a fractional input.', function (done) {
    assert.strictEqual(convertHandler.getNum('1/2L'), 0.5);
    done();
  });

  test('convertHandler should correctly read a fractional input with a decimal.', function (done) {
    assert.approximately(convertHandler.getNum('2.5/6L'), 2.5 / 6, 1e-6);
    done();
  });

  test('convertHandler should correctly return an error on a double-fraction (i.e. 3/2/3).', function (done) {
    assert.isNull(convertHandler.getNum('3/2/3L'));
    done();
  });

  test('convertHandler should correctly default to a numerical input of 1 when no numerical input is provided.', function (done) {
    assert.strictEqual(convertHandler.getNum('L'), 1);
    done();
  });

  test('convertHandler should correctly read each valid input unit.', function (done) {
    const inputUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg', 'GAL', 'L', 'MI', 'KM', 'LBS', 'KG'];
    const expectedUnits = ['gal', 'L', 'mi', 'km', 'lbs', 'kg', 'gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    inputUnits.forEach((unit, idx) => {
      assert.strictEqual(convertHandler.getUnit(unit), expectedUnits[idx]);
    });
    done();
  });

  test('convertHandler should correctly return an error for an invalid input unit.', function (done) {
    assert.isNull(convertHandler.getUnit('32g'));
    done();
  });

  test('convertHandler should return the correct return unit for each valid input unit.', function (done) {
    assert.strictEqual(convertHandler.getReturnUnit('gal'), 'L');
    assert.strictEqual(convertHandler.getReturnUnit('L'), 'gal');
    assert.strictEqual(convertHandler.getReturnUnit('mi'), 'km');
    assert.strictEqual(convertHandler.getReturnUnit('km'), 'mi');
    assert.strictEqual(convertHandler.getReturnUnit('lbs'), 'kg');
    assert.strictEqual(convertHandler.getReturnUnit('kg'), 'lbs');
    done();
  });

  test('convertHandler should correctly return the spelled-out string unit for each valid input unit.', function (done) {
    assert.strictEqual(convertHandler.spellOutUnit('gal'), 'gallons');
    assert.strictEqual(convertHandler.spellOutUnit('L'), 'liters');
    assert.strictEqual(convertHandler.spellOutUnit('mi'), 'miles');
    assert.strictEqual(convertHandler.spellOutUnit('km'), 'kilometers');
    assert.strictEqual(convertHandler.spellOutUnit('lbs'), 'pounds');
    assert.strictEqual(convertHandler.spellOutUnit('kg'), 'kilograms');
    done();
  });

  test('convertHandler should correctly convert gal to L.', function (done) {
    assert.strictEqual(convertHandler.convert(1, 'gal'), 3.78541);
    done();
  });

  test('convertHandler should correctly convert L to gal.', function (done) {
    assert.strictEqual(convertHandler.convert(3.78541, 'L'), 1);
    done();
  });

  test('convertHandler should correctly convert mi to km.', function (done) {
    assert.strictEqual(convertHandler.convert(1, 'mi'), 1.60934);
    done();
  });

  test('convertHandler should correctly convert km to mi.', function (done) {
    assert.strictEqual(convertHandler.convert(1.60934, 'km'), 1);
    done();
  });

  test('convertHandler should correctly convert lbs to kg.', function (done) {
    assert.strictEqual(convertHandler.convert(1, 'lbs'), 0.45359);
    done();
  });

  test('convertHandler should correctly convert kg to lbs.', function (done) {
    assert.strictEqual(convertHandler.convert(0.453592, 'kg'), 1);
    done();
  });
});