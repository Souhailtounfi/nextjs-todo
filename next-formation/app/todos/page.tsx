import { getTodos } from "@/lib/todos";
import { createTodo } from "./actions";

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
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  );
}
