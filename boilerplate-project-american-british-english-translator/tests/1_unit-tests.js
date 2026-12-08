const chai = require('chai');
const assert = chai.assert;

const Translator = require('../components/translator.js');
const translator = new Translator();

suite('Unit Tests', () => {
  test('Translate Mangoes are my favorite fruit. to British English', function (done) {
    const res = translator.translate('Mangoes are my favorite fruit.', 'american-to-british');
    assert.equal(res, 'Mangoes are my favourite fruit.');
    done();
  });

  test('Translate I ate yogurt for breakfast. to British English', function (done) {
    const res = translator.translate('I ate yogurt for breakfast.', 'american-to-british');
    assert.equal(res, 'I ate yoghurt for breakfast.');
    done();
  });

  test("Translate We had a party at my friend's condo. to British English", function (done) {
    const res = translator.translate("We had a party at my friend's condo.", 'american-to-british');
    assert.equal(res, "We had a party at my friend's flat.");
    done();
  });

  test('Translate Can you toss this in the trashcan for me? to British English', function (done) {
    const res = translator.translate('Can you toss this in the trashcan for me?', 'american-to-british');
    assert.equal(res, 'Can you toss this in the bin for me?');
    done();
  });

  test('Translate The parking lot was full. to British English', function (done) {
    const res = translator.translate('The parking lot was full.', 'american-to-british');
    assert.equal(res, 'The car park was full.');
    done();
  });

  test('Translate Like a high tech Rube Goldberg machine. to British English', function (done) {
    const res = translator.translate('Like a high tech Rube Goldberg machine.', 'american-to-british');
    assert.equal(res, 'Like a high tech Heath Robinson device.');
    done();
  });

  test('Translate To play hooky means to skip class or work. to British English', function (done) {
    const res = translator.translate('To play hooky means to skip class or work.', 'american-to-british');
    assert.equal(res, 'To bunk off means to skip class or work.');
    done();
  });

  test('Translate No Mr. Bond, I expect you to die. to British English', function (done) {
    const res = translator.translate('No Mr. Bond, I expect you to die.', 'american-to-british');
    assert.equal(res, 'No Mr Bond, I expect you to die.');
    done();
  });

  test('Translate Dr. Grosh will see you now. to British English', function (done) {
    const res = translator.translate('Dr. Grosh will see you now.', 'american-to-british');
    assert.equal(res, 'Dr Grosh will see you now.');
    done();
  });

  test('Translate Lunch is at 12:15 today. to British English', function (done) {
    const res = translator.translate('Lunch is at 12:15 today.', 'american-to-british');
    assert.equal(res, 'Lunch is at 12.15 today.');
    done();
  });

  test('Translate We watched the footie match for a while. to American English', function (done) {
    const res = translator.translate('We watched the footie match for a while.', 'british-to-american');
    assert.equal(res, 'We watched the soccer match for a while.');
    done();
  });

  test('Translate Paracetamol takes up to an hour to work. to American English', function (done) {
    const res = translator.translate('Paracetamol takes up to an hour to work.', 'british-to-american');
    assert.equal(res, 'Tylenol takes up to an hour to work.');
    done();
  });

  test('Translate First, caramelise the onions. to American English', function (done) {
    const res = translator.translate('First, caramelise the onions.', 'british-to-american');
    assert.equal(res, 'First, caramelize the onions.');
    done();
  });

  test('Translate I spent the bank holiday at the funfair. to American English', function (done) {
    const res = translator.translate('I spent the bank holiday at the funfair.', 'british-to-american');
    assert.equal(res, 'I spent the public holiday at the carnival.');
    done();
  });

  test('Translate I had a bicky then went to the chippy. to American English', function (done) {
    const res = translator.translate('I had a bicky then went to the chippy.', 'british-to-american');
    assert.equal(res, 'I had a cookie then went to the fish-and-chip shop.');
    done();
  });

  test("Translate I've just got bits and bobs in my bum bag. to American English", function (done) {
    const res = translator.translate("I've just got bits and bobs in my bum bag.", 'british-to-american');
    assert.equal(res, "I've just got odds and ends in my fanny pack.");
    done();
  });

  test('Translate The car boot sale at Boxted Airfield was called off. to American English', function (done) {
    const res = translator.translate('The car boot sale at Boxted Airfield was called off.', 'british-to-american');
    assert.equal(res, 'The swap meet at Boxted Airfield was called off.');
    done();
  });

  test('Translate Have you met Mrs Kalyani? to American English', function (done) {
    const res = translator.translate('Have you met Mrs Kalyani?', 'british-to-american');
    assert.equal(res, 'Have you met Mrs. Kalyani?');
    done();
  });

  test("Translate Prof Joyner of King's College, London. to American English", function (done) {
    const res = translator.translate("Prof Joyner of King's College, London.", 'british-to-american');
    assert.equal(res, "Prof. Joyner of King's College, London.");
    done();
  });

  test('Translate Tea time is usually around 4 or 4.30. to American English', function (done) {
    const res = translator.translate('Tea time is usually around 4 or 4.30.', 'british-to-american');
    assert.equal(res, 'Tea time is usually around 4 or 4:30.');
    done();
  });

  test('Highlight translation in Mangoes are my favorite fruit.', function (done) {
    const res = translator.translate('Mangoes are my favorite fruit.', 'american-to-british', true);
    assert.equal(res, 'Mangoes are my <span class="highlight">favourite</span> fruit.');
    done();
  });

  test('Highlight translation in I ate yogurt for breakfast.', function (done) {
    const res = translator.translate('I ate yogurt for breakfast.', 'american-to-british', true);
    assert.equal(res, 'I ate <span class="highlight">yoghurt</span> for breakfast.');
    done();
  });

  test('Highlight translation in We watched the footie match for a while.', function (done) {
    const res = translator.translate('We watched the footie match for a while.', 'british-to-american', true);
    assert.equal(res, 'We watched the <span class="highlight">soccer</span> match for a while.');
    done();
  });

  test('Highlight translation in Paracetamol takes up to an hour to work.', function (done) {
    const res = translator.translate('Paracetamol takes up to an hour to work.', 'british-to-american', true);
    assert.equal(res, '<span class="highlight">Tylenol</span> takes up to an hour to work.');
    done();
  });
});