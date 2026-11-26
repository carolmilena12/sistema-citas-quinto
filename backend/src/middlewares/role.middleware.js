const HttpError = require('../utils/httpError');

// Uso: authorize('admin')  |  authorize('admin', 'empleado')
const authorize = (...rolesPermitidos) => (req, res, next) => {
  if (!req.user || !rolesPermitidos.includes(req.user.rol)) {
    return next(new HttpError(403, 'No tienes permisos para esta acción'));
  }
  next();
};

module.exports = { authorize };
