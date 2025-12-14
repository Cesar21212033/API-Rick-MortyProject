import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { api } from '../services/api';

export default function EpisodesScreen({ navigation }) {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // cargo los episodios cuando se monta la pantalla
  useEffect(() => {
    loadEpisodes();
  }, []);

  // traigo los episodios desde la API
  const loadEpisodes = async (pageNum = 1) => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getEpisodes(pageNum);
      if (pageNum === 1) {
        setEpisodes(data.results);
      } else {
        setEpisodes(prev => [...prev, ...data.results]);
      }
      setHasMore(data.info.next !== null);
    } catch (err) {
      setError('Error al cargar los episodios');
      Alert.alert('Error', 'No se pudieron cargar los episodios');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadEpisodes(nextPage);
    }
  };

  // convierto el formato S01E01 a algo más legible
  const getEpisodeNumber = (episode) => {
    const match = episode.match(/S(\d+)E(\d+)/);
    if (match) {
      return `S${match[1]} E${match[2]}`;
    }
    return episode;
  };

  const renderEpisode = ({ item }) => (
    <TouchableOpacity
      style={styles.episodeCard}
      onPress={() => navigation.navigate('EpisodeDetail', { episodeId: item.id })}
    >
      <View style={styles.episodeHeader}>
        <Text style={styles.episodeNumber}>{getEpisodeNumber(item.episode)}</Text>
        <Text style={styles.episodeDate}>{item.air_date}</Text>
      </View>
      <Text style={styles.episodeName}>{item.name}</Text>
      <Text style={styles.episodeCharacters}>
        {item.characters.length} {item.characters.length === 1 ? 'personaje' : 'personajes'}
      </Text>
    </TouchableOpacity>
  );

  if (loading && episodes.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#00B5CC" />
        <Text style={styles.loadingText}>Cargando episodios...</Text>
      </View>
    );
  }

  if (error && episodes.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => loadEpisodes(1)}>
          <Text style={styles.retryButtonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={episodes}
        renderItem={renderEpisode}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => {
          setPage(1);
          loadEpisodes(1);
        }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && episodes.length > 0 ? (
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
  episodeCard: {
    backgroundColor: '#2D2D2D',
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  episodeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  episodeNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00B5CC',
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  episodeDate: {
    fontSize: 12,
    color: '#B0B0B0',
  },
  episodeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  episodeCharacters: {
    fontSize: 14,
    color: '#888',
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

