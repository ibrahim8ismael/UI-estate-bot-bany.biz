"use server"

import { revalidatePath } from "next/cache"
import { createSupabaseClient } from "@/lib/supabase/server"

export type FormState = {
  message?: string
  errors?: Record<string, string[]>
}

export async function saveClientAction(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = createSupabaseClient()

  const id = formData.get("id")?.toString()
  const name = formData.get("name")?.toString()?.trim() || ""
  const email = formData.get("email")?.toString()?.trim() || ""
  const phone = formData.get("phone")?.toString()?.trim() || ""
  const stage = formData.get("stage")?.toString() || "NEW"
  const budget = formData.get("budget")?.toString()
  const preferences = formData.get("preferences")?.toString()?.trim() || ""

  if (!name) {
    return { errors: { name: ["Name is required"] } }
  }

  const payload: Record<string, unknown> = {
    name,
    email,
    phone,
    stage,
    preferences,
  }

  // Only include budget if provided
  if (budget && budget.trim() !== "") {
    payload.budget = Number(budget)
  }

  const now = new Date().toISOString()

  let error
  if (id) {
    const res = await (supabase as any)
      .from("Client")
      .update({ ...payload, updatedAt: now })
      .eq("id", id)
    error = res.error
  } else {
    const res = await (supabase as any)
      .from("Client")
      .insert({
        ...payload,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
      })
    error = res.error
  }

  if (error) {
    return { message: error.message }
  }

  revalidatePath("/clients")
  return { message: "Success" }
}

export async function deleteClientAction(formData: FormData) {
  const supabase = createSupabaseClient()
  const id = formData.get("id")?.toString()

  if (id) {
    await (supabase as any).from("Client").delete().eq("id", id)
    revalidatePath("/clients")
  }
}
