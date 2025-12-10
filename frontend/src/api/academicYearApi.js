import API from './axios';

export const getAcademicYears = () => API.get('/');
export const createAcademicYear = (data) => API.post('/create', data);
export const updateAcademicYear = (id, data) => API.put(`/${id}`, data);
export const deleteAcademicYear = (id) => API.delete(`/${id}`);
