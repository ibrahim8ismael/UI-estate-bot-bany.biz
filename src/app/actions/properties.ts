"use server"

import { revalidatePath } from "next/cache"
import { notFound, redirect } from "next/navigation"

import { requireUser } from "@/lib/auth"
import { parsePropertyFormData, type FormState } from "@/lib/properties"
import { createSupabaseClient } from "@/lib/supabase/server"

export async function createPropertyAction(
  _state: FormState,
  formData: FormData
): Promise<FormState> {
  await requireUser()
  const parsed = parsePropertyFormData(formData)

  if (parsed.errors) {
    return {
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    }
  }

  if (!parsed.values) {
    return {
      message: "Property data is invalid.",
    }
  }

  const now = new Date().toISOString()
  const supabase = createSupabaseClient()
  const { data, error } = await supabase
    .from("Property")
    .insert({
      ...parsed.values,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    })
    .select("id")
    .single()

  if (error || !data) {
    return {
      message: error?.message ?? "Property could not be created.",
    }
  }

  revalidatePath("/properties")
  redirect(`/properties/${data.id}`)
}

export async function updatePropertyAction(
  _state: FormState,
  formData: FormData
): Promise<FormState> {
  await requireUser()
  const id = String(formData.get("id") ?? "")
  const parsed = parsePropertyFormData(formData)

  if (!id) {
    notFound()
  }

  if (parsed.errors) {
    return {
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    }
  }

  if (!parsed.values) {
    return {
      message: "Property data is invalid.",
    }
  }

  const now = new Date().toISOString()
  const supabase = createSupabaseClient()
  const { data, error } = await supabase
    .from("Property")
    .update({
      ...parsed.values,
      updatedAt: now,
    })
    .eq("id", id)
    .select("id")
    .single()

  if (error || !data) {
    return { message: error?.message ?? "Property not found or access denied." }
  }

  revalidatePath("/properties")
  revalidatePath(`/properties/${id}`)
  redirect(`/properties/${id}`)
}

export async function deletePropertyAction(
  formData: FormData
): Promise<FormState | void> {
  await requireUser()
  const id = String(formData.get("id") ?? "")

  if (!id) {
    notFound()
  }

  const supabase = createSupabaseClient()
  const { error } = await supabase
    .from("Property")
    .delete()
    .eq("id", id)

  if (error) {
    return { message: error.message }
  }

  revalidatePath("/properties")
  redirect("/properties")
}
