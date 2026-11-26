const jwt = require('jsonwebtoken');
const { jwt: cfg } = require('../config/env');

const signToken = (payload) =>
  jwt.sign(payload, cfg.secret, { expiresIn: cfg.expiresIn });

const verifyToken = (token) => jwt.verify(token, cfg.secret);

module.exports = { signToken, verifyToken };
