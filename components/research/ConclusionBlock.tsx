import { CheckCircle2 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function ConclusionBlock({ children }: { children: string }) {
  return (
    <Card className="border-primary/45 bg-primary/10">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-primary">
          <CheckCircle2 size={18} />
          <h2 className="font-semibold">Conclusion</h2>
        </div>
        <p className="mt-4 text-sm leading-6">{children}</p>
      </CardContent>
    </Card>
  );
}
