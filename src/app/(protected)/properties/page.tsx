import { requireUser } from "@/lib/auth"
import { createSupabaseClient } from "@/lib/supabase/server"
import { PropertyList } from "@/components/properties/property-list"

export default async function PropertiesPage() {
  await requireUser()
  const supabase = createSupabaseClient()
  const { data: properties, error } = await supabase
    .from("Property")
    .select("id, name, location, price, category, operationType, propertyStatus, area, createdAt")
    .order("createdAt", { ascending: false })

  return <PropertyList properties={properties} error={error} />
}
