import { Cream, DarkCard } from "@/components/flow/Flow";
import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { ORAL_ROUTES as R, TEXT as T } from "@/lib/mvp/interrogazione";

// Interrogazione 2b · Il testo è giusto? (mockup interrogazione/04-Interrogazione-2b-Testo)
export default function OralTextPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Rifai la foto", href: R.photo }} eyebrow={T.eyebrow} aa />}
      footer={
        <>
          <PrimaryAction href={R.correction}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.photo}>{T.retake}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-[30px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[17px] leading-snug text-j-muted-soft">{T.lead}</p>
      </div>
      <Cream className="px-[22px] py-5">
        <p lang="la" className="text-[22px] leading-[1.5]">
          {T.before}
          <mark className="rounded-[6px] bg-j-latin px-1 py-px text-j-ink">{T.misread}</mark>
          {T.after}
        </p>
      </Cream>
      <DarkCard className="flex flex-col gap-2 rounded-[22px] px-5 py-[18px]">
        <p className="text-[16px] text-j-muted-soft">{T.note}</p>
        <label htmlFor="parola" className="text-[14px] font-bold">
          {T.label}
        </label>
        <input
          id="parola"
          lang="la"
          defaultValue={T.fixed}
          className="h-[52px] w-full rounded-[16px] border-2 border-j-latin-ink bg-[#fff] px-3.5 text-[19px] text-j-ink"
        />
      </DarkCard>
    </FlowScreen>
  );
}
