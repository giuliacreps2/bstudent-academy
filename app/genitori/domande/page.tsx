import { FaqChat } from "@/components/parent-mvp/Interactive";
import { PBack, PButton, PLink, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { DOUBTS as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Genitore 2 · I suoi dubbi (mockup genitore/02-GenB-2-Dubbi)
export default function Page() {
  return (
    <PScreen
      footer={
        <>
          <PButton href={R.account}>{T.cta}</PButton>
          {/* TODO (DOMANDE.md): dove porta «Per ora no» */}
          <PLink>{T.no}</PLink>
        </>
      }
    >
      <div className="px-5 pt-7">
        <PBack href={R.sofia} />
      </div>
      <div className="px-5 pt-[18px]">
        <PTitle>{T.title}</PTitle>
      </div>
      <FaqChat faq={T.faq} first={T.first} />
    </PScreen>
  );
}
