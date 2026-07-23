"use server";

import { addTodo } from "@/lib/todos";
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