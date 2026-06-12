import React from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import RecipeCard from '../components/RecipeCard';
import { theme } from '../theme';

const FavoritesScreen = ({ navigation }) => {
  const favorites = useSelector((state) => state.favorites.recipes);

  const renderItem = ({ item }) => (
    <RecipeCard
      recipe={item}
      onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.idMeal })}
    />
  );

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>Votre carnet est vide</Text>
      <Text style={styles.emptyText}>
        Parcourez les recettes et appuyez sur le bouton "Ajouter aux favoris" pour les retrouver ici.
      </Text>
      <TouchableOpacity
        style={styles.browseButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.browseButtonText}>Trouver des recettes</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        renderItem={renderItem}
        keyExtractor={(item) => item.idMeal}
        ListEmptyComponent={EmptyState}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundLight,
  },
  listContent: {
    flexGrow: 1,
    padding: theme.spacing.m,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyTitle: {
    fontFamily: theme.typography.families.title,
    fontSize: theme.typography.sizes.h2,
    color: theme.colors.textDark,
    textAlign: 'center',
    marginBottom: theme.spacing.m,
  },
  emptyText: {
    fontFamily: theme.typography.families.body,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: theme.spacing.l,
  },
  browseButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radii.m,
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.l,
  },
  browseButtonText: {
    fontFamily: theme.typography.families.bodyBold,
    color: theme.colors.textLight,
    fontSize: theme.typography.sizes.body,
  },
});

export default FavoritesScreen;