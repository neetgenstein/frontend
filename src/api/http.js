import axios from 'axios';

// Axios instance pointing to Vite dev proxy: '/api' -> http://localhost:5000
const http = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default http;
