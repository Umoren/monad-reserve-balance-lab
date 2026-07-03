import { OpenQuestionsBoard } from "@/components/collections/OpenQuestionsBoard";
import { PageShell } from "@/components/layout/PageShell";
import { getOpenQuestions } from "@/lib/content";

export default function OpenQuestionsPage() {
  const questions = getOpenQuestions();

  return (
    <PageShell
      eyebrow="Open Questions"
      summary="Questions that still need clearer sources, stronger tests, or better explanations."
      title="What still needs evidence?"
    >
      <OpenQuestionsBoard questions={questions} />
    </PageShell>
  );
}
