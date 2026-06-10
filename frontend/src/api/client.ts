import axios from 'axios';

const STORAGE_KEY = 'planfit_api_key';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

client.interceptors.request.use((config) => {
  const key = localStorage.getItem(STORAGE_KEY);
  if (key) config.headers['Authorization'] = `Bearer ${key}`;
  return config;
});

// On 401 (stale or rotated token) — regenerate once and retry automatically
client.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401 && !err.config._retry) {
      err.config._retry = true;
      localStorage.removeItem(STORAGE_KEY);
      await initApiKey();
      err.config.headers['Authorization'] = `Bearer ${localStorage.getItem(STORAGE_KEY)}`;
      return client(err.config);
    }
    return Promise.reject(err);
  },
);

export async function initApiKey(): Promise<void> {
  if (localStorage.getItem(STORAGE_KEY)) return;
  const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/token`);
  localStorage.setItem(STORAGE_KEY, res.data.token);
}

export default client;
