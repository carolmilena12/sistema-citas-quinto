// Uso: npm run seed  -> crea/actualiza los usuarios demo con hash bcrypt
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

const usuarios = [
  { nombre: 'Administrador General', email: 'admin@citas.com',    password: 'Admin123*',    rol: 'admin' },
  { nombre: 'Empleado Demo',         email: 'empleado@citas.com', password: 'Empleado123*', rol: 'empleado' },
];

(async () => {
  for (const u of usuarios) {
    const hash = await bcrypt.hash(u.password, 10);
    await pool.query(
      `INSERT INTO usuarios (nombre, email, password_hash, rol)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), password_hash = VALUES(password_hash), rol = VALUES(rol)`,
      [u.nombre, u.email, hash, u.rol]
    );
    console.log(`✔ ${u.email} listo`);
  }
  await pool.end();
})().catch((e) => { console.error(e); process.exit(1); });
