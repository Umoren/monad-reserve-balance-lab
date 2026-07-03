import { AlertTriangle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function LimitationBlock({ limitations }: { limitations: string[] }) {
  return (
    <Card className="border-warning/45 bg-warning/10">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-warning">
          <AlertTriangle size={18} />
          <h2 className="font-semibold">Limitations</h2>
        </div>
        <ul className="mt-4 grid gap-2 text-sm leading-6">
          {limitations.map((limitation) => (
            <li key={limitation}>{limitation}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
