import axios from 'axios';
import { getToken } from './token';
import { StatusCodes } from 'http-status-codes';
import { processErrorHandle } from './process-error-handle';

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

  // Intercepteur pour gérer les erreurs serveur
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const { response } = error;
      if (response && response.status !== StatusCodes.UNAUTHORIZED) {
        processErrorHandle(response.data?.message ?? 'Ошибка сервера');
      }
      return Promise.reject(error);
    }
  );

  return api;
};