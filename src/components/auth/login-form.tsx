"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LoginForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPending(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email = String(formData.get("email") ?? "")
    const password = String(formData.get("password") ?? "")

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })

    if (result?.error) {
      setError("Invalid email or password.")
      setPending(false)
    } else {
      router.push("/properties")
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background">
      <div className="flex flex-1 flex-col justify-center px-4 py-10 lg:px-6">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm rounded-xl border border-border bg-card p-8">
          <h3 className="text-balance text-center font-serif text-foreground text-3xl tracking-tight">
            Welcome Back
          </h3>
          <p className="text-pretty text-center text-muted-foreground text-sm dark:text-muted-foreground mt-2">
            Enter your credentials to access your account.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <Label
                className="font-medium text-foreground text-sm dark:text-foreground"
                htmlFor="email"
              >
                Email
              </Label>
              <Input
                autoComplete="email"
                className="mt-2"
                id="email"
                name="email"
                placeholder="admin@bany.com"
                type="email"
                required
              />
            </div>
            <div>
              <Label
                className="font-medium text-foreground text-sm dark:text-foreground"
                htmlFor="password"
              >
                Password
              </Label>
              <Input
                autoComplete="current-password"
                className="mt-2"
                id="password"
                name="password"
                placeholder="**************"
                type="password"
                required
              />
            </div>
            
            {error ? (
              <p className="text-sm font-medium text-destructive">{error}</p>
            ) : null}

            <Button className="mt-4 w-full py-2 font-medium" type="submit" disabled={pending}>
              {pending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
          <p className="mt-6 text-pretty text-center text-muted-foreground text-sm dark:text-muted-foreground">
            Forgot your password?{" "}
            <a
              className="font-medium text-primary hover:text-primary/90 dark:text-primary dark:hover:text-primary/90"
              href="#"
            >
              Reset password
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
