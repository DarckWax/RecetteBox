import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../store/slices/favoritesSlice';
import { getRecipeDetails } from '../api/mealAPI';
import { theme } from '../theme';
import Loading from '../components/Loading';

const RecipeDetailScreen = ({ route }) => {
  const { recipeId } = route.params;
  const [recipe, setRecipe] = useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.recipes);

  const isFavorite = favorites.some((fav) => fav.idMeal === recipeId);

  useEffect(() => {
    const fetchRecipe = async () => {
      const data = await getRecipeDetails(recipeId);
      setRecipe(data);
    };
    fetchRecipe();
  }, [recipeId]);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite({ idMeal: recipeId }));
    } else {
      dispatch(addFavorite(recipe));
    }
  };

  if (!recipe) {
    return (
      <View style={styles.loadingContainer}>
        <Loading />
      </View>
    );
  }

  const ingredients = Object.keys(recipe)
    .filter((key) => key.startsWith('strIngredient') && recipe[key])
    .map((key) => ({
      name: recipe[key],
      measure: recipe[`strMeasure${key.slice(13)}`],
    }));

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{recipe.strMeal}</Text>

        <TouchableOpacity style={styles.favoriteButton} onPress={handleToggleFavorite}>
          <Text style={styles.favoriteButtonText}>
            {isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          </Text>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingrédients</Text>
          {ingredients.map((ing, index) => (
            <Text key={index} style={styles.ingredient}>
              <Text style={styles.measure}>{ing.measure}</Text> {ing.name}
            </Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructions}>{recipe.strInstructions}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundDark,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: theme.colors.backgroundDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: theme.spacing.m,
  },
  title: {
    fontFamily: theme.typography.families.title,
    fontSize: theme.typography.sizes.h1,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.m,
  },
  favoriteButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.m,
    padding: theme.spacing.m,
    alignItems: 'center',
    marginBottom: theme.spacing.l,
  },
  favoriteButtonText: {
    fontFamily: theme.typography.families.bodyBold,
    color: theme.colors.textLight,
    fontSize: theme.typography.sizes.body,
  },
  section: {
    marginBottom: theme.spacing.l,
  },
  sectionTitle: {
    fontFamily: theme.typography.families.title,
    fontSize: theme.typography.sizes.h2,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.m,
  },
  ingredient: {
    fontFamily: theme.typography.families.body,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.s,
  },
  measure: {
    fontFamily: theme.typography.families.bodyBold,
  },
  instructions: {
    fontFamily: theme.typography.families.body,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    lineHeight: 24,
  },
});

export default RecipeDetailScreen;