const BASE_URL = 'https://rickandmortyapi.com/api';

export const api = {
  // traigo todos los personajes, con paginación por si hay muchos
  getCharacters: async (page = 1) => {
    try {
      const response = await fetch(`${BASE_URL}/character?page=${page}`);
      if (!response.ok) throw new Error('Error al obtener personajes');
      return await response.json();
    } catch (error) {
      console.error('Error en getCharacters:', error);
      throw error;
    }
  },

  // busco un personaje por su id
  getCharacter: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/character/${id}`);
      if (!response.ok) throw new Error('Error al obtener el personaje');
      return await response.json();
    } catch (error) {
      console.error('Error en getCharacter:', error);
      throw error;
    }
  },

  // traigo varios personajes de una vez pasando sus ids
  getMultipleCharacters: async (ids) => {
    try {
      const response = await fetch(`${BASE_URL}/character/${ids.join(',')}`);
      if (!response.ok) throw new Error('Error al obtener personajes');
      const data = await response.json();
      return Array.isArray(data) ? data : [data];
    } catch (error) {
      console.error('Error en getMultipleCharacters:', error);
      throw error;
    }
  },

  // traigo todos los episodios, también con paginación
  getEpisodes: async (page = 1) => {
    try {
      const response = await fetch(`${BASE_URL}/episode?page=${page}`);
      if (!response.ok) throw new Error('Error al obtener episodios');
      return await response.json();
    } catch (error) {
      console.error('Error en getEpisodes:', error);
      throw error;
    }
  },

  // busco un episodio por su id
  getEpisode: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/episode/${id}`);
      if (!response.ok) throw new Error('Error al obtener el episodio');
      return await response.json();
    } catch (error) {
      console.error('Error en getEpisode:', error);
      throw error;
    }
  },

  // traigo todas las ubicaciones, paginadas también
  getLocations: async (page = 1) => {
    try {
      const response = await fetch(`${BASE_URL}/location?page=${page}`);
      if (!response.ok) throw new Error('Error al obtener ubicaciones');
      return await response.json();
    } catch (error) {
      console.error('Error en getLocations:', error);
      throw error;
    }
  },

  // busco una ubicación específica por id
  getLocation: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/location/${id}`);
      if (!response.ok) throw new Error('Error al obtener la ubicación');
      return await response.json();
    } catch (error) {
      console.error('Error en getLocation:', error);
      throw error;
    }
  },
};
