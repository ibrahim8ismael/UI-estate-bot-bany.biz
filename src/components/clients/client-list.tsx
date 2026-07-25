"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EyeIcon, Edit2Icon } from "lucide-react"
import { ClientDialog } from "@/components/clients/client-dialog"
import { ViewClientDialog } from "@/components/clients/view-client-dialog"
import { DeleteClientButton } from "@/components/clients/delete-client-button"
import { currency } from "@/lib/format"
import { useTranslation } from "@/context/language-context"

const STAGE_CLASSES: Record<string, string> = {
  NEW:         "border-blue-200 bg-blue-50 text-blue-700",
  CONTACTED:   "border-purple-200 bg-purple-50 text-purple-700",
  NEGOTIATING: "border-amber-200 bg-amber-50 text-amber-700",
  CLOSED:      "border-emerald-200 bg-emerald-50 text-emerald-700",
}

function StageBadge({ stage }: { stage?: string }) {
  const { t } = useTranslation()
  const key = stage ?? "NEW"
  const label = t(`stages.${key}`) !== `stages.${key}` ? t(`stages.${key}`) : key
  const classes = STAGE_CLASSES[key] ?? ""
  return (
    <Badge variant="outline" className={classes}>
      {label}
    </Badge>
  )
}

export function ClientList({
  clients,
  error,
}: {
  clients: any[]
  error: any
}) {
  const { t } = useTranslation()

  return (
    <div className="flex flex-1 flex-col gap-6 py-6">
      {/* ── Page Header ───────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground">
            {t("clients.title")}
          </h1>
          <p className="text-base text-muted-foreground">
            {t("clients.subtitle")}
          </p>
        </div>
        <ClientDialog>
          <Button className="h-9 font-medium">{t("clients.addClient")}</Button>
        </ClientDialog>
      </div>

      {/* ── Error ─────────────────────────── */}
      {error && (
        <div className="rounded-xl border border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Supabase error: {(error as any).message}
        </div>
      )}

      {/* ── Empty ─────────────────────────── */}
      {!error && !clients.length && (
        <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
          {t("clients.noClients")}
        </div>
      )}

      {/* ── Table ─────────────────────────── */}
      {clients.length > 0 && (
        <Card className="border border-border bg-card shadow-none">
          <CardHeader className="pb-4">
            <CardTitle className="font-serif text-xl font-normal">{t("clients.allClients")}</CardTitle>
            <CardDescription>
              {clients.length} {t("clients.contactsCount")}
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0 pb-4 sm:px-6">
            <Table className="min-w-[700px]">
              <TableHeader>
                <TableRow>
                  <TableHead>{t("clients.colName")}</TableHead>
                  <TableHead>{t("clients.colContact")}</TableHead>
                  <TableHead>{t("clients.colStage")}</TableHead>
                  <TableHead>{t("clients.colBudget")}</TableHead>
                  <TableHead>{t("clients.colPreferences")}</TableHead>
                  <TableHead>{t("clients.colAdded")}</TableHead>
                  <TableHead className="text-right rtl:text-left">{t("clients.colActions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.map((client: any) => (
                  <TableRow key={client.id}>
                    <TableCell className="font-medium">{client.name}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-0.5 text-sm">
                        <span className="text-foreground">{client.email || "–"}</span>
                        <span className="text-muted-foreground">{client.phone || "–"}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StageBadge stage={client.stage} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {client.budget ? currency(client.budget) : "–"}
                    </TableCell>
                    <TableCell className="max-w-[160px] truncate text-muted-foreground">
                      {client.preferences || "–"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {client.createdAt
                        ? new Date(client.createdAt).toLocaleDateString()
                        : "–"}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end rtl:justify-start gap-1">
                        <ViewClientDialog client={client}>
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <EyeIcon className="h-4 w-4" />
                          </Button>
                        </ViewClientDialog>
                        <ClientDialog client={client}>
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <Edit2Icon className="h-4 w-4" />
                          </Button>
                        </ClientDialog>
                        <DeleteClientButton id={client.id} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
