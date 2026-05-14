// Nom de la clé dans localStorage
const AUTH_TOKEN_KEY_NAME = 'devrabota-token';

// Récupérer le token depuis localStorage
export const getToken = (): string => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY_NAME);
  return token ?? ''; // Retourne une chaîne vide si pas de token
};

// Sauvegarder le token dans localStorage
export const saveToken = (token: string): void => {
  localStorage.setItem(AUTH_TOKEN_KEY_NAME, token);
};

// Supprimer le token de localStorage (déconnexion)
export const dropToken = (): void => {
  localStorage.removeItem(AUTH_TOKEN_KEY_NAME);
};