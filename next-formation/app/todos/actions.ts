"use server";

import { addTodo, toggleTodo, deleteTodo } from "@/lib/todos";
import { revalidatePath } from "next/cache";

export async function createTodo(formData: FormData) {
  const title = formData.get("title")?.toString().trim() ?? "";

  if (!title) {
    throw new Error("Le titre est obligatoire.");
  }

  if (title.length > 120) {
    throw new Error("Le titre ne doit pas dépasser 120 caractères.");
  }

  addTodo(title);

  revalidatePath("/todos");
}

export async function toggleTodoAction(formData: FormData) {
  const id = formData.get("id")?.toString();

  if (!id) {
    return;
  }

  toggleTodo(id);

  revalidatePath("/todos");
}

export async function deleteTodoAction(formData: FormData) {
  const id = formData.get("id")?.toString();

  if (!id) {
    return;
  }

  deleteTodo(id);

  revalidatePath("/todos");
}