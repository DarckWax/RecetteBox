import React from 'react';
import { TouchableOpacity, Text, ImageBackground, StyleSheet, View } from 'react-native';
import { theme } from '../theme';

const RecipeCard = ({ recipe, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <ImageBackground
        source={{ uri: recipe.strMealThumb }}
        style={styles.image}
        imageStyle={{ borderRadius: theme.radii.m }}
      >
        <View style={styles.overlay} />
        <Text style={styles.title}>{recipe.strMeal}</Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.l,
    ...theme.shadows.subtle,
  },
  image: {
    height: 200,
    borderRadius: theme.radii.m,
    justifyContent: 'flex-end',
    padding: theme.spacing.m,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: theme.radii.m,
  },
  title: {
    fontFamily: theme.typography.families.title,
    fontSize: theme.typography.sizes.h3,
    color: theme.colors.textLight,
  },
});

export default RecipeCard;