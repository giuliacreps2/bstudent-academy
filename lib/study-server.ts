import { notFound } from "next/navigation";
import { getTopic } from "@/lib/study";
import type { StudyTopic } from "@/types/study";

/** Argomento completo per le pagine dei passi; 404 se non c'è o non ha ancora contenuti */
export function requireTopic(slug: string): StudyTopic {
  const topic = getTopic(slug);
  if (!topic) notFound();
  return topic;
}
