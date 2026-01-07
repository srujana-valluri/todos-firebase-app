import { useEffect, useState } from "react";
import { addTodo, getTodos, deleteTodo, updateTodo } from "../services/todo.service";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const loadTodos = async () => {
    const res = await getTodos();
    setTodos(res.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => { loadTodos(); }, []);

  const createTodo = async () => {
    await addTodo({ title, completed: false });
    setTitle("");
    loadTodos();
  };

  return (
    <div className="p-10">
      <h1>Todos</h1>
      <input value={title} onChange={e=>setTitle(e.target.value)} />
      <button onClick={createTodo}>Add</button>

      {todos.map(todo => (
        <div key={todo.id}>
          <span>{todo.title}</span>
          <button onClick={()=>deleteTodo(todo.id).then(loadTodos)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
