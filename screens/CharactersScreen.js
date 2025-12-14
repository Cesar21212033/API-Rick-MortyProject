import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { api } from '../services/api';

export default function CharactersScreen({ navigation }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // cuando se monta el componente, cargo los personajes
  useEffect(() => {
    loadCharacters();
  }, []);

  // función para cargar los personajes desde la API
  const loadCharacters = async (pageNum = 1) => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getCharacters(pageNum);
      // si es la primera página, reemplazo todo, si no, agrego más
      if (pageNum === 1) {
        setCharacters(data.results);
      } else {
        setCharacters(prev => [...prev, ...data.results]);
      }
      // veo si hay más páginas disponibles
      setHasMore(data.info.next !== null);
    } catch (err) {
      setError('Error al cargar los personajes');
      Alert.alert('Error', 'No se pudieron cargar los personajes');
    } finally {
      setLoading(false);
    }
  };

  // cuando llego al final de la lista, cargo más personajes
  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadCharacters(nextPage);
    }
  };

  // según el estado del personaje, devuelvo un color diferente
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

  const renderCharacter = ({ item }) => (
    <TouchableOpacity
      style={styles.characterCard}
      onPress={() => navigation.navigate('CharacterDetail', { characterId: item.id })}
    >
      <Image source={{ uri: item.image }} style={styles.characterImage} />
      <View style={styles.characterInfo}>
        <Text style={styles.characterName}>{item.name}</Text>
        <View style={styles.characterDetails}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
          <Text style={styles.characterStatus}>{item.status} - {item.species}</Text>
        </View>
        <Text style={styles.characterLocation}>📍 {item.location.name}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading && characters.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#00B5CC" />
        <Text style={styles.loadingText}>Cargando personajes...</Text>
      </View>
    );
  }

  if (error && characters.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => loadCharacters(1)}>
          <Text style={styles.retryButtonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={characters}
        renderItem={renderCharacter}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => {
          setPage(1);
          loadCharacters(1);
        }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && characters.length > 0 ? (
            <ActivityIndicator size="small" color="#00B5CC" style={styles.footerLoader} />
          ) : null
        }
      />
    </View>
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
  list: {
    padding: 10,
  },
  characterCard: {
    backgroundColor: '#2D2D2D',
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  characterImage: {
    width: 100,
    height: 100,
    backgroundColor: '#333',
  },
  characterInfo: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  characterName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  characterDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  characterStatus: {
    fontSize: 14,
    color: '#B0B0B0',
  },
  characterLocation: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#B0B0B0',
  },
  errorText: {
    fontSize: 16,
    color: '#F44336',
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#00B5CC',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footerLoader: {
    marginVertical: 20,
  },
});

