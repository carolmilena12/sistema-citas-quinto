import http from './http';

export const getAdminDashboard = () => http.get('/dashboard/admin').then((r) => r.data);
export const getEmployeeDashboard = () => http.get('/dashboard/empleado').then((r) => r.data);
