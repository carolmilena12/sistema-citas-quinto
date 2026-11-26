# Sistema de Citas — Login con roles (React + Express + MySQL)

Demo de inicio de sesión con dos roles (**admin** y **empleado**) y un dashboard
distinto para cada uno. MySQL solo guarda los usuarios; las citas del dashboard
son datos de demostración (capa `services/dashboard.service.js`).

## Estructura

```
sistema-citas/
├── database/
│   └── schema.sql                  # Script de la BD + usuarios demo
├── backend/                        # API REST (arquitectura por capas)
│   ├── .env.example
│   └── src/
│       ├── server.js               # Arranque + prueba de conexión a MySQL
│       ├── app.js                  # Configuración de Express
│       ├── config/                 # env.js, db.js (pool mysql2)
│       ├── routes/                 # Definición de endpoints
│       ├── controllers/            # Entrada/salida HTTP
│       ├── services/               # Lógica de negocio
│       ├── repositories/           # Acceso a datos (SQL)
│       ├── middlewares/            # authenticate, authorize(rol), errores
│       ├── utils/                  # jwt.js, httpError.js
│       └── database/seed.js        # Alternativa para crear usuarios demo
└── frontend/                       # React + Vite
    └── src/
        ├── api/                    # axios + llamadas a la API
        ├── context/AuthContext.jsx # Estado de sesión
        ├── routes/                 # AppRoutes + ProtectedRoute (por rol)
        ├── pages/                  # Login, AdminDashboard, EmployeeDashboard
        ├── components/             # Navbar, MainLayout, StatCard, CitasTable
        └── styles/index.css
```

Flujo por capas: `route → controller → service → repository → MySQL`.

## Puesta en marcha

### 1. Base de datos
```bash
mysql -u root -p < database/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env        # edita DB_PASSWORD y JWT_SECRET
npm install
npm run dev                 # http://localhost:4000/api
```
(Opcional) `npm run seed` recrea los usuarios demo con hash bcrypt.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

## Cuentas de prueba

| Rol      | Email               | Contraseña     |
|----------|---------------------|----------------|
| admin    | admin@citas.com     | Admin123*      |
| empleado | empleado@citas.com  | Empleado123*   |

## Endpoints

| Método | Ruta                     | Acceso            |
|--------|--------------------------|-------------------|
| POST   | /api/auth/login          | Público           |
| GET    | /api/auth/me             | Autenticado       |
| GET    | /api/dashboard/admin     | Solo admin        |
| GET    | /api/dashboard/empleado  | Empleado y admin  |
