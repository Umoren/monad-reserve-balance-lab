import { ArrowRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function ResultTrace({
  inputs,
  expected,
  observed
}: {
  inputs: string[];
  expected: string;
  observed: string;
}) {
  return (
    <Card>
      <CardContent className="grid gap-5 p-5">
        <h2 className="font-semibold">Result Trace</h2>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {inputs.map((input, index) => (
            <div className="flex items-center gap-2" key={input}>
              <span className="rounded-md border border-border bg-muted/40 px-3 py-2">
                {input}
              </span>
              {index < inputs.length - 1 ? (
                <ArrowRight className="text-muted-foreground" size={16} />
              ) : null}
            </div>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <TraceCell label="Expected">{expected}</TraceCell>
          <TraceCell label="Observed">{observed}</TraceCell>
        </div>
      </CardContent>
    </Card>
  );
}

function TraceCell({ label, children }: { label: string; children: string }) {
  return (
    <div className="rounded-md border border-border bg-muted/35 p-4">
      <p className="font-mono-ui text-xs font-semibold uppercase text-primary">{label}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{children}</p>
    </div>
  );
}
