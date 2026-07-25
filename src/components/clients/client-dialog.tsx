"use client"

import { useState, useActionState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import { saveClientAction, type FormState } from "@/app/actions/clients"
import { Label } from "@/components/ui/label"

const STAGE_OPTIONS = [
  { value: "NEW", label: "New Lead" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "NEGOTIATING", label: "Negotiating" },
  { value: "CLOSED", label: "Closed" },
]

export function ClientDialog({
  client,
  children,
  open: controlledOpen,
  onOpenChange,
}: {
  client?: any
  children?: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [open, setOpen] = useState(false)
  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : open
  const setOpenState = isControlled ? onOpenChange! : setOpen

  const [state, formAction, pending] = useActionState<FormState, FormData>(
    saveClientAction,
    {},
  )

  useEffect(() => {
    if (state.message === "Success") {
      setOpenState(false)
    }
  }, [state.message, setOpenState])

  return (
    <Dialog open={isOpen} onOpenChange={setOpenState}>
      {children && (
        <div
          onClick={() => setOpenState(true)}
          className="inline-block cursor-pointer"
        >
          {children}
        </div>
      )}
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-normal">
            {client ? "Edit Client" : "Add Client"}
          </DialogTitle>
          <DialogDescription>
            {client
              ? "Update the client's information."
              : "Enter the details for the new client."}
          </DialogDescription>
        </DialogHeader>

        <form action={formAction} className="grid gap-4 py-2">
          {client && <input type="hidden" name="id" value={client.id} />}

          {/* Name */}
          <Field className="grid gap-1.5">
            <FieldLabel htmlFor="client-name">Name *</FieldLabel>
            <Input
              id="client-name"
              name="name"
              defaultValue={client?.name ?? ""}
              placeholder="Ahmed Mohamed"
            />
            {state.errors?.name && (
              <FieldError>{state.errors.name}</FieldError>
            )}
          </Field>

          {/* Email */}
          <Field className="grid gap-1.5">
            <FieldLabel htmlFor="client-email">Email</FieldLabel>
            <Input
              id="client-email"
              name="email"
              type="email"
              defaultValue={client?.email ?? ""}
              placeholder="ahmed@example.com"
            />
          </Field>

          {/* Phone */}
          <Field className="grid gap-1.5">
            <FieldLabel htmlFor="client-phone">Phone</FieldLabel>
            <Input
              id="client-phone"
              name="phone"
              defaultValue={client?.phone ?? ""}
              placeholder="+20 101 234 5678"
            />
          </Field>

          {/* Stage */}
          <div className="grid gap-1.5">
            <Label htmlFor="client-stage">Stage</Label>
            <select
              id="client-stage"
              name="stage"
              defaultValue={client?.stage ?? "NEW"}
              className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring"
            >
              {STAGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <Field className="grid gap-1.5">
            <FieldLabel htmlFor="client-budget">Budget (EGP)</FieldLabel>
            <Input
              id="client-budget"
              name="budget"
              type="number"
              min="0"
              step="1000"
              defaultValue={client?.budget ?? ""}
              placeholder="5000000"
            />
          </Field>

          {/* Preferences */}
          <Field className="grid gap-1.5">
            <FieldLabel htmlFor="client-preferences">Preferences</FieldLabel>
            <Input
              id="client-preferences"
              name="preferences"
              defaultValue={client?.preferences ?? ""}
              placeholder="e.g. Villa in New Cairo"
            />
          </Field>

          {state.message && state.message !== "Success" && (
            <p className="text-sm text-destructive">{state.message}</p>
          )}

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpenState(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
