const express = require('express');

const users = express.Router();
const {
  getAllUsers,
  createUser,
} = require('../controllers/users.controller.js');

users.route('/getAllUsers').get((req, res) => getAllUsers(req, res));
users.route('/createUser').post((req, res) => createUser(req, res));

module.exports = users;
