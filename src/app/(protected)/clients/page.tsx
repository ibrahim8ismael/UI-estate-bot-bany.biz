import { createSupabaseClient } from "@/lib/supabase/server"
import { ClientList } from "@/components/clients/client-list"

export default async function ClientsPage() {
  const supabase = createSupabaseClient()
  const { data: clientsRaw, error } = await (supabase as any)
    .from("Client")
    .select("id, name, email, phone, stage, budget, preferences, createdAt")
    .order("createdAt", { ascending: false })

  const clients = (clientsRaw || []) as any[]

  return <ClientList clients={clients} error={error} />
}
