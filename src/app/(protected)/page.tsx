import { Dashboard } from "@/components/dashboard"
import { requireUser } from "@/lib/auth"

export default async function HomePage() {
  await requireUser()
  
  return <Dashboard />
}
