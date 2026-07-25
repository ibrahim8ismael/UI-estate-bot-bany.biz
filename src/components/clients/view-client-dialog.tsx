"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { currency } from "@/lib/format"
import { useTranslation } from "@/context/language-context"

const STAGE_CLASSES: Record<string, string> = {
  NEW:         "border-blue-200 bg-blue-50 text-blue-700",
  CONTACTED:   "border-purple-200 bg-purple-50 text-purple-700",
  NEGOTIATING: "border-amber-200 bg-amber-50 text-amber-700",
  CLOSED:      "border-emerald-200 bg-emerald-50 text-emerald-700",
}

export function ViewClientDialog({
  client,
  children,
}: {
  client: any
  children?: React.ReactNode
}) {
  const { t, locale } = useTranslation()
  const [open, setOpen] = useState(false)

  const stageKey = client?.stage ?? "NEW"
  const stageLabel = t(`stages.${stageKey}`) !== `stages.${stageKey}` ? t(`stages.${stageKey}`) : stageKey
  const stageClasses = STAGE_CLASSES[stageKey] ?? ""

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {children && (
        <div
          onClick={() => setOpen(true)}
          className="inline-block cursor-pointer"
        >
          {children}
        </div>
      )}
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <div className="flex items-center justify-between gap-3 pr-6 rtl:pl-6 rtl:pr-0">
            <DialogTitle className="font-serif text-2xl font-normal text-foreground">
              {client.name}
            </DialogTitle>
            <Badge variant="outline" className={stageClasses}>
              {stageLabel}
            </Badge>
          </div>
          <DialogDescription>
            {t("clients.viewClientDesc")}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-3">
          <div className="grid grid-cols-2 gap-4 rounded-xl bg-muted/50 p-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("clients.email")}</p>
              <p className="mt-1 text-sm font-medium text-foreground break-all">
                {client.email || "–"}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("clients.phone")}</p>
              <p className="mt-1 text-sm font-medium text-foreground">
                {client.phone || "–"}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("clients.colBudget")}</p>
              <p className="mt-1 text-sm font-medium text-foreground">
                {client.budget ? currency(client.budget) : "–"}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("clients.colAdded")}</p>
              <p className="mt-1 text-sm font-medium text-foreground">
                {client.createdAt
                  ? new Date(client.createdAt).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "–"}
              </p>
            </div>
          </div>

          {client.preferences && (
            <div className="rounded-xl border border-border p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("clients.preferences")}</p>
              <p className="mt-1 text-sm text-foreground leading-relaxed">
                {client.preferences}
              </p>
            </div>
          )}

          {client.rentDuration && (
            <div className="rounded-xl border border-border p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Rent Duration</p>
              <p className="mt-1 text-sm text-foreground">
                {client.rentDuration}
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            {t("common.close")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
