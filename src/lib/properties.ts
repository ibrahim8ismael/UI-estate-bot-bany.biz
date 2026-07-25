import type { Database } from "@/lib/supabase/types"

export const propertyCategoryOptions = [
  "APARTMENT",
  "VILLA",
  "LAND",
  "COMMERCIAL",
] as const

export const operationTypeOptions = ["SALE", "RENT"] as const

export const statusOptions = [
  "متاح",
  "تم البيع",
  "تم التأجير",
] as const

export type PropertyInsert = Database["public"]["Tables"]["Property"]["Insert"]
export type PropertyUpdate = Database["public"]["Tables"]["Property"]["Update"]

export type FormState = {
  message?: string
  errors?: Record<string, string>
}

function getText(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim()
}

function getOptionalText(formData: FormData, key: string) {
  const value = formData.get(key)
  if (!value || String(value).trim() === "") return null
  return String(value).trim()
}

function getNumber(formData: FormData, key: string) {
  const value = Number(formData.get(key))
  return Number.isFinite(value) ? value : NaN
}

function getOptionalNumber(formData: FormData, key: string) {
  const raw = formData.get(key)
  if (!raw || String(raw).trim() === "") return null
  const value = Number(raw)
  return Number.isFinite(value) ? value : null
}

function getBoolean(formData: FormData, key: string) {
  return formData.get(key) === "true" || formData.get(key) === "on"
}

export function parsePropertyFormData(formData: FormData): {
  errors?: Record<string, string>
  values: PropertyInsert | null
} {
  const name = getText(formData, "name")
  const category = getText(formData, "category")
  const operationType = getText(formData, "operationType")
  const propertyStatus = getOptionalText(formData, "propertyStatus")
  const location = getText(formData, "location")
  const finishing = getOptionalText(formData, "finishing")
  
  const price = getNumber(formData, "price")
  const area = getNumber(formData, "area")
  const pricePerSqm = area > 0 ? price / area : 0
  
  const buildYear = getOptionalNumber(formData, "buildYear")
  const elevatorsCount = getOptionalNumber(formData, "elevatorsCount") ?? 0
  const hasGarage = getBoolean(formData, "hasGarage")
  
  const rentValue = getOptionalNumber(formData, "rentValue")
  const rentPeriod = getOptionalText(formData, "rentPeriod")
  const securityDeposit = getOptionalNumber(formData, "securityDeposit")

  const errors: Record<string, string> = {}

  if (!name) {
    errors.name = "Name is required."
  }
  if (!category) {
    errors.category = "Category is required."
  }
  if (!operationType) {
    errors.operationType = "Operation type is required."
  }
  if (!location) {
    errors.location = "Location is required."
  }
  if (!Number.isFinite(price) || price < 0) {
    errors.price = "Price must be a valid positive number."
  }
  if (!Number.isFinite(area) || area <= 0) {
    errors.area = "Area must be a valid positive number."
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: null }
  }

  return {
    values: {
      name,
      category,
      operationType,
      location,
      price,
      area,
      pricePerSqm,
      buildYear,
      finishing,
      elevatorsCount,
      hasGarage,
      propertyStatus,
      rentValue,
      rentPeriod,
      securityDeposit,
    },
  }
}
