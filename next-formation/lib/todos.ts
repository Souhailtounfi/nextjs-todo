import { randomUUID } from "crypto";
import { Todo } from "@/types/todo";

let todos: Todo[] = [
  {
    id: randomUUID(),
    title: "Learn Next.js",
    completed: false,
  },
  {
    id: randomUUID(),
    title: "Create first Todo",
    completed: true,
  },
];

export function getTodos() {
  return todos;
}

export function addTodo(title: string) {
  const todo: Todo = {
    id: randomUUID(),
    title,
    completed: false,
  };

  todos.push(todo);

  return todo;
}

export function toggleTodo(id: string) {
  todos = todos.map((todo) =>
    todo.id === id
      ? {
          ...todo,
          completed: !todo.completed,
        }
      : todo
  );
}

export function deleteTodo(id: string) {
  todos = todos.filter((todo) => todo.id !== id);
}