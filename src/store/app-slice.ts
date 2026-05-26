import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FullVacancy } from '../types/vacancy';
import { Review } from '../types/review';
import { CategoryType, DEFAULT_CATEGORY, AuthorizationStatus } from '../const';
import { getLocalLogoUrl } from '../utils';

// Type pour AuthorizationStatus (comme CategoryType)
type AuthorizationStatusType = typeof AuthorizationStatus[keyof typeof AuthorizationStatus];

type AppState = {
  currentCategory: CategoryType;
  vacancies: FullVacancy[];
  favoriteVacancies: FullVacancy[];  // NOUVEAU - pour les favoris du serveur
  reviews: Review[];
  authorizationStatus: AuthorizationStatusType;
  userEmail: string | null;
  isVacanciesLoading: boolean;
  error: string | null;
};

const initialState: AppState = {
  currentCategory: DEFAULT_CATEGORY,
  vacancies: [],
  favoriteVacancies: [],  // NOUVEAU
  reviews: [],
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
  isVacanciesLoading: false,
  error: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    // Actions existantes
    changeCategory: (state, action: PayloadAction<CategoryType>) => {
      state.currentCategory = action.payload;
    },
    
    toggleFavorite: (state, action: PayloadAction<number>) => {
      // Mettre à jour dans vacancies
      const vacancy = state.vacancies.find(
        (v) => v.id === action.payload
      );
      if (vacancy) {
        vacancy.isFavorite = !vacancy.isFavorite;
      }
      // Mettre à jour dans favoriteVacancies si présente
      const favIndex = state.favoriteVacancies.findIndex(
        (v) => v.id === action.payload
      );
      if (favIndex !== -1) {
        state.favoriteVacancies.splice(favIndex, 1);
      } else {
        // Ajouter la vacance aux favoris
        const vacancyToAdd = state.vacancies.find(v => v.id === action.payload);
        if (vacancyToAdd) {
          state.favoriteVacancies.push({ ...vacancyToAdd, isFavorite: true });
        }
      }
    },
    
    addReview: (state, action: PayloadAction<Review>) => {
      state.reviews.unshift(action.payload);
    },
    
    // NOUVELLES ACTIONS POUR L'API
    setVacancies: (state, action: PayloadAction<FullVacancy[]>) => {
      const vacanciesWithLocalLogos = action.payload.map(vacancy => {
        const localLogo = getLocalLogoUrl(vacancy.company);
        const companyInfo = {
          name: vacancy.companyName || vacancy.company,
          logo: localLogo,
          category: vacancy.companyCategory || 'IT / Технологии',
          description: vacancy.companyDescription || 'Крупная IT-компания, лидер в своей отрасли.'
        };
        return {
          ...vacancy,
          logo: localLogo,
          companyInfo: companyInfo
        };
      });
      state.vacancies = vacanciesWithLocalLogos;
    },
    
    // NOUVEAU: action pour mettre à jour les favoris depuis le serveur
    setFavoriteVacancies: (state, action: PayloadAction<FullVacancy[]>) => {
      const favoritesWithLocalLogos = action.payload.map(vacancy => ({
        ...vacancy,
        logo: getLocalLogoUrl(vacancy.company),
        companyInfo: {
          name: vacancy.companyName || vacancy.company,
          logo: getLocalLogoUrl(vacancy.company),
          category: vacancy.companyCategory || 'IT / Технологии',
          description: vacancy.companyDescription || 'Крупная IT-компания, лидер в своей отрасли.'
        }
      }));
      state.favoriteVacancies = favoritesWithLocalLogos;
    },
    
    addVacancy: (state, action: PayloadAction<FullVacancy>) => {
      const exists = state.vacancies.some((v) => v.id === action.payload.id);
      if (!exists) {
        const localLogo = getLocalLogoUrl(action.payload.company);
        const companyInfo = {
          name: action.payload.companyName || action.payload.company,
          logo: localLogo,
          category: action.payload.companyCategory || 'IT / Технологии',
          description: action.payload.companyDescription || 'Крупная IT-компания, лидер в своей отрасли.'
        };
        const vacancyWithLocalLogo = {
          ...action.payload,
          logo: localLogo,
          companyInfo: companyInfo
        };
        state.vacancies.push(vacancyWithLocalLogo);
      }
    },
    
    setReviews: (state, action: PayloadAction<Review[]>) => {
      state.reviews = action.payload;
    },
    
    setAuthorizationStatus: (state, action: PayloadAction<AuthorizationStatusType>) => {
      state.authorizationStatus = action.payload;
    },
    
    setUserEmail: (state, action: PayloadAction<string | null>) => {
      state.userEmail = action.payload;
    },
    
    setVacanciesLoading: (state, action: PayloadAction<boolean>) => {
      state.isVacanciesLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

// Export des actions
export const { 
  changeCategory, 
  toggleFavorite, 
  addReview,
  setVacancies,
  setFavoriteVacancies,  // NOUVEAU
  addVacancy,
  setReviews,
  setAuthorizationStatus,
  setUserEmail,
  setVacanciesLoading,
  setError
} = appSlice.actions;

// Export du reducer
export const appReducer = appSlice.reducer;
export default appSlice.reducer;