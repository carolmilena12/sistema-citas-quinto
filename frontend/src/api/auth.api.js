import http from './http';

export const loginRequest = (email, password) =>
  http.post('/auth/login', { email, password }).then((r) => r.data);

export const meRequest = () => http.get('/auth/me').then((r) => r.data);
