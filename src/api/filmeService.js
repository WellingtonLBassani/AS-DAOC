import axios from 'axios';

const API_URL = 'http://localhost:3000/filmes';

export const getFilmes = () => axios.get(API_URL);
export const getFilme = (id) => axios.get(`${API_URL}/${id}`);
export const createFilme = (filme) => axios.post(API_URL, filme);
export const updateFilme = (id, filme) => axios.put(`${API_URL}/${id}`, filme);
export const deleteFilme = (id) => axios.delete(`${API_URL}/${id}`);