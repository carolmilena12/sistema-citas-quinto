const app = require('./app');
const pool = require('./config/db');
const { port } = require('./config/env');

(async () => {
  try {
    await pool.query('SELECT 1');
    console.log('✔ Conectado a MySQL');
    app.listen(port, () => console.log(`✔ API en http://localhost:${port}/api`));
  } catch (err) {
    console.error('✘ No se pudo conectar a MySQL:', err.message);
    process.exit(1);
  }
})();
