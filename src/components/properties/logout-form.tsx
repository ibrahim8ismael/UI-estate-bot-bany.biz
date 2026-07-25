"use client"

import { signOut } from "next-auth/react"

import { Button } from "@/components/ui/button"

export function LogoutForm() {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => signOut({ callbackUrl: "/login" })}
    >
      Sign out
    </Button>
  )
}
