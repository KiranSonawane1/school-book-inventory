import API from './axios';

export const getBoards = () => API.get('/boards');
export const createBoard = (data) => API.post('/boards', data);
export const updateBoard = (id, data) => API.put(`/boards/${id}`, data);
export const deleteBoard = (id) => API.delete(`/boards/${id}`);
