"use client"

import { useState, useActionState } from "react"

import { deletePropertyAction } from "@/app/actions/properties"
import { Button } from "@/components/ui/button"
import { Trash2Icon } from "lucide-react"
import type { FormState } from "@/lib/properties"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useTranslation } from "@/context/language-context"

const initialState: FormState = {}

export function DeletePropertyButton({ id }: { id: string }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [state, action, pending] = useActionState(
    async (_prev: FormState, formData: FormData) => {
      const result = await deletePropertyAction(formData)
      setOpen(false)
      return result ?? {}
    },
    initialState,
  )

  return (
    <>
      <Button
        type="button"
        variant="destructive"
        size="sm"
        className="w-full font-medium flex items-center justify-center gap-2"
        onClick={() => setOpen(true)}
      >
        <Trash2Icon className="h-4 w-4" />
        {t("properties.delete")}
      </Button>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif text-xl">{t("properties.deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("properties.deleteDesc")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {state.message && (
            <p className="text-xs text-destructive">{state.message}</p>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>{t("properties.cancel")}</AlertDialogCancel>
            <form action={action}>
              <input type="hidden" name="id" value={id} />
              <Button type="submit" variant="destructive" disabled={pending}>
                {pending ? t("properties.deleting") : t("properties.confirmDelete")}
              </Button>
            </form>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
