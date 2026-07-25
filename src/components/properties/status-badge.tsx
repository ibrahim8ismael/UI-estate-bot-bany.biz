import { Badge } from "@/components/ui/badge"

export function StatusBadge({ status }: { status: string }) {
  const variant =
    status === "available"
      ? "default"
      : status === "pending"
        ? "secondary"
        : status === "sold"
          ? "destructive"
          : "outline"

  return <Badge variant={variant}>{status}</Badge>
}
