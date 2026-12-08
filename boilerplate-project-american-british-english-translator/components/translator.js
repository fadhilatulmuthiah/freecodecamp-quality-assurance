const americanOnly = require('./american-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require('./american-to-british-titles.js');
const britishOnly = require('./british-only.js');

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function preserveCase(source, replacement) {
  if (!source) return replacement;
  if (source === source.toUpperCase() && source.length > 1) {
    return replacement.toUpperCase();
  }
  if (source[0] === source[0].toUpperCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

class Translator {
  buildMap(locale) {
    const map = new Map();

    if (locale === 'american-to-british') {
      for (const [k, v] of Object.entries(americanToBritishSpelling)) {
        map.set(k.toLowerCase(), v);
      }
      for (const [k, v] of Object.entries(americanOnly)) {
        map.set(k.toLowerCase(), v);
      }
      for (const [k, v] of Object.entries(americanToBritishTitles)) {
        map.set(k.toLowerCase(), v);
      }
    } else if (locale === 'british-to-american') {
      for (const [us, uk] of Object.entries(americanToBritishSpelling)) {
        map.set(uk.toLowerCase(), us);
      }
      for (const [k, v] of Object.entries(britishOnly)) {
        map.set(k.toLowerCase(), v);
      }
      for (const [usTitle, ukTitle] of Object.entries(americanToBritishTitles)) {
        map.set(ukTitle.toLowerCase(), usTitle);
      }
    }

    return map;
  }

  translate(text, locale, highlight = false) {
    if (locale !== 'american-to-british' && locale !== 'british-to-american') {
      return null;
    }

    const wrap = (val) => (highlight ? `<span class="highlight">${val}</span>` : val);

    const dict = this.buildMap(locale);
    const sortedKeys = Array.from(dict.keys()).sort((a, b) => b.length - a.length);

    let result = text;
    let translatedCount = 0;

    // 1. Terjemahkan frasa / kata / title dari dictionary (prioritas frasa terpanjang)
    for (const key of sortedKeys) {
      const target = dict.get(key);
      const isTitle = key.endsWith('.') || (locale === 'british-to-american' && ['mr', 'mrs', 'ms', 'mx', 'dr', 'prof'].includes(key));

      let patternStr;
      if (isTitle) {
        if (key.endsWith('.')) {
          patternStr = `(?:^|(?<=\\s))${escapeRegExp(key)}(?=\\s|$|[.,!?;:])`;
        } else {
          patternStr = `(?:^|(?<=\\s))${escapeRegExp(key)}(?=\\s|$|[.,!?;:])`;
        }
      } else {
        patternStr = `(?<![A-Za-z0-9-])${escapeRegExp(key)}(?![A-Za-z0-9-])`;
      }

      const regex = new RegExp(patternStr, 'gi');
      result = result.replace(regex, (matched, offset, fullStr) => {
        if (fullStr.slice(Math.max(0, offset - 25), offset).includes('<span class="highlight">')) {
          return matched;
        }
        translatedCount++;
        const cased = preserveCase(matched, target);
        return wrap(cased);
      });
    }

    // 2. Terjemahkan format waktu (american: 12:15 -> british: 12.15; british: 4.30 -> american: 4:30)
    if (locale === 'american-to-british') {
      result = result.replace(/\b(\d{1,2}):(\d{2})\b/g, (match, h, m) => {
        translatedCount++;
        return wrap(`${h}.${m}`);
      });
    } else if (locale === 'british-to-american') {
      result = result.replace(/\b(\d{1,2})\.(\d{2})\b/g, (match, h, m) => {
        translatedCount++;
        return wrap(`${h}:${m}`);
      });
    }

    if (translatedCount === 0) {
      return 'Everything looks good to me!';
    }

    return result;
  }
}

module.exports = Translator;