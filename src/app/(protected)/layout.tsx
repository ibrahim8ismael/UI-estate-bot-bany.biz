import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { AppShell } from "@/components/app-shell"

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await getSession()
  const user = session?.user

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <AppShell>
        {children}
      </AppShell>
    </div>
  )
}
