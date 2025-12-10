import API from './axios';

export const getClasses = () => API.get('/class');
export const createClass = (data) => API.post('/class/create', data);
export const updateClass = (id, data) => API.put(`/class/${id}`, data);
export const deleteClass = (id) => API.delete(`/class/${id}`);
