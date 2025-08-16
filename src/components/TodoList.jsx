import React, { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo, toggleTodo } from "../services/api";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // saare todos laao
  const fetchTodos = async () => {
    const { data } = await getTodos();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // naya todo add
  const handleAdd = async () => {
    if (!newTodo.trim()) return;
    await createTodo({ title: newTodo });
    setNewTodo("");
    fetchTodos();
  };

  // complete/pending toggle
  const handleToggle = async (id) => {
    await toggleTodo(id);
    fetchTodos();
  };

  // delete
  const handleDelete = async (id) => {
    await deleteTodo(id);
    fetchTodos();
  };

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>My Todos</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Enter todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul style={{ padding: 0, listStyle: "none" }}>
        {todos.map((t) => (
          <li
            key={t._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <span
              onClick={() => handleToggle(t._id)}
              style={{
                cursor: "pointer",
                textDecoration: t.completed ? "line-through" : "none",
              }}
              title="Click to toggle complete"
            >
              {t.title}
            </span>
            <button onClick={() => handleDelete(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
