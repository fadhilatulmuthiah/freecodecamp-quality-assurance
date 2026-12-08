function ConvertHandler() {
  const splitInput = function (input) {
    if (typeof input !== 'string') {
      return { numStr: '', unitStr: '' };
    }
    const match = input.match(/[a-zA-Z]+/);
    if (!match) {
      return { numStr: input.trim(), unitStr: '' };
    }
    const index = match.index;
    return {
      numStr: input.slice(0, index).trim(),
      unitStr: input.slice(index).trim()
    };
  };

  const parseFractionOrNumber = function (numStr) {
    const parts = numStr.split('/');
    if (parts.length > 2) {
      return null;
    }

    const isValidDecimalToken = (token) => /^\d+(\.\d+)?$/.test(token);

    if (parts.length === 1) {
      if (!isValidDecimalToken(parts[0])) {
        return null;
      }
      const value = parseFloat(parts[0]);
      return Number.isFinite(value) ? value : null;
    }

    const [numeratorStr, denominatorStr] = parts;
    if (!isValidDecimalToken(numeratorStr) || !isValidDecimalToken(denominatorStr)) {
      return null;
    }

    const numerator = parseFloat(numeratorStr);
    const denominator = parseFloat(denominatorStr);

    if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
      return null;
    }

    return numerator / denominator;
  };

  this.getNum = function (input) {
    const { numStr } = splitInput(input);
    if (numStr === '') {
      return 1;
    }
    return parseFractionOrNumber(numStr);
  };

  this.getUnit = function (input) {
    const { unitStr } = splitInput(input);
    if (!unitStr) {
      return null;
    }

    const normalized = unitStr.toLowerCase();
    const validUnits = {
      gal: 'gal',
      l: 'L',
      mi: 'mi',
      km: 'km',
      lbs: 'lbs',
      kg: 'kg'
    };

    return validUnits[normalized] || null;
  };

  this.getReturnUnit = function (initUnit) {
    const returnMap = {
      gal: 'L',
      L: 'gal',
      mi: 'km',
      km: 'mi',
      lbs: 'kg',
      kg: 'lbs'
    };

    return returnMap[initUnit] || null;
  };

  this.spellOutUnit = function (unit) {
    const spellMap = {
      gal: 'gallons',
      L: 'liters',
      mi: 'miles',
      km: 'kilometers',
      lbs: 'pounds',
      kg: 'kilograms'
    };

    return spellMap[unit] || null;
  };

  this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    switch (initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      default:
        return null;
    }

    return Number(result.toFixed(5));
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    const initUnitString = this.spellOutUnit(initUnit);
    const returnUnitString = this.spellOutUnit(returnUnit);

    return `${initNum} ${initUnitString} converts to ${returnNum} ${returnUnitString}`;
  };
}

module.exports = ConvertHandler;