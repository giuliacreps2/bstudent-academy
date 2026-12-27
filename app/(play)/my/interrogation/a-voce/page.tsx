import { Cream, FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { ALOUD as T, LATIN, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

// Interrogazione 4b · Prova, poi controlla (mockup interrogazione/10-Interrogazione-4b-Fluida).
// Nel mockup «Vai dalla prof» porta a «Pronto?»; la prima volta passa da «Chi ti interroga» (5a).
export default function OralAloudPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.memory }} eyebrow={T.eyebrow} aa />}
      footer={
        <>
          <PrimaryAction href={R.ready}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.home}>{T.later}</TertiaryAction>
        </>
      }
    >
      <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
      <Cream className="px-[22px] py-5">
        <p lang="la" className="text-[22px] leading-[1.5]">
          {LATIN}
        </p>
      </Cream>
      <details className="group rounded-[28px] bg-j-note-solid">
        <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between px-[22px] text-[17px] font-bold [&::-webkit-details-marker]:hidden">
          <span>{T.check}</span>
          <span aria-hidden="true" className="group-open:rotate-180">
            ▾
          </span>
        </summary>
        <p className="px-[22px] pb-6 pt-0.5 text-[20px] leading-snug">{T.translation}</p>
      </details>
    </FlowScreen>
  );
}
