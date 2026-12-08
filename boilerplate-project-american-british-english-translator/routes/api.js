'use strict';

const Translator = require('../components/translator.js');

module.exports = function (app) {
  const translator = new Translator();

  app.route('/api/translate').post((req, res) => {
    const { text, locale } = req.body;

    if (text === undefined || text === null || locale === undefined || locale === null) {
      return res.json({ error: 'Required field(s) missing' });
    }

    if (String(text) === '') {
      return res.json({ error: 'No text to translate' });
    }

    if (locale !== 'american-to-british' && locale !== 'british-to-american') {
      return res.json({ error: 'Invalid value for locale field' });
    }

    const translation = translator.translate(String(text), locale, true);
    return res.json({
      text: String(text),
      translation
    });
  });
};