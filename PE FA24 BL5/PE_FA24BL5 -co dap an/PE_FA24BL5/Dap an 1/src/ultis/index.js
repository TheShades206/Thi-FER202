import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:9999',
});
// npx json-server --watch database.json --port 9999
export default api;
