const chaiHttp = require('chai-http');
const chai = require('chai');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', function () {
  const testProject = 'apitest';
  let createdId1;
  let createdId2;

  test('Create an issue with every field: POST request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .post(`/api/issues/${testProject}`)
      .send({
        issue_title: 'Title Full',
        issue_text: 'Text Full',
        created_by: 'Alice',
        assigned_to: 'Bob',
        status_text: 'In QA'
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.isDefined(res.body._id);
        assert.equal(res.body.issue_title, 'Title Full');
        assert.equal(res.body.issue_text, 'Text Full');
        assert.equal(res.body.created_by, 'Alice');
        assert.equal(res.body.assigned_to, 'Bob');
        assert.equal(res.body.status_text, 'In QA');
        assert.equal(res.body.open, true);
        assert.isDefined(res.body.created_on);
        assert.isDefined(res.body.updated_on);
        createdId1 = res.body._id;
        done();
      });
  });

  test('Create an issue with only required fields: POST request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .post(`/api/issues/${testProject}`)
      .send({
        issue_title: 'Title Required',
        issue_text: 'Text Required',
        created_by: 'Charlie'
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.isDefined(res.body._id);
        assert.equal(res.body.issue_title, 'Title Required');
        assert.equal(res.body.issue_text, 'Text Required');
        assert.equal(res.body.created_by, 'Charlie');
        assert.equal(res.body.assigned_to, '');
        assert.equal(res.body.status_text, '');
        assert.equal(res.body.open, true);
        createdId2 = res.body._id;
        done();
      });
  });

  test('Create an issue with missing required fields: POST request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .post(`/api/issues/${testProject}`)
      .send({
        issue_title: 'Only Title'
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, { error: 'required field(s) missing' });
        done();
      });
  });

  test('View issues on a project: GET request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .get(`/api/issues/${testProject}`)
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.isArray(res.body);
        assert.isAtLeast(res.body.length, 2);
        done();
      });
  });

  test('View issues on a project with one filter: GET request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .get(`/api/issues/${testProject}`)
      .query({ created_by: 'Alice' })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.isArray(res.body);
        res.body.forEach((issue) => {
          assert.equal(issue.created_by, 'Alice');
        });
        done();
      });
  });

  test('View issues on a project with multiple filters: GET request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .get(`/api/issues/${testProject}`)
      .query({ created_by: 'Alice', open: 'true' })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.isArray(res.body);
        res.body.forEach((issue) => {
          assert.equal(issue.created_by, 'Alice');
          assert.equal(issue.open, true);
        });
        done();
      });
  });

  test('Update one field on an issue: PUT request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .put(`/api/issues/${testProject}`)
      .send({
        _id: createdId1,
        status_text: 'Resolved'
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, {
          result: 'successfully updated',
          _id: createdId1
        });
        done();
      });
  });

  test('Update multiple fields on an issue: PUT request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .put(`/api/issues/${testProject}`)
      .send({
        _id: createdId1,
        issue_title: 'Updated Title',
        open: false
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, {
          result: 'successfully updated',
          _id: createdId1
        });
        done();
      });
  });

  test('Update an issue with missing _id: PUT request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .put(`/api/issues/${testProject}`)
      .send({
        issue_title: 'No ID Update'
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, { error: 'missing _id' });
        done();
      });
  });

  test('Update an issue with no fields to update: PUT request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .put(`/api/issues/${testProject}`)
      .send({
        _id: createdId1
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, {
          error: 'no update field(s) sent',
          _id: createdId1
        });
        done();
      });
  });

  test('Update an issue with an invalid _id: PUT request to /api/issues/{project}', function (done) {
    const invalidId = 'nonexistentid123456789012';
    chai
      .request(server)
      .put(`/api/issues/${testProject}`)
      .send({
        _id: invalidId,
        issue_title: 'Invalid ID'
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, {
          error: 'could not update',
          _id: invalidId
        });
        done();
      });
  });

  test('Delete an issue: DELETE request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .delete(`/api/issues/${testProject}`)
      .send({
        _id: createdId2
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, {
          result: 'successfully deleted',
          _id: createdId2
        });
        done();
      });
  });

  test('Delete an issue with an invalid _id: DELETE request to /api/issues/{project}', function (done) {
    const invalidId = 'invaliddeleteid1234567890';
    chai
      .request(server)
      .delete(`/api/issues/${testProject}`)
      .send({
        _id: invalidId
      })
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, {
          error: 'could not delete',
          _id: invalidId
        });
        done();
      });
  });

  test('Delete an issue with missing _id: DELETE request to /api/issues/{project}', function (done) {
    chai
      .request(server)
      .delete(`/api/issues/${testProject}`)
      .send({})
      .end(function (err, res) {
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, { error: 'missing _id' });
        done();
      });
  });
});