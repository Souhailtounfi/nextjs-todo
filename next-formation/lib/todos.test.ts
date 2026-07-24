import { describe, it, expect } from "vitest";
import { addTodo, getTodos } from "./todos";

describe("todos lib", () => {
  it("adds a todo", async () => {
    addTodo("Learn Next.js");

    const todos = await getTodos();

    expect(todos.length).toBeGreaterThan(0);
    expect(todos[0].title).toBe("Learn Next.js");
  });

  it("creates todos as not completed", async () => {
    addTodo("Redux");

    const todos = await getTodos();

    expect(todos[todos.length - 1].completed).toBe(false);
  });

  it("returns an array", async () => {
    const todos = await getTodos();

    expect(Array.isArray(todos)).toBe(true);
  });
});