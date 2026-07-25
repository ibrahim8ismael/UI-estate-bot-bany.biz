import Link from "next/link"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { DeletePropertyButton } from "@/components/properties/delete-button"
import { StatusBadge } from "@/components/properties/status-badge"
import { requireUser } from "@/lib/auth"
import { currency } from "@/lib/format"
import { createSupabaseClient } from "@/lib/supabase/server"
import { EditIcon, MapPinIcon, EyeIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function PropertiesPage() {
  await requireUser()
  const supabase = createSupabaseClient()
  const { data: properties, error } = await supabase
    .from("Property")
    .select("id, name, location, price, category, operationType, propertyStatus, area, createdAt")
    .order("createdAt", { ascending: false })

  return (
    <div className="flex flex-1 flex-col gap-6 py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground">
            Properties Portfolio
          </h1>
          <p className="text-base text-muted-foreground">
            View the current inventory, open any property for full details, and manage the records.
          </p>
        </div>
        <Link
          href="/properties/new"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
        >
          Add property
        </Link>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Supabase returned: {error.message}
        </div>
      ) : !properties?.length ? (
        <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
          No properties yet. Create the first record to start managing your listings.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <Card key={property.id} className="flex flex-col border border-border bg-card shadow-none transition-shadow hover:shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <StatusBadge status={property.propertyStatus || "N/A"} />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{property.operationType}</span>
                </div>
                <CardTitle className="font-serif text-2xl font-normal leading-tight mt-2 line-clamp-1">
                  <Link href={`/properties/${property.id}`} className="hover:underline">
                    {property.name}
                  </Link>
                </CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1 text-sm">
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{property.location ?? "No location"}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 pb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-medium tracking-tight text-foreground">
                    {currency(property.price)}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-muted-foreground">
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider">Category</span>
                    <span className="font-medium text-foreground">{property.category}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider">Area</span>
                    <span className="font-medium text-foreground">{property.area ?? "-"} m&sup2;</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="grid grid-cols-3 gap-2 border-t pt-4">
                <Button variant="outline" size="sm" className="w-full font-medium p-0">
                  <Link href={`/properties/${property.id}`} className="flex items-center justify-center w-full h-full gap-1.5">
                    <EyeIcon className="h-3.5 w-3.5" />
                    View
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full font-medium p-0">
                  <Link href={`/properties/${property.id}`} className="flex items-center justify-center w-full h-full gap-1.5">
                    <EditIcon className="h-3.5 w-3.5" />
                    Edit
                  </Link>
                </Button>
                <div className="w-full">
                  <DeletePropertyButton id={property.id} />
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
