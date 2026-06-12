import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import { theme } from '../theme';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.backgroundLight,
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: theme.colors.textDark,
          headerTitleStyle: {
            fontFamily: theme.typography.families.title,
            fontSize: theme.typography.sizes.h3,
          },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'RecetteBox',
            headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.navigate('Favorites')}
                style={styles.headerButton}
              >
                <Text style={styles.headerButtonText}>Favoris</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen
          name="RecipeDetail"
          component={RecipeDetailScreen}
          options={{ title: 'Détails' }}
        />
        <Stack.Screen
          name="Favorites"
          component={FavoritesScreen}
          options={{ title: 'Mes Favoris' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  headerButton: {
    marginRight: theme.spacing.m,
  },
  headerButtonText: {
    fontFamily: theme.typography.families.bodyBold,
    color: theme.colors.accent,
    fontSize: theme.typography.sizes.body,
  },
});

export default AppNavigator;