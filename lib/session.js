import { headers } from "next/headers";
import { auth } from "./auth";

export async function getUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
}

// Di route handler: const { user, error } = await requireUser(); if (error) return error;
export async function requireUser() {
  const user = await getUser();
  if (!user) return { error: Response.json({ error: "Silakan login dulu" }, { status: 401 }) };
  return { user };
}

export async function requireAdmin() {
  const hasil = await requireUser();
  if (hasil.user && hasil.user.role !== "admin")
    return { error: Response.json({ error: "Khusus admin" }, { status: 403 }) };
  return hasil;
}
