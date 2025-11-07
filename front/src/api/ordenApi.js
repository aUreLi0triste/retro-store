import base from './base.js'

const endpoint = 'orden'

const findAll = async () => await base.get(endpoint);
const removeItem = async (id) => await base.remove(`${endpoint}/${id}`);
const removeAll = async () => await base.remove(endpoint);
const addItem = async (payload) => await base.post(endpoint, payload); // Llama a /orden
const api = { findAll, removeItem, removeAll, addItem}

export default api;

