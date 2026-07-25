import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"

import { authOptions } from "@/lib/auth.config"
import type { Admin } from "@/lib/supabase/types"
import { createSupabaseClient } from "@/lib/supabase/server"

export async function getSession() {
  return getServerSession(authOptions)
}

export async function requireUser() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    redirect("/login")
  }

  return session.user as { id: string; email: string; name: string }
}

export async function getCurrentAdmin(): Promise<Admin | null> {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) return null

  const adminClient = createSupabaseClient()
  const { data } = await adminClient
    .from("Admin")
    .select("*")
    .eq("email", session.user.email)
    .maybeSingle()

  return data
}
