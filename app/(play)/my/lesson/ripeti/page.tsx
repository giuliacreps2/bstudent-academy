import { Announce, StudyHeader } from "@/components/study-mvp/Study";
import { ANNOUNCE, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Studia nuova 7 · Annuncio: ripeti tutto (mockup studia/16-Interrogazione-4-Memoria-i5w9-z2b4). «Torno dopo» riporta al percorso.
export default function Page() {
  return <Announce header={<StudyHeader back={R.trySentences} step={3} />} title={ANNOUNCE.repeatTitle} next={R.repeatVoice} later={R.path} />;
}
