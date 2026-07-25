import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"

import { authOptions } from "@/lib/auth.config"
import { LoginForm } from "@/components/auth/login-form"
import { hasSupabaseEnv } from "@/lib/supabase/server"

export default async function LoginPage() {
  const session = await getServerSession(authOptions)

  if (session) {
    redirect("/properties")
  }

  const hasEnv = hasSupabaseEnv()

  return (
    <>
      {!hasEnv ? (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 max-w-xl w-full rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 z-50">
          Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
          in your root `.env.local` before using the app.
        </div>
      ) : null}
      <LoginForm />
    </>
  )
}
