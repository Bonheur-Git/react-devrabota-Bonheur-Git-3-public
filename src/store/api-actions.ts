import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosInstance } from 'axios';
import { AppDispatch, State } from '../types/state';
import { FullVacancy } from '../types/vacancy';
import { AuthData, UserData } from '../types/user-data';
import { APIRoute, AuthorizationStatus } from '../const';
import { saveToken, dropToken } from '../services/token';
import { 
  setVacancies, 
  setAuthorizationStatus, 
  setUserEmail,
  setVacanciesLoading,
  setError,
  addVacancy
} from './app-slice';

// Action pour charger les vacances
const fetchVacanciesAction = createAsyncThunk<
  void, 
  undefined,
  { dispatch: AppDispatch; state: State; extra: AxiosInstance }
>(
  'data/fetchVacancies',
  async (_arg, { dispatch, extra: api }) => {
    try {
      dispatch(setVacanciesLoading(true));
      const { data } = await api.get<FullVacancy[]>(APIRoute.Vacancies);
      dispatch(setVacancies(data));
      dispatch(setError(null));
    } catch (error) {
      dispatch(setError('Erreur lors du chargement des vacances'));
    } finally {
      dispatch(setVacanciesLoading(false));
    }
  }
);

// Action pour charger une vacance spécifique par son ID
const fetchVacancyByIdAction = createAsyncThunk<
  FullVacancy | null, 
  string,
  { dispatch: AppDispatch; state: State; extra: AxiosInstance }
>(
  'data/fetchVacancyById',
  async (id, { dispatch, extra: api, getState }) => {
    try {
      // Convertir l'ID en nombre
      const numericId = parseInt(id, 10);
      
      // Vérifier si la vacance est déjà dans le store (comparaison avec number)
      const state = getState() as State;
      const existingVacancy = state.app.vacancies.find(v => v.id === numericId);
      
      if (existingVacancy) {
        return existingVacancy;
      }
      
      dispatch(setVacanciesLoading(true));
      const url = `${APIRoute.Vacancies}/${id}`;
      const { data } = await api.get<FullVacancy>(url);
      dispatch(addVacancy(data));
      dispatch(setError(null));
      return data;
    } catch (error) {
      dispatch(setError('Vacance non trouvée'));
      return null;
    } finally {
      dispatch(setVacanciesLoading(false));
    }
  }
);

// Action pour vérifier l'authentification
const checkAuthAction = createAsyncThunk<
  void, 
  undefined,
  { dispatch: AppDispatch; state: State; extra: AxiosInstance }
>(
  'user/checkAuth',
  async (_arg, { dispatch, extra: api }) => {
    try {
      const { data } = await api.get<UserData>(APIRoute.Login);
      dispatch(setAuthorizationStatus(AuthorizationStatus.Auth));
      dispatch(setUserEmail(data.email));
    } catch {
      dispatch(setAuthorizationStatus(AuthorizationStatus.NoAuth));
      dispatch(setUserEmail(null));
    }
  }
);

// Action pour la connexion
const loginAction = createAsyncThunk<
  void, 
  AuthData,
  { dispatch: AppDispatch; state: State; extra: AxiosInstance }
>(
  'user/login',
  async ({ email, password }, { dispatch, extra: api }) => {
    try {
      const { data } = await api.post<UserData>(APIRoute.Login, { email, password });
      saveToken(data.token);
      dispatch(setAuthorizationStatus(AuthorizationStatus.Auth));
      dispatch(setUserEmail(data.email));
      dispatch(setError(null));
    } catch (error) {
      dispatch(setError('Erreur de connexion'));
      throw error;
    }
  }
);

// Action pour la déconnexion
const logoutAction = createAsyncThunk<
  void, 
  undefined,
  { dispatch: AppDispatch; state: State; extra: AxiosInstance }
>(
  'user/logout',
  async (_arg, { dispatch, extra: api }) => {
    await api.delete(APIRoute.Logout);
    dropToken();
    dispatch(setAuthorizationStatus(AuthorizationStatus.NoAuth));
    dispatch(setUserEmail(null));
  }
);

export { 
  fetchVacanciesAction, 
  fetchVacancyByIdAction,
  checkAuthAction, 
  loginAction, 
  logoutAction 
};