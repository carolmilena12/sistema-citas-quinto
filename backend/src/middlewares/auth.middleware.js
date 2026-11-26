const { verifyToken } = require('../utils/jwt');
const userRepository = require('../repositories/user.repository');
const HttpError = require('../utils/httpError');

// Verifica el JWT y carga el usuario en req.user
const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const [type, token] = header.split(' ');
    if (type !== 'Bearer' || !token) throw new HttpError(401, 'Token requerido');

    const payload = verifyToken(token);
    const user = await userRepository.findById(payload.id);
    if (!user || !user.activo) throw new HttpError(401, 'Usuario no válido');

    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return next(new HttpError(401, 'Token inválido o expirado'));
    }
    next(err);
  }
};

module.exports = { authenticate };
