import { ResourceCard } from "./ResourceCard";
import type { Resource } from "@/lib/types";

export function EvidenceCard({ resource }: { resource: Resource }) {
  return <ResourceCard resource={resource} />;
}
