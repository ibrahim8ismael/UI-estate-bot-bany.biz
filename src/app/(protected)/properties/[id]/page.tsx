import { notFound } from "next/navigation"

import { updatePropertyAction } from "@/app/actions/properties"
import { DeletePropertyButton } from "@/components/properties/delete-button"
import { PropertyForm } from "@/components/properties/property-form"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { requireUser } from "@/lib/auth"
import { currency } from "@/lib/format"
import { createSupabaseClient } from "@/lib/supabase/server"

export default async function PropertyDetailPage(
  props: PageProps<"/properties/[id]">
) {
  await requireUser()
  const { id } = await props.params
  const supabase = createSupabaseClient()
  const { data: property } = await supabase
    .from("Property")
    .select("*")
    .eq("id", id)
    .single()

  if (!property) {
    notFound()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] p-6">
      <Card className="border border-border bg-card shadow-none">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <Badge variant="outline">{property.category}</Badge>
              <CardTitle className="font-serif text-3xl font-normal tracking-tight text-foreground">{property.name}</CardTitle>
              <CardDescription>{property.location ?? "-"}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 rounded-xl bg-muted p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Price</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {currency(property.price)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Status</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {property.propertyStatus || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Operation</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {property.operationType}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Finishing</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {property.finishing ?? "-"}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Area</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {property.area ?? "-"} m&sup2;
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Price per m&sup2;</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {currency(property.pricePerSqm)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Build Year</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {property.buildYear ?? "-"}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Elevators</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {property.elevatorsCount}
              </p>
            </div>
          </div>

          <DeletePropertyButton id={property.id} />
        </CardContent>
      </Card>

      <PropertyForm
        action={updatePropertyAction}
        property={property}
        submitLabel="Save changes"
        title="Edit property"
        description="Update this record and keep the property details in sync with Supabase."
      />
    </div>
  )
}
