import { request } from './http';

export const authService = {
  me: () => request('/me.php'),
  login: (email, password) =>
    request('/login.php', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  signup: (name, email, password) =>
    request('/signup.php', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),
  logout: () =>
    request('/logout.php', {
      method: 'POST',
    }),
};
