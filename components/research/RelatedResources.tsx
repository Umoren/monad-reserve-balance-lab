import { ResourceCard } from "@/components/cards/ResourceCard";
import type { Resource } from "@/lib/types";

export function RelatedResources({ resources }: { resources: Resource[] }) {
  if (resources.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-tight">Related Resources</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {resources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
    </section>
  );
}
