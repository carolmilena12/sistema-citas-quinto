const authService = require('../services/auth.service');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    res.json(await authService.login(email, password));
  } catch (err) {
    next(err);
  }
};

const me = async (req, res, next) => {
  try {
    res.json({ user: await authService.getProfile(req.user.id) });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, me };
