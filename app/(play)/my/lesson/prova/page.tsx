import { Announce, StudyHeader } from "@/components/study-mvp/Study";
import { ANNOUNCE, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Studia nuova 6 · Annuncio: prova a tradurre (mockup studia/12-Interrogazione-4-Memoria-i5w9). «Torno dopo» riporta al percorso.
export default function Page() {
  return <Announce header={<StudyHeader back={R.translateBoard} step={3} />} title={ANNOUNCE.tryTitle} next={R.trySentences} later={R.path} />;
}
