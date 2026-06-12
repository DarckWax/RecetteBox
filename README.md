# RecetteBox

RecetteBox est une application mobile conçue pour la découverte et la sauvegarde de recettes de cuisine. Développée avec React Native et Expo, elle offre une interface épurée et une expérience utilisateur soignée pour parcourir, rechercher et conserver vos plats favoris.

L'application s'appuie sur l'API publique TheMealDB pour fournir une base de données riche et variée de recettes du monde entier.

## Philosophie du Design

Le projet a été pensé avec une identité visuelle forte et une ambiance chaleureuse, inspirée des magazines culinaires modernes. Le design repose sur un système de thèmes clair/sombre, une palette de couleurs contrastée (noir profond, terracotta et blanc cassé) et une typographie élégante (Lora pour les titres, Lato pour le corps de texte) pour une lisibilité et une esthétique optimales.

## Fonctionnalités Principales

*   **Découverte de Recettes** : Un flux initial de recettes pour inspirer l'utilisateur dès l'ouverture.
*   **Recherche Avancée** : Un moteur de recherche pour trouver des recettes spécifiques.
*   **Détails Complets** : Un écran de détail immersif avec la liste des ingrédients et les instructions de préparation.
*   **Gestion des Favoris** : La possibilité d'ajouter et de retirer des recettes d'un carnet personnel.
*   **Persistance des Données** : Vos favoris sont sauvegardés localement sur votre appareil et persistent entre les sessions.

## Technologies Utilisées

*   **React Native (Expo SDK 54)** : Pour une base de développement mobile multi-plateforme.
*   **React Navigation** : Pour la gestion de la navigation entre les écrans.
*   **Redux Toolkit** : Pour une gestion d'état centralisée et prévisible.
*   **Redux Persist & AsyncStorage** : Pour la persistance des données utilisateur (favoris).
*   **Expo Google Fonts** : Pour l'intégration de typographies personnalisées.

## Comment Lancer le Projet

Pour faire fonctionner ce projet sur votre machine locale, suivez ces étapes :

1.  **Cloner le Dépôt**
    ```sh
    git clone https://github.com/DarckWax/RecetteBox.git
    cd RecetteBox
    ```

2.  **Installer les Dépendances**
    Cette commande installera toutes les librairies nécessaires au projet.
    ```sh
    npm install
    ```

3.  **Installer les Polices de Caractères**
    Le design de l'application repose sur des polices spécifiques qui doivent être installées.
    ```sh
    npm install @expo-google-fonts/lora @expo-google-fonts/lato expo-font
    ```

4.  **Démarrer le Serveur de Développement**
    Cette commande lance le serveur Metro Bundler d'Expo.
    ```sh
    npm start
    ```

5.  **Lancer l'Application**
    Une fois le serveur démarré, un QR code s'affichera dans le terminal. Scannez-le avec l'application **Expo Go** sur votre téléphone (iOS ou Android) pour voir RecetteBox en action.