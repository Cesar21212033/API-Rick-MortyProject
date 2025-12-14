import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text } from 'react-native';

// importo todas las pantallas que voy a usar
import CharactersScreen from '../screens/CharactersScreen';
import EpisodesScreen from '../screens/EpisodesScreen';
import LocationsScreen from '../screens/LocationsScreen';
import CharacterDetailScreen from '../screens/CharacterDetailScreen';
import EpisodeDetailScreen from '../screens/EpisodeDetailScreen';
import LocationDetailScreen from '../screens/LocationDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// configuro los colores del Stack Navigator, lo puse verde para diferenciarlo
const stackNavigatorOptions = {
  headerStyle: {
    backgroundColor: '#4CAF50', // verde para el Stack Navigator
  },
  headerTintColor: '#FFFFFF',
  headerTitleStyle: {
    fontWeight: 'bold',
  },
};

// Stack Navigator de los personajes
function CharactersStack() {
  return (
    <Stack.Navigator screenOptions={stackNavigatorOptions}>
      <Stack.Screen 
        name="CharactersList" 
        component={CharactersScreen}
        options={{ title: 'Personajes' }}
      />
      <Stack.Screen 
        name="CharacterDetail" 
        component={CharacterDetailScreen}
        options={{ title: 'Detalle del Personaje' }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator de los episodios
function EpisodesStack() {
  return (
    <Stack.Navigator screenOptions={stackNavigatorOptions}>
      <Stack.Screen 
        name="EpisodesList" 
        component={EpisodesScreen}
        options={{ title: 'Episodios' }}
      />
      <Stack.Screen 
        name="EpisodeDetail" 
        component={EpisodeDetailScreen}
        options={{ title: 'Detalle del Episodio' }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator de las ubicaciones
function LocationsStack() {
  return (
    <Stack.Navigator screenOptions={stackNavigatorOptions}>
      <Stack.Screen 
        name="LocationsList" 
        component={LocationsScreen}
        options={{ title: 'Ubicaciones' }}
      />
      <Stack.Screen 
        name="LocationDetail" 
        component={LocationDetailScreen}
        options={{ title: 'Detalle de la Ubicación' }}
      />
    </Stack.Navigator>
  );
}

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // los headers los manejo en los Stack Navigators
        tabBarActiveTintColor: '#00B5CC', // cyan para el Bottom Tab Navigator
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#1A1A1A',
          borderTopColor: '#00B5CC', // borde cyan para que se note el Bottom Tab
          borderTopWidth: 2,
        },
      }}
    >
      <Tab.Screen 
        name="CharactersTab" 
        component={CharactersStack}
        options={{
          tabBarLabel: 'Personajes',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>👽</Text>
        }}
      />
      <Tab.Screen 
        name="EpisodesTab" 
        component={EpisodesStack}
        options={{
          tabBarLabel: 'Episodios',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>📺</Text>
        }}
      />
      <Tab.Screen 
        name="LocationsTab" 
        component={LocationsStack}
        options={{
          tabBarLabel: 'Ubicaciones',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🌌</Text>
        }}
      />
    </Tab.Navigator>
  );
}
