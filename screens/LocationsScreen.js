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

export default function LocationsScreen({ navigation }) {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // cargo las ubicaciones al iniciar
  useEffect(() => {
    loadLocations();
  }, []);

  // traigo las ubicaciones desde la API
  const loadLocations = async (pageNum = 1) => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getLocations(pageNum);
      if (pageNum === 1) {
        setLocations(data.results);
      } else {
        setLocations(prev => [...prev, ...data.results]);
      }
      setHasMore(data.info.next !== null);
    } catch (err) {
      setError('Error al cargar las ubicaciones');
      Alert.alert('Error', 'No se pudieron cargar las ubicaciones');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadLocations(nextPage);
    }
  };

  // según el tipo de ubicación, muestro un emoji diferente
  const getTypeIcon = (type) => {
    if (!type || type === '') return '🌍';
    if (type.toLowerCase().includes('planet')) return '🪐';
    if (type.toLowerCase().includes('space')) return '🌌';
    if (type.toLowerCase().includes('dimension')) return '🌀';
    return '📍';
  };

  const renderLocation = ({ item }) => (
    <TouchableOpacity
      style={styles.locationCard}
      onPress={() => navigation.navigate('LocationDetail', { locationId: item.id })}
    >
      <View style={styles.locationHeader}>
        <Text style={styles.locationIcon}>{getTypeIcon(item.type)}</Text>
        <View style={styles.locationInfo}>
          <Text style={styles.locationName}>{item.name}</Text>
          <Text style={styles.locationType}>{item.type}</Text>
        </View>
      </View>
      <View style={styles.locationFooter}>
        <Text style={styles.locationDimension}>{item.dimension}</Text>
        <Text style={styles.locationResidents}>
          {item.residents.length} {item.residents.length === 1 ? 'residente' : 'residentes'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading && locations.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#00B5CC" />
        <Text style={styles.loadingText}>Cargando ubicaciones...</Text>
      </View>
    );
  }

  if (error && locations.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => loadLocations(1)}>
          <Text style={styles.retryButtonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={locations}
        renderItem={renderLocation}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => {
          setPage(1);
          loadLocations(1);
        }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && locations.length > 0 ? (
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
  locationCard: {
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
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  locationInfo: {
    flex: 1,
  },
  locationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  locationType: {
    fontSize: 14,
    color: '#00B5CC',
    fontWeight: '600',
  },
  locationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  locationDimension: {
    fontSize: 12,
    color: '#B0B0B0',
    flex: 1,
  },
  locationResidents: {
    fontSize: 12,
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

