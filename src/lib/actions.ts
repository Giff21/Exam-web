"use server";

import { db } from "@/db";
import { annonce } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export interface SerializedTask {
  id: number;
  title: string;
  description: string;
  price: string;
  createdAt: string;
}

export async function getIt() {
  return await db.select().from(annonce).orderBy(desc(annonce.createdAt));
}

export async function getItID(id: number) {
  ///
  return await db.select().from(annonce).where(eq(annonce.id, id)).limit(1);
}

export async function create(formData: FormData) {
  const anntitle = formData.get("title")?.toString();
  const anndescription = formData.get("description")?.toString();
  const annprice = formData.get("price")?.toString();

  if (!anntitle) return;

  // await db.insert(annonce).values({
  //   // probleme type qui match pas mais trouva pas la solution
  //   title: anntitle,
  //   description: anndescription,
  //   price: annprice,
  // });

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
