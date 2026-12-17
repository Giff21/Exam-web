"use server";

import { db } from "@/db";
import { annonce } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getIt() {
  return await db.select().from(annonce).orderBy(desc(annonce.createdAt));
}

export async function getItID(id: number) {
  return await db.select().from(annonce).where(eq(annonce.id, id)).limit(1);
}

export async function create(formData: FormData) {
  const title = formData.get("title")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;

  if (!title) return;

  await db.insert(annonce).values({
    title,
    description,
  });

  revalidatePath("/");
}

export async function update(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = formData.get("title")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;

  if (!id || !title) return;

  await db
    .update(annonce)
    .set({ title, description })
    .where(eq(annonce.id, id));

  revalidatePath("/");
}

export async function deleteIt(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await db.delete(annonce).where(eq(annonce.id, id));
  revalidatePath("/");
}
