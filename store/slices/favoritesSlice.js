import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    recipes: [],
  },
  reducers: {
    addFavorite: (state, action) => {
      state.recipes.push(action.payload);
    },
    removeFavorite: (state, action) => {
      state.recipes = state.recipes.filter(
        (recipe) => recipe.idMeal !== action.payload.idMeal
      );
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;

export default favoritesSlice.reducer;