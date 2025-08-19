import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000', // en lugar de 127.0.0.1
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;