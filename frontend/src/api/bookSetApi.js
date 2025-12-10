import API from './axios';

export const getBookSets = (filters = {}) => API.get('/book-sets', { params: filters });
export const createBookSet = (data) => API.post('/book-set/create', data);
export const updateBookSet = (id, data) => API.put(`/book-set/${id}`, data);
export const deleteBookSet = (id) => API.delete(`/book-set/${id}`);
