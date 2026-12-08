'use strict';

const { randomUUID } = require('crypto');

module.exports = function (app) {
  const projects = {};

  const getProjectIssues = (project) => {
    if (!projects[project]) {
      projects[project] = [];
    }
    return projects[project];
  };

  app
    .route('/api/issues/:project')

    .get(function (req, res) {
      const project = req.params.project;
      const issues = getProjectIssues(project);
      const queryKeys = Object.keys(req.query);

      if (queryKeys.length === 0) {
        return res.json(issues);
      }

      const filtered = issues.filter((issue) => {
        return queryKeys.every((key) => {
          const queryVal = req.query[key];
          if (!(key in issue)) {
            return false;
          }
          if (typeof issue[key] === 'boolean') {
            if (queryVal === 'true') return issue[key] === true;
            if (queryVal === 'false') return issue[key] === false;
          }
          return String(issue[key]) === String(queryVal);
        });
      });

      return res.json(filtered);
    })

    .post(function (req, res) {
      const project = req.params.project;
      const { issue_title, issue_text, created_by, assigned_to, status_text } =
        req.body;

      if (!issue_title || !issue_text || !created_by) {
        return res.json({ error: 'required field(s) missing' });
      }

      const now = new Date();
      const newIssue = {
        _id: randomUUID().replace(/-/g, '').slice(0, 24),
        issue_title: String(issue_title),
        issue_text: String(issue_text),
        created_by: String(created_by),
        assigned_to: assigned_to ? String(assigned_to) : '',
        status_text: status_text ? String(status_text) : '',
        created_on: now,
        updated_on: now,
        open: true
      };

      getProjectIssues(project).push(newIssue);
      return res.json(newIssue);
    })

    .put(function (req, res) {
      const project = req.params.project;
      const { _id, ...fields } = req.body;

      if (!_id) {
        return res.json({ error: 'missing _id' });
      }

      const allowedFields = [
        'issue_title',
        'issue_text',
        'created_by',
        'assigned_to',
        'status_text',
        'open'
      ];

      const updates = {};
      for (const key of allowedFields) {
        if (
          Object.prototype.hasOwnProperty.call(fields, key) &&
          fields[key] !== undefined &&
          fields[key] !== ''
        ) {
          if (key === 'open') {
            updates[key] =
              typeof fields[key] === 'boolean'
                ? fields[key]
                : String(fields[key]).toLowerCase() === 'true';
          } else {
            updates[key] = String(fields[key]);
          }
        }
      }

      if (Object.keys(updates).length === 0) {
        return res.json({ error: 'no update field(s) sent', _id });
      }

      const issues = getProjectIssues(project);
      const index = issues.findIndex((item) => item._id === String(_id));

      if (index === -1) {
        return res.json({ error: 'could not update', _id });
      }

      issues[index] = {
        ...issues[index],
        ...updates,
        updated_on: new Date()
      };

      return res.json({ result: 'successfully updated', _id });
    })

    .delete(function (req, res) {
      const project = req.params.project;
      const { _id } = req.body;

      if (!_id) {
        return res.json({ error: 'missing _id' });
      }

      const issues = getProjectIssues(project);
      const index = issues.findIndex((item) => item._id === String(_id));

      if (index === -1) {
        return res.json({ error: 'could not delete', _id });
      }

      issues.splice(index, 1);
      return res.json({ result: 'successfully deleted', _id });
    });
};