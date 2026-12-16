import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
});

export async function getStadiums({ search, size, sort } = {}) {
  const params = {
    search: search || undefined,
    size: size && size !== 'all' ? size : undefined,
    sort: sort || undefined,
    order: sort ? (sort === 'name' ? 'asc' : 'desc') : undefined,
  };

  const response = await api.get('/stadiums', { params });
  return response.data;
}

export async function deleteStadium(id) {
  await api.delete(`/stadiums/${id}`);
}

export function getErrorMessage(error) {
  if (error.response && error.response.data && error.response.data.error) {
    return error.response.data.error;
  }
  return 'Не вдалося зв’язатися із сервером. Перевірте, чи запущено API (npm run server).';
}
