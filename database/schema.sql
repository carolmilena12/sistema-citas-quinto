-- =====================================================
-- Sistema de Citas - Script de base de datos (MySQL 8+)
-- =====================================================
CREATE DATABASE IF NOT EXISTS citas_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE citas_db;

DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol           ENUM('admin','empleado') NOT NULL DEFAULT 'empleado',
  activo        TINYINT(1) NOT NULL DEFAULT 1,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_email (email)
) ENGINE=InnoDB;

-- Usuarios de demostración (contraseñas hasheadas con bcrypt)
--   admin@citas.com     / Admin123*
--   empleado@citas.com  / Empleado123*
INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES
('Administrador General', 'admin@citas.com',    '$2b$10$Qt4MboKAnFAIKLHVgybZUeRMrVgjVvwY9KfJKbbapxVt4ycZa8s9G', 'admin'),
('Empleado Demo',         'empleado@citas.com', '$2b$10$lT..kych8nkw52Y5TrMyjuDN7E7BYuIV5OaFhIoieWwZ9IpIJ1W8y', 'empleado');
