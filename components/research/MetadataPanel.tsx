import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MetadataPanel({
  rows
}: {
  rows: Array<{ label: string; value: string | string[] }>;
}) {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>Source details</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {rows.map((row) => (
          <div key={row.label}>
            <p className="font-mono-ui text-xs font-semibold uppercase text-muted-foreground">
              {row.label}
            </p>
            <div className="mt-2 text-sm leading-6">
              {Array.isArray(row.value) ? row.value.join(", ") : row.value}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
