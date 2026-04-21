import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/app/app';
import { vacancies } from './mocks/vacancies';
import { vacanciesList } from './mocks/vacancies-list';

const root = document.querySelector('#root') as HTMLElement;

createRoot(root).render(
  <StrictMode>
    <App vacancies={vacancies} vacanciesList={vacanciesList} />
  </StrictMode>
);