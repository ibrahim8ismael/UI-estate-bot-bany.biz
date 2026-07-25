"use client"

import { useActionState } from "react"

import { deletePropertyAction } from "@/app/actions/properties"
import { Button } from "@/components/ui/button"
import type { FormState } from "@/lib/properties"

const initialState: FormState = {}

export function DeletePropertyButton({ id }: { id: string }) {
  const [state, action, pending] = useActionState(
    async (_prev: FormState, formData: FormData) => {
      const result = await deletePropertyAction(formData)
      return result ?? {}
    },
    initialState,
  )

  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="destructive" size="sm" className="w-full font-medium" disabled={pending}>
        {pending ? "..." : "Del"}
      </Button>
      {state.message ? (
        <p className="mt-1 text-xs text-red-500">{state.message}</p>
      ) : null}
    </form>
  )
}
