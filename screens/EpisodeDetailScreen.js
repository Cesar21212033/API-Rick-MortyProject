import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { api } from '../services/api';

export default function EpisodeDetailScreen({ route, navigation }) {
  const { episodeId } = route.params;
  const [episode, setEpisode] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCharacters, setLoadingCharacters] = useState(true);

  // cargo el episodio cuando cambia el id
  useEffect(() => {
    loadEpisode();
  }, [episodeId]);

  // cuando tengo el episodio, cargo los personajes que aparecen
  useEffect(() => {
    if (episode) {
      loadCharacters();
    }
  }, [episode]);

  // traigo los datos del episodio
  const loadEpisode = async () => {
    try {
      const data = await api.getEpisode(episodeId);
      setEpisode(data);
    } catch (err) {
      Alert.alert('Error', 'No se pudo cargar el episodio');
    } finally {
      setLoading(false);
    }
  };

  // extraigo los ids de los personajes de las URLs y los cargo
  const loadCharacters = async () => {
    try {
      setLoadingCharacters(true);
      // saco el id de cada URL de personaje
      const characterIds = episode.characters.map(url => {
        const match = url.match(/\/(\d+)$/);
        return match ? match[1] : null;
      }).filter(id => id !== null);

      if (characterIds.length > 0) {
        const data = await api.getMultipleCharacters(characterIds);
        setCharacters(data);
      }
    } catch (err) {
      console.error('Error al cargar personajes:', err);
    } finally {
      setLoadingCharacters(false);
    }
  };

  // formateo el número del episodio para que se vea mejor
  const getEpisodeNumber = (episode) => {
    const match = episode.match(/S(\d+)E(\d+)/);
    if (match) {
      return `Temporada ${match[1]} - Episodio ${match[2]}`;
    }
    return episode;
  };

  const renderCharacter = ({ item }) => (
    <TouchableOpacity
      style={styles.characterItem}
      onPress={() => navigation.navigate('CharacterDetail', { characterId: item.id })}
    >
      <Image source={{ uri: item.image }} style={styles.characterThumbnail} />
      <Text style={styles.characterName} numberOfLines={1}>{item.name}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#00B5CC" />
        <Text style={styles.loadingText}>Cargando...</Text>
      </View>
    );
  }

  if (!episode) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>No se encontró el episodio</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.episodeNumber}>{getEpisodeNumber(episode.episode)}</Text>
        <Text style={styles.episodeName}>{episode.name}</Text>
        <Text style={styles.episodeDate}>📅 {episode.air_date}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personajes ({characters.length})</Text>
        {loadingCharacters ? (
          <ActivityIndicator size="small" color="#00B5CC" style={styles.loader} />
        ) : (
          <FlatList
            data={characters}
            renderItem={renderCharacter}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.charactersList}
          />
        )}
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
  header: {
    backgroundColor: '#2D2D2D',
    padding: 20,
    margin: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  episodeNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00B5CC',
    marginBottom: 10,
  },
  episodeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  episodeDate: {
    fontSize: 14,
    color: '#B0B0B0',
  },
  section: {
    padding: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00B5CC',
    marginBottom: 15,
    marginLeft: 10,
  },
  charactersList: {
    paddingHorizontal: 10,
  },
  characterItem: {
    alignItems: 'center',
    marginRight: 15,
    width: 100,
  },
  characterThumbnail: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#00B5CC',
    marginBottom: 8,
  },
  characterName: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  loader: {
    marginVertical: 20,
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

