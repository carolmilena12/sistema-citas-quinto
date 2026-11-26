const pool = require('../config/db');

const findByEmail = async (email) => {
  const [rows] = await pool.query(
    'SELECT id, nombre, email, password_hash, rol, activo FROM usuarios WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
};

const findById = async (id) => {
  const [rows] = await pool.query(
    'SELECT id, nombre, email, rol, activo FROM usuarios WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
};

const findAll = async () => {
  const [rows] = await pool.query(
    'SELECT id, nombre, email, rol, activo, created_at FROM usuarios ORDER BY id'
  );
  return rows;
};

const countByRole = async () => {
  const [rows] = await pool.query(
    'SELECT rol, COUNT(*) AS total FROM usuarios WHERE activo = 1 GROUP BY rol'
  );
  return rows;
};

module.exports = { findByEmail, findById, findAll, countByRole };
