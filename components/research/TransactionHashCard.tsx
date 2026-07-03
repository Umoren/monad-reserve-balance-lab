import type { Experiment } from "@/lib/types";

export function TransactionHashCard({
  tx
}: {
  tx: Experiment["transactionHashes"][number];
}) {
  return (
    <div className="rounded-md border border-border bg-muted/35 p-4">
      <p className="font-mono-ui text-xs font-semibold uppercase text-muted-foreground">
        {tx.label}
      </p>
      <code className="font-mono-ui mt-2 block break-all rounded bg-[hsl(var(--code-bg))] p-3 text-xs">
        {tx.hash}
      </code>
    </div>
  );
}
