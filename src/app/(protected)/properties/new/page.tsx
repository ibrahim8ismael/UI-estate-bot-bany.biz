import { createPropertyAction } from "@/app/actions/properties"
import { PropertyForm } from "@/components/properties/property-form"

export default function NewPropertyPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
          Create property
        </h1>
        <p className="text-sm text-slate-600">
          Add a new record to the real estate inventory table.
        </p>
      </div>

      <PropertyForm
        action={createPropertyAction}
        submitLabel="Create property"
        title="New property"
        description="This form writes a new row into the Supabase properties table."
      />
    </div>
  )
}
