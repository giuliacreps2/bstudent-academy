import { FaqChat } from "@/components/parent-mvp/Interactive";
import { PBack, PButton, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { PHOTO_DOUBTS as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Genitore 7b · I dubbi su foto e AI (mockup genitore/10-GenB-3b-Dubbi-foto)
export default function Page() {
  return (
    <PScreen
      footer={
        <PButton href={R.consents}>{T.cta}</PButton>
      }
    >
      <div className="px-5 pt-7">
        <PBack href={R.consents} />
      </div>
      <div className="px-5 pt-[18px]">
        <PTitle>{T.title}</PTitle>
      </div>
      <FaqChat faq={T.faq} />
    </PScreen>
  );
}
