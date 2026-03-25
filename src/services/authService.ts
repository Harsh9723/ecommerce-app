import api from './api';
import type { User } from '../types';

interface ILogin extends User {
  accessToken: string;
}

export const authService = {
  login: async (username: string, password: string): Promise<ILogin> => {
    const response = await api.post<ILogin>('/auth/login', {
      username,
      password,
      expiresInMins: 60, // optional
    });
    return response.data;
  },
  getCurrentUser: async (): Promise<User> => {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },
};
