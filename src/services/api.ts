import axios from 'axios';
import { getToken } from './token.ts';

// Configuration du serveur
const BACKEND_URL = 'https://mindrise.mekerial.ru';
const TIMEOUT = 5000;

export const createAPI = () => {
  // Création de l'instance axios
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: TIMEOUT,
  });

  // Intercepteur pour ajouter le token X-Token à chaque requête
  api.interceptors.request.use(
    (config) => {
      const token = getToken();
      if (token && config.headers) {
        // Ajout du token dans l'en-tête X-Token
        config.headers['X-Token'] = token;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  return api;
};