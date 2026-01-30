import axios from 'axios';

import { Platform } from 'react-native';

// Automatically select the correct URL based on the platform
// Android Emulator uses 10.0.2.2, others (iOS/Web) use localhost
const BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:5000' : 'http://localhost:5000';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const getItems = () => api.get('/items');
export const getItemDetail = (id) => api.get(`/items/${id}`);
export const createItem = (data) => api.post('/items', data);

export default api;
