import { getTodos } from "@/lib/todos";

export default async function TodosPage() {
  const todos = await getTodos();
  if (todos.length === 0) {
    return <p>No todos yet.</p>;
  }

  return (
    <>
      <h1>Todos Page</h1>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  );
}
