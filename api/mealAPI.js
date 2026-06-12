const API_URL = 'https://www.themealdb.com/api/json/v1/1';

export const searchRecipes = async (query) => {
  const response = await fetch(`${API_URL}/search.php?s=${query}`);
  const data = await response.json();
  return data;
};

export const getRecipesByCategory = async (category) => {
  const response = await fetch(`${API_URL}/filter.php?c=${category}`);
  const data = await response.json();
  return data;
};

export const getRecipeDetails = async (id) => {
  const response = await fetch(`${API_URL}/lookup.php?i=${id}`);
  const data = await response.json();
  return data.meals[0];
};