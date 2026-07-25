"use client"

import { useState, useActionState } from "react"
import { deleteClientAction } from "@/app/actions/clients"
import { Button } from "@/components/ui/button"
import { Trash2Icon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export function DeleteClientButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false)
  const [state, action, pending] = useActionState(
    async (_prev: any, formData: FormData) => {
      await deleteClientAction(formData)
      setOpen(false)
      return {}
    },
    {},
  )

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
        onClick={() => setOpen(true)}
      >
        <Trash2Icon className="h-4 w-4 text-destructive" />
      </Button>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif text-xl">Delete Client</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this client contact? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
            <form action={action}>
              <input type="hidden" name="id" value={id} />
              <Button type="submit" variant="destructive" disabled={pending}>
                {pending ? "Deleting..." : "Delete Client"}
              </Button>
            </form>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
