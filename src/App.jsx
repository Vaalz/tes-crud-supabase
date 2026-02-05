import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  // READ
  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // CREATE & UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await supabase
        .from("todos")
        .update({ title })
        .eq("id", editId);

      setEditId(null);
    } else {
      await supabase.from("todos").insert([{ title }]);
    }

    setTitle("");
    fetchTodos();
  };

  // DELETE
  const handleDelete = async (id) => {
    await supabase.from("todos").delete().eq("id", id);
    fetchTodos();
  };

  // SET EDIT
  const handleEdit = (todo) => {
    setTitle(todo.title);
    setEditId(todo.id);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>CRUD Vite + Supabase</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tambah todo"
        />
        <button type="submit">
          {editId ? "Update" : "Tambah"}
        </button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={() => handleEdit(todo)}>Edit</button>
            <button onClick={() => handleDelete(todo.id)}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
