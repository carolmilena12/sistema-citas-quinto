const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/user.repository');
const { signToken } = require('../utils/jwt');
const HttpError = require('../utils/httpError');

const login = async (email, password) => {
  if (!email || !password) {
    throw new HttpError(400, 'Email y contraseña son obligatorios');
  }

  const user = await userRepository.findByEmail(email.trim().toLowerCase());
  if (!user || !user.activo) {
    throw new HttpError(401, 'Credenciales inválidas');
  }

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) throw new HttpError(401, 'Credenciales inválidas');

  const token = signToken({ id: user.id, rol: user.rol });
  return {
    token,
    user: { id: user.id, nombre: user.nombre, email: user.email, rol: user.rol },
  };
};

const getProfile = async (id) => {
  const user = await userRepository.findById(id);
  if (!user || !user.activo) throw new HttpError(401, 'Usuario no válido');
  return user;
};

module.exports = { login, getProfile };
