import { StudySearch } from "@/components/study/StudySearch";
import { StartedTopics } from "@/components/study/StartedTopics";

// Studia01 (wireframe «Da zero: Ripasso e Studia»): ricerca di un argomento da studiare a pezzi.
// Ci arriva anche la ricerca della Home con ?q=. Dati finti in lib/study.ts.
export default async function StudyPage(props: PageProps<"/my/study">) {
  const { q } = await props.searchParams;
  const query = typeof q === "string" ? q : "";

  return (
    <div className="flex min-h-[calc(100vh-4rem)] w-full flex-col gap-10">
      <header className="flex flex-col gap-3">
        <h1 className="text-[40px] font-extrabold leading-[48px] text-j-on-night">
          <span aria-hidden="true">📚 </span>Studia
        </h1>
        <p className="text-lg text-j-on-night-muted">Che cosa non hai capito? Cercalo e lo studiamo a pezzi, partendo dal tuo libro.</p>
      </header>

      <StudySearch key={query} initialQuery={query} />

      <div className="mt-auto">
        <StartedTopics />
      </div>
    </div>
  );
}
