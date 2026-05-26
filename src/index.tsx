import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/app/app';
import { Provider } from 'react-redux';
import { store } from './store';
import { ErrorMessage } from './components/error-message/error-message';
import { fetchVacanciesAction, checkAuthAction } from './store/api-actions';

const root = document.querySelector('#root') as HTMLElement;

// Déclencher le chargement des données AVANT de rendre l'application
store.dispatch(fetchVacanciesAction());
store.dispatch(checkAuthAction());

createRoot(root).render(
  <StrictMode>
    <Provider store={store}>
      <ErrorMessage />
      <App />
    </Provider>
  </StrictMode>
);