import { getTodos } from "@/lib/todos";
import { createTodo, toggleTodoAction, deleteTodoAction } from "./actions";
import Link from "next/link";

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const params = await searchParams;
  const filter = params.filter ?? "all";


  const todos = await getTodos();
  if (todos.length === 0) {
    return <p>No todos yet.</p>;
  }
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "done") {
      return todo.completed;
    }

    return true;
  });

  const remainingTodos = todos.filter((todo) => !todo.completed).length;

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
      <nav>
        <Link href="/todos?filter=all">All</Link>
        {" | "}

        <Link href="/todos?filter=active">Active</Link>
        {" | "}

        <Link href="/todos?filter=done">Done</Link>
      </nav>

      <p>Remaining todos: {remainingTodos}</p>

      <ul>
        {filteredTodos.map((todo) => (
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
