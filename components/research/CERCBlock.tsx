import { Card, CardContent } from "@/components/ui/card";

export function CERCBlock({
  finding,
  evidence,
  reasoning,
  conclusion
}: {
  finding: string;
  evidence: string;
  reasoning: string;
  conclusion: string;
}) {
  const rows = [
    ["Finding", finding],
    ["Evidence", evidence],
    ["Reasoning", reasoning],
    ["Conclusion", conclusion]
  ];

  return (
    <Card>
      <CardContent className="grid gap-3 p-5">
        {rows.map(([label, value]) => (
          <div className="rounded-md border border-border bg-muted/35 p-4" key={label}>
            <p className="font-mono-ui text-xs font-semibold uppercase text-primary">
              {label}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
