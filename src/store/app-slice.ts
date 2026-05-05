import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FullVacancy } from '../types/vacancy';
import { Review } from '../types/review';
import { CategoryType, DEFAULT_CATEGORY } from '../const';
import { vacancies } from '../mocks/vacancies';
import { reviews } from '../mocks/reviews';

type AppState = {
  currentCategory: CategoryType;
  vacancies: FullVacancy[];
  reviews: Review[];
};

const initialState: AppState = {
  currentCategory: DEFAULT_CATEGORY,
  vacancies: vacancies,
  reviews: reviews,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    changeCategory: (state, action: PayloadAction<CategoryType>) => {
      state.currentCategory = action.payload;
    },
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const vacancy = state.vacancies.find(
        (v) => v.id === action.payload
      );
      if (vacancy) {
        vacancy.isFavorite = !vacancy.isFavorite;
      }
    },
    addReview: (state, action: PayloadAction<Review>) => {
      state.reviews.unshift(action.payload); // Ajoute en haut de la liste
    },
  },
});

export const { changeCategory, toggleFavorite, addReview } = appSlice.actions;
export default appSlice.reducer;