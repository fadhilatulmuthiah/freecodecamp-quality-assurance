'use strict';

const { MongoClient, ObjectId } = require('mongodb');

module.exports = function (app) {
  let booksCollection;

  async function getCollection() {
    if (booksCollection) {
      return booksCollection;
    }
    const client = new MongoClient(process.env.DB);
    await client.connect();
    const db = client.db();
    booksCollection = db.collection('books');
    return booksCollection;
  }

  function isValidObjectId(id) {
    return typeof id === 'string' && ObjectId.isValid(id) && String(new ObjectId(id)) === id;
  }

  app
    .route('/api/books')
    .get(async function (req, res) {
      try {
        const col = await getCollection();
        const docs = await col.find({}).toArray();
        const result = docs.map((doc) => ({
          _id: doc._id,
          title: doc.title,
          commentcount: Array.isArray(doc.comments) ? doc.comments.length : 0
        }));
        return res.json(result);
      } catch (err) {
        return res.status(500).json({ error: 'database error' });
      }
    })

    .post(async function (req, res) {
      const { title } = req.body;
      if (!title || String(title).trim() === '') {
        return res.send('missing required field title');
      }

      try {
        const col = await getCollection();
        const doc = {
          title: String(title),
          comments: []
        };
        const insertRes = await col.insertOne(doc);
        return res.json({
          _id: insertRes.insertedId,
          title: doc.title
        });
      } catch (err) {
        return res.status(500).json({ error: 'database error' });
      }
    })

    .delete(async function (req, res) {
      try {
        const col = await getCollection();
        await col.deleteMany({});
        return res.send('complete delete successful');
      } catch (err) {
        return res.status(500).json({ error: 'database error' });
      }
    });

  app
    .route('/api/books/:id')
    .get(async function (req, res) {
      const { id } = req.params;
      if (!isValidObjectId(id)) {
        return res.send('no book exists');
      }

      try {
        const col = await getCollection();
        const book = await col.findOne({ _id: new ObjectId(id) });
        if (!book) {
          return res.send('no book exists');
        }
        return res.json({
          _id: book._id,
          title: book.title,
          comments: Array.isArray(book.comments) ? book.comments : []
        });
      } catch (err) {
        return res.status(500).json({ error: 'database error' });
      }
    })

    .post(async function (req, res) {
      const { id } = req.params;
      const { comment } = req.body;

      if (!comment || String(comment).trim() === '') {
        return res.send('missing required field comment');
      }

      if (!isValidObjectId(id)) {
        return res.send('no book exists');
      }

      try {
        const col = await getCollection();
        const objectId = new ObjectId(id);
        const updateRes = await col.findOneAndUpdate(
          { _id: objectId },
          { $push: { comments: String(comment) } },
          { returnDocument: 'after' }
        );

        const updatedBook = updateRes && updateRes.value ? updateRes.value : updateRes;
        if (!updatedBook || !updatedBook._id) {
          return res.send('no book exists');
        }

        return res.json({
          _id: updatedBook._id,
          title: updatedBook.title,
          comments: Array.isArray(updatedBook.comments) ? updatedBook.comments : []
        });
      } catch (err) {
        return res.status(500).json({ error: 'database error' });
      }
    })

    .delete(async function (req, res) {
      const { id } = req.params;
      if (!isValidObjectId(id)) {
        return res.send('no book exists');
      }

      try {
        const col = await getCollection();
        const delRes = await col.deleteOne({ _id: new ObjectId(id) });
        if (delRes.deletedCount === 0) {
          return res.send('no book exists');
        }
        return res.send('delete successful');
      } catch (err) {
        return res.status(500).json({ error: 'database error' });
      }
    });
};