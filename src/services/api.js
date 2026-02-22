import axios from 'axios';

const API_KEY = '1f5c03ff';
const BASE_URL = 'http://www.omdbapi.com/';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
});

export const searchMovies = async (query) => {
  try {
    const response = await api.get('', {
      params: {
        s: query,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await api.get('', {
      params: {
        i: imdbID,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

export default api;
