import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { api } from '../services/api';

export default function CharacterDetailScreen({ route }) {
  const { characterId } = route.params;
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  // cuando cambia el id del personaje, lo cargo
  useEffect(() => {
    loadCharacter();
  }, [characterId]);

  // traigo los datos del personaje desde la API
  const loadCharacter = async () => {
    try {
      const data = await api.getCharacter(characterId);
      setCharacter(data);
    } catch (err) {
      Alert.alert('Error', 'No se pudo cargar el personaje');
    } finally {
      setLoading(false);
    }
  };

  // devuelvo un color según si está vivo, muerto o desconocido
  const getStatusColor = (status) => {
    switch (status) {
      case 'Alive':
        return '#4CAF50';
      case 'Dead':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  // según el género, muestro un icono diferente
  const getGenderIcon = (gender) => {
    switch (gender) {
      case 'Male':
        return '♂';
      case 'Female':
        return '♀';
      case 'Genderless':
        return '⚧';
      default:
        return '?';
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#00B5CC" />
        <Text style={styles.loadingText}>Cargando...</Text>
      </View>
    );
  }

  if (!character) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>No se encontró el personaje</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: character.image }} style={styles.characterImage} />
        <View style={styles.statusBadge}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(character.status) }]} />
          <Text style={styles.statusText}>{character.status}</Text>
        </View>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.characterName}>{character.name}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Especie:</Text>
            <Text style={styles.value}>{character.species}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Género:</Text>
            <Text style={styles.value}>
              {getGenderIcon(character.gender)} {character.gender}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Origen:</Text>
            <Text style={styles.value}>{character.origin.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Ubicación:</Text>
            <Text style={styles.value}>{character.location.name}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Episodios</Text>
          <Text style={styles.episodeCount}>
            Aparece en {character.episode.length} {character.episode.length === 1 ? 'episodio' : 'episodios'}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
    paddingTop: 20,
    backgroundColor: '#2D2D2D',
  },
  characterImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#00B5CC',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D2D2D',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 15,
    marginBottom: 20,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  contentContainer: {
    padding: 20,
  },
  characterName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#2D2D2D',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00B5CC',
    marginBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#00B5CC',
    paddingBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    color: '#B0B0B0',
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'right',
  },
  episodeCount: {
    fontSize: 16,
    color: '#B0B0B0',
    textAlign: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#B0B0B0',
  },
  errorText: {
    fontSize: 16,
    color: '#F44336',
  },
});

