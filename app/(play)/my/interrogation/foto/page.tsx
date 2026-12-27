import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { LATIN, ORAL_ROUTES as R, PHOTO as T } from "@/lib/mvp/interrogazione";

const CORNER = "absolute size-[34px] border-white";

// Interrogazione 2 · Foto della versione (mockup interrogazione/03-Interrogazione-2-Foto).
// La fotocamera vera non c'è ancora: «Scatta» porta al testo letto (TODO backend, DOMANDE.md).
export default function OralPhotoPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.method }} eyebrow={T.eyebrow} />}
      footer={
        <>
          <PrimaryAction href={R.text}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.text}>{T.pick}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[18px] leading-snug text-j-muted-soft">{T.lead}</p>
      </div>
      <div role="img" aria-label="Il mirino della fotocamera sulla pagina del libro" className="relative mt-5 flex h-[420px] items-center justify-center rounded-[28px] bg-[#6A5A52]">
        <span aria-hidden="true" className={`${CORNER} left-3.5 top-3.5 border-l-4 border-t-4`} />
        <span aria-hidden="true" className={`${CORNER} right-3.5 top-3.5 border-r-4 border-t-4`} />
        <span aria-hidden="true" className={`${CORNER} bottom-3.5 left-3.5 border-b-4 border-l-4`} />
        <span aria-hidden="true" className={`${CORNER} bottom-3.5 right-3.5 border-b-4 border-r-4`} />
        <div className="j-on-paper w-[296px] -rotate-2 bg-[#FBF8F1] px-[22px] py-[26px] text-j-ink shadow-[0_14px_30px_rgba(0,0,0,.35)]">
          <p className="text-[15px] font-bold text-j-ink-muted">{T.page}</p>
          <p lang="la" className="mt-2.5 text-[19px] leading-[1.6]">
            {LATIN}
          </p>
        </div>
      </div>
    </FlowScreen>
  );
}
