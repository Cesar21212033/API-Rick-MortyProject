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

export default function LocationDetailScreen({ route, navigation }) {
  const { locationId } = route.params;
  const [location, setLocation] = useState(null);
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingResidents, setLoadingResidents] = useState(true);

  // cargo la ubicación cuando cambia el id
  useEffect(() => {
    loadLocation();
  }, [locationId]);

  // cuando tengo la ubicación, cargo sus residentes
  useEffect(() => {
    if (location) {
      loadResidents();
    }
  }, [location]);

  // traigo los datos de la ubicación
  const loadLocation = async () => {
    try {
      const data = await api.getLocation(locationId);
      setLocation(data);
    } catch (err) {
      Alert.alert('Error', 'No se pudo cargar la ubicación');
    } finally {
      setLoading(false);
    }
  };

  // extraigo los ids de los residentes y los cargo todos juntos
  const loadResidents = async () => {
    try {
      setLoadingResidents(true);
      // saco el id de cada URL de residente
      const residentIds = location.residents.map(url => {
        const match = url.match(/\/(\d+)$/);
        return match ? match[1] : null;
      }).filter(id => id !== null);

      if (residentIds.length > 0) {
        const data = await api.getMultipleCharacters(residentIds);
        setResidents(data);
      }
    } catch (err) {
      console.error('Error al cargar residentes:', err);
    } finally {
      setLoadingResidents(false);
    }
  };

  // elijo un emoji según el tipo de ubicación
  const getTypeIcon = (type) => {
    if (!type || type === '') return '🌍';
    if (type.toLowerCase().includes('planet')) return '🪐';
    if (type.toLowerCase().includes('space')) return '🌌';
    if (type.toLowerCase().includes('dimension')) return '🌀';
    return '📍';
  };

  const renderResident = ({ item }) => (
    <TouchableOpacity
      style={styles.residentItem}
      onPress={() => navigation.navigate('CharacterDetail', { characterId: item.id })}
    >
      <Image source={{ uri: item.image }} style={styles.residentThumbnail} />
      <Text style={styles.residentName} numberOfLines={1}>{item.name}</Text>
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

  if (!location) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>No se encontró la ubicación</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.locationIcon}>{getTypeIcon(location.type)}</Text>
        <Text style={styles.locationName}>{location.name}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Información</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Tipo:</Text>
          <Text style={styles.value}>{location.type || 'Desconocido'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Dimensión:</Text>
          <Text style={styles.value}>{location.dimension || 'Desconocida'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Residentes ({residents.length})
        </Text>
        {loadingResidents ? (
          <ActivityIndicator size="small" color="#00B5CC" style={styles.loader} />
        ) : residents.length > 0 ? (
          <FlatList
            data={residents}
            renderItem={renderResident}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            scrollEnabled={false}
            contentContainerStyle={styles.residentsGrid}
          />
        ) : (
          <Text style={styles.noResidents}>No hay residentes registrados</Text>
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
    padding: 30,
    margin: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 64,
    marginBottom: 15,
  },
  locationName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#2D2D2D',
    padding: 15,
    margin: 10,
    borderRadius: 12,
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
  residentsGrid: {
    paddingTop: 10,
  },
  residentItem: {
    flex: 1,
    alignItems: 'center',
    margin: 8,
    maxWidth: '30%',
  },
  residentThumbnail: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#00B5CC',
    marginBottom: 8,
  },
  residentName: {
    fontSize: 11,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  noResidents: {
    fontSize: 14,
    color: '#B0B0B0',
    textAlign: 'center',
    paddingVertical: 20,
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

