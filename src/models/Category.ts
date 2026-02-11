import clientPromise from "@/lib/MongoDB";
import { z } from "zod";

export const CategorySchema = z.object({
  _id: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type Category = z.infer<typeof CategorySchema>;

export async function getCategoryCollection() {
  const client = await clientPromise;
  return client.db().collection<Category>("categories");
}


export async function createCategory(category: Omit<Category, "_id" | "createdAt" | "updatedAt">) {
  const collection = await getCategoryCollection();
  const now = new Date();
  const result = await collection.insertOne({
    ...category,
    createdAt: now,
    updatedAt: now,
  });
  return result.insertedId.toString();
}

export async function getCategories() {
  const collection = await getCategoryCollection();
  return collection.find().toArray();
}

export async function getCategoryById(id: string) {
  const collection = await getCategoryCollection();
  return collection.findOne({ _id: id });
}

export async function updateCategory(id: string, updates: Partial<Omit<Category, "_id" | "createdAt" | "updatedAt">>) {
  const collection = await getCategoryCollection();
  const now = new Date();
  await collection.updateOne(
    { _id: id },
    { $set: { ...updates, updatedAt: now } }
  );
}

export async function deleteCategory(id: string) {
  const collection = await getCategoryCollection();
  await collection.deleteOne({ _id: id });
}

