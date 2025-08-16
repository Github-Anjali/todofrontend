import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/todos" });

// Get all todos
export const getTodos = () => API.get("/");

// Create todo
export const createTodo = (todo) => API.post("/", todo);

// Update todo
export const updateTodo = (id, updatedTodo) => API.put(`/${id}`, updatedTodo);

// Delete todo
export const deleteTodo = (id) => API.delete(`/${id}`);

// Toggle todo status
export const toggleTodo = (id) => API.patch(`/${id}/toggle`);
