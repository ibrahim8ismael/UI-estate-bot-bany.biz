"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldContent, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  operationTypeOptions,
  propertyCategoryOptions,
  statusOptions,
  type FormState,
} from "@/lib/properties"
import type { Property } from "@/lib/supabase/types"

type PropertyFormProps = {
  action: (state: FormState, formData: FormData) => Promise<FormState>
  property?: Property
  submitLabel: string
  title: string
  description: string
}

const initialState: FormState = {}

export function PropertyForm({
  action,
  property,
  submitLabel,
  title,
  description,
}: PropertyFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState)

  return (
    <div className="flex flex-col w-full border border-border/70 bg-card rounded-xl shadow-sm p-8">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground">{title}</h1>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </div>

      <form action={formAction}>
        {property ? <input type="hidden" name="id" value={property.id} /> : null}

        {/* Section 1: Basic Details */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-balance font-serif text-xl font-normal text-foreground">
              Basic Details
            </h2>
            <p className="mt-1 text-pretty text-muted-foreground text-sm leading-6">
              Essential information and categorization.
            </p>
          </div>
          <div className="sm:max-w-3xl md:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
              <div className="col-span-full">
                <Field className="gap-2">
                  <FieldLabel htmlFor="name">Property Name</FieldLabel>
                  <FieldContent>
                    <Input
                      id="name"
                      name="name"
                      defaultValue={property?.name}
                      placeholder="Luxury apartment in New Cairo"
                    />
                    <FieldError>{state.errors?.name}</FieldError>
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-2">
                <Field className="gap-2">
                  <FieldLabel htmlFor="category">Category</FieldLabel>
                  <FieldContent>
                    <select
                      id="category"
                      name="category"
                      defaultValue={property?.category ?? propertyCategoryOptions[0]}
                      className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      {propertyCategoryOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    <FieldError>{state.errors?.category}</FieldError>
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-2">
                <Field className="gap-2">
                  <FieldLabel htmlFor="operationType">Operation Type</FieldLabel>
                  <FieldContent>
                    <select
                      id="operationType"
                      name="operationType"
                      defaultValue={property?.operationType ?? operationTypeOptions[0]}
                      className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      {operationTypeOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    <FieldError>{state.errors?.operationType}</FieldError>
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-2">
                <Field className="gap-2">
                  <FieldLabel htmlFor="propertyStatus">Status</FieldLabel>
                  <FieldContent>
                    <select
                      id="propertyStatus"
                      name="propertyStatus"
                      defaultValue={property?.propertyStatus ?? statusOptions[0]}
                      className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      {statusOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    <FieldError>{state.errors?.propertyStatus}</FieldError>
                  </FieldContent>
                </Field>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Section 2: Location & Size */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-balance font-serif text-xl font-normal text-foreground">
              Location & Size
            </h2>
            <p className="mt-1 text-pretty text-muted-foreground text-sm leading-6">
              Where is the property and how big is it?
            </p>
          </div>
          <div className="sm:max-w-3xl md:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
              <div className="col-span-full sm:col-span-4">
                <Field className="gap-2">
                  <FieldLabel htmlFor="location">Location</FieldLabel>
                  <FieldContent>
                    <Input id="location" name="location" defaultValue={property?.location ?? ""} placeholder="New Cairo, 5th Settlement" />
                    <FieldError>{state.errors?.location}</FieldError>
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-2">
                <Field className="gap-2">
                  <FieldLabel htmlFor="area">Area (m&sup2;)</FieldLabel>
                  <FieldContent>
                    <Input
                      id="area"
                      name="area"
                      type="number"
                      min="1"
                      step="0.01"
                      defaultValue={property?.area ?? ""}
                      placeholder="150"
                    />
                    <FieldError>{state.errors?.area}</FieldError>
                  </FieldContent>
                </Field>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Section 3: Features */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-balance font-serif text-xl font-normal text-foreground">
              Features
            </h2>
            <p className="mt-1 text-pretty text-muted-foreground text-sm leading-6">
              Property specifications and amenities.
            </p>
          </div>
          <div className="sm:max-w-3xl md:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
              <div className="col-span-full sm:col-span-3">
                <Field className="gap-2">
                  <FieldLabel htmlFor="finishing">Finishing</FieldLabel>
                  <FieldContent>
                    <Input id="finishing" name="finishing" defaultValue={property?.finishing ?? ""} placeholder="Super Lux" />
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-3">
                <Field className="gap-2">
                  <FieldLabel htmlFor="buildYear">Build Year</FieldLabel>
                  <FieldContent>
                    <Input
                      id="buildYear"
                      name="buildYear"
                      type="number"
                      min="1900"
                      step="1"
                      defaultValue={property?.buildYear ?? ""}
                      placeholder="2022"
                    />
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-3">
                <Field className="gap-2">
                  <FieldLabel htmlFor="elevatorsCount">Elevators</FieldLabel>
                  <FieldContent>
                    <Input
                      id="elevatorsCount"
                      name="elevatorsCount"
                      type="number"
                      min="0"
                      step="1"
                      defaultValue={property?.elevatorsCount ?? "0"}
                    />
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-3">
                <Field className="gap-2">
                  <FieldLabel htmlFor="hasGarage">Garage</FieldLabel>
                  <FieldContent>
                    <div className="flex h-10 items-center">
                      <input
                        id="hasGarage"
                        name="hasGarage"
                        type="checkbox"
                        defaultChecked={property?.hasGarage ?? false}
                        className="h-4 w-4 rounded border-border"
                      />
                      <span className="ml-2 text-sm text-foreground">Has attached garage</span>
                    </div>
                  </FieldContent>
                </Field>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Section 4: Financials */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-balance font-serif text-xl font-normal text-foreground">
              Financials
            </h2>
            <p className="mt-1 text-pretty text-muted-foreground text-sm leading-6">
              Pricing, rent values, and deposits.
            </p>
          </div>
          <div className="sm:max-w-3xl md:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
              <div className="col-span-full sm:col-span-3">
                <Field className="gap-2">
                  <FieldLabel htmlFor="price">Price (Sale)</FieldLabel>
                  <FieldContent>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue={property?.price ?? ""}
                      placeholder="5000000"
                    />
                    <FieldError>{state.errors?.price}</FieldError>
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-3">
                <Field className="gap-2">
                  <FieldLabel htmlFor="rentValue">Rent Value</FieldLabel>
                  <FieldContent>
                    <Input
                      id="rentValue"
                      name="rentValue"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue={property?.rentValue ?? ""}
                      placeholder="25000"
                    />
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-3">
                <Field className="gap-2">
                  <FieldLabel htmlFor="rentPeriod">Rent Period</FieldLabel>
                  <FieldContent>
                    <Input
                      id="rentPeriod"
                      name="rentPeriod"
                      defaultValue={property?.rentPeriod ?? ""}
                      placeholder="Monthly"
                    />
                  </FieldContent>
                </Field>
              </div>

              <div className="col-span-full sm:col-span-3">
                <Field className="gap-2">
                  <FieldLabel htmlFor="securityDeposit">Security Deposit</FieldLabel>
                  <FieldContent>
                    <Input
                      id="securityDeposit"
                      name="securityDeposit"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue={property?.securityDeposit ?? ""}
                      placeholder="50000"
                    />
                  </FieldContent>
                </Field>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex items-center justify-end space-x-4">
          <FieldError>{state.message}</FieldError>
          <Button className="whitespace-nowrap min-w-32" type="submit" disabled={pending}>
            {pending ? "Saving..." : submitLabel}
          </Button>
        </div>
      </form>
    </div>
  )
}
