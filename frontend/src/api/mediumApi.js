import API from './axios';

export const getMediums = () => API.get('/mediums');
export const createMedium = (data) => API.post('/mediums', data);
export const updateMedium = (id, data) => API.put(`/mediums/${id}`, data);
export const deleteMedium = (id) => API.delete(`/mediums/${id}`);
