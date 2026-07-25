import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PhoneIcon, MailIcon, MoreHorizontalIcon } from "lucide-react"
import { createSupabaseClient } from "@/lib/supabase/server"

type ClientStatus = "Lead" | "Negotiating" | "Closed" | string

export default async function ClientsPage() {
  const supabase = createSupabaseClient()
  const { data: clientsRaw, error } = await supabase.from("Client").select("*")
  const clients = (clientsRaw || []) as any[]

  const getStatusBadge = (status: ClientStatus) => {
    switch (status) {
      case "Lead":
        return <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700">Lead</Badge>
      case "Negotiating":
        return <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700">Negotiating</Badge>
      case "Closed":
        return <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700">Closed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const columns: { title: string, value: ClientStatus }[] = [
    { title: "Leads", value: "Lead" },
    { title: "Negotiating", value: "Negotiating" },
    { title: "Closed Deals", value: "Closed" },
  ]

  return (
    <div className="flex flex-1 flex-col gap-6 py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground">
            Client Directory
          </h1>
          <p className="text-base text-muted-foreground">
            Manage your leads, active negotiations, and closed clients.
          </p>
        </div>
        <Button className="font-medium text-primary-foreground shadow">
          Add Client
        </Button>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Supabase returned: {error.message}
        </div>
      ) : !clients.length ? (
        <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
          No clients yet. Add your first client to start managing your pipeline.
        </div>
      ) : (
        <Tabs defaultValue="table" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="table">Table View</TabsTrigger>
            <TabsTrigger value="crm">CRM Pipeline</TabsTrigger>
          </TabsList>
          
          <TabsContent value="table" className="focus-visible:outline-none">
            <Card className="border border-border bg-card shadow-none">
              <CardHeader className="pb-4">
                <CardTitle className="font-serif text-xl font-normal">All Clients</CardTitle>
                <CardDescription>A comprehensive list of all contacts.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact Info</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Interest</TableHead>
                      <TableHead>Added On</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {clients.map((client) => (
                      <TableRow key={client.id}>
                        <TableCell className="font-medium">{client.name}</TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-0.5 text-sm">
                            <span className="text-foreground">{client.email}</span>
                            <span className="text-muted-foreground">{client.phone}</span>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(client.status || "Lead")}</TableCell>
                        <TableCell className="text-muted-foreground">{client.propertyInterest || "-"}</TableCell>
                        <TableCell className="text-muted-foreground">{client.createdAt ? new Date(client.createdAt).toLocaleDateString() : "-"}</TableCell>
                        <TableCell>
                          <div className="flex justify-end gap-2">
                            <Button size="icon" variant="ghost" className="h-8 w-8">
                              <PhoneIcon className="h-4 w-4 text-muted-foreground" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8">
                              <MailIcon className="h-4 w-4 text-muted-foreground" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8">
                              <MoreHorizontalIcon className="h-4 w-4 text-muted-foreground" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="crm" className="focus-visible:outline-none">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {columns.map((col) => (
                <div key={col.value} className="flex flex-col gap-4">
                  <div className="flex items-center justify-between rounded-t-lg border-b-2 border-primary/20 pb-2">
                    <h3 className="font-serif text-lg font-medium tracking-tight text-foreground">
                      {col.title}
                    </h3>
                    <Badge variant="secondary" className="font-normal tabular-nums bg-muted/50">
                      {clients.filter(c => (c.status || "Lead") === col.value).length}
                    </Badge>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    {clients
                      .filter((c) => (c.status || "Lead") === col.value)
                      .map((client) => (
                        <Card key={client.id} className="border border-border bg-card shadow-sm cursor-pointer transition-shadow hover:shadow-md">
                          <CardHeader className="p-4 pb-2">
                            <div className="flex items-start justify-between gap-2">
                              <CardTitle className="text-base font-medium leading-none">{client.name}</CardTitle>
                              {getStatusBadge(client.status || "Lead")}
                            </div>
                            {client.propertyInterest && (
                              <CardDescription className="text-xs mt-1.5">
                                Interest: <span className="font-medium text-foreground">{client.propertyInterest}</span>
                              </CardDescription>
                            )}
                          </CardHeader>
                          <CardFooter className="p-4 pt-2 flex items-center justify-between text-muted-foreground">
                            <span className="text-xs">
                              {client.createdAt ? `Added ${new Date(client.createdAt).toLocaleDateString()}` : ""}
                            </span>
                            <div className="flex -space-x-1">
                              <Button size="icon" variant="ghost" className="h-7 w-7 rounded-full bg-background border border-border shadow-sm">
                                <PhoneIcon className="h-3 w-3" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-7 w-7 rounded-full bg-background border border-border shadow-sm">
                                <MailIcon className="h-3 w-3" />
                              </Button>
                            </div>
                          </CardFooter>
                        </Card>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
