import { getTodos } from "@/lib/todos";
import { createTodo, toggleTodoAction, deleteTodoAction } from "./actions";

export default async function TodosPage() {
  const todos = await getTodos();
  if (todos.length === 0) {
    return <p>No todos yet.</p>;
  }

  return (
    <>
      <h1>Todos Page</h1>

      <form action={createTodo}>
        <input
          type="text"
          name="title"
          placeholder="New todo"
          maxLength={120}
        />

        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <form action={toggleTodoAction}>
              <input type="hidden" name="id" value={todo.id} />

              <button type="submit">{todo.completed ? "☑" : "☐"}</button>

              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.title}
              </span>
            </form>

            <form action={deleteTodoAction}>
              <input type="hidden" name="id" value={todo.id} />

              <button type="submit" aria-label="Supprimer le todo">
                Delete
              </button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
