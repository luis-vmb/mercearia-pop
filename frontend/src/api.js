import axios from 'axios';

// Instância do Axios para facilitar as requisições ao backend
const api = axios.create({
    baseURL: 'http://localhost:5000',
    timeout: 10000,
});

export default api;
