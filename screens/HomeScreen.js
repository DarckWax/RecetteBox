import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Text,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchRecipesStart,
  fetchRecipesSuccess,
  fetchRecipesFailure,
} from '../store/slices/recipesSlice';
import RecipeCard from '../components/RecipeCard';
import { searchRecipes, getRecipesByCategory } from '../api/mealAPI';
import { theme } from '../theme';
import Loading from '../components/Loading';

const HomeScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const { meals, loading, error } = useSelector((state) => state.recipes);

  const loadInitialRecipes = async () => {
    dispatch(fetchRecipesStart());
    try {
      const data = await getRecipesByCategory('Seafood');
      dispatch(fetchRecipesSuccess(data.meals || []));
    } catch (e) {
      dispatch(fetchRecipesFailure(e.message));
    }
  };

  const handleSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      loadInitialRecipes();
      return;
    }
    dispatch(fetchRecipesStart());
    try {
      const data = await searchRecipes(searchTerm);
      dispatch(fetchRecipesSuccess(data.meals || []));
    } catch (e) {
      dispatch(fetchRecipesFailure(e.message));
    }
  };

  useEffect(() => {
    loadInitialRecipes();
  }, [dispatch]);

  const renderItem = ({ item }) => (
    <RecipeCard
      recipe={item}
      onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.idMeal })}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Rechercher une recette..."
          placeholderTextColor={theme.colors.textMuted}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => handleSearch(query)}
        />
        <TouchableOpacity style={styles.searchButton} onPress={() => handleSearch(query)}>
          <Text style={styles.searchButtonText}>Rechercher</Text>
        </TouchableOpacity>
      </View>

      {loading && <Loading />}
      {error && <Text style={styles.messageText}>Erreur: {error}</Text>}
      {!loading && meals.length === 0 && (
        <Text style={styles.messageText}>Aucune recette trouvée.</Text>
      )}

      <FlatList
        data={meals}
        renderItem={renderItem}
        keyExtractor={(item) => item.idMeal}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundLight,
    paddingHorizontal: theme.spacing.m,
  },
  searchContainer: {
    flexDirection: 'row',
    marginVertical: theme.spacing.m,
    gap: theme.spacing.s,
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.radii.m,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s,
    fontFamily: theme.typography.families.body,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textDark,
    borderWidth: 1,
    borderColor: theme.colors.textMuted,
  },
  searchButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.m,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.m,
  },
  searchButtonText: {
    fontFamily: theme.typography.families.bodyBold,
    color: theme.colors.textLight,
    fontSize: theme.typography.sizes.body,
  },
  messageText: {
    fontFamily: theme.typography.families.body,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
  listContent: {
    paddingVertical: theme.spacing.m,
  },
});

export default HomeScreen;