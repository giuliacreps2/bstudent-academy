import { FlowScreen, PrimaryAction, RoundButton } from "@/components/flow/Flow";
import { DIARY_ROUTES as R, DOUBLE as T } from "@/lib/mvp/diario";

// Diario 9 · È una doppia (mockup diario/06-Diario-9-Doppia)
export default function DiaryDoublePage() {
  return (
    <FlowScreen
      header={
        <div className="flex justify-end">
          <RoundButton kind="close" label="Chiudi" href={R.dashboard} />
        </div>
      }
      footer={
        <>
          <PrimaryAction href={R.home}>{T.cta}</PrimaryAction>
          <div aria-hidden="true" className="h-[52px]" />
        </>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <div role="img" aria-label="Due sticker del lupo" className="relative flex h-[380px] w-[300px] items-center justify-center">
          <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle,rgba(220,205,242,.45),transparent_66%)]" />
          <span aria-hidden="true" className="j-sticker absolute left-[22px] top-[70px] rotate-[-12deg] text-[130px] leading-none opacity-60">
            {T.sticker}
          </span>
          <span aria-hidden="true" className="j-sticker relative left-6 top-6 rotate-[6deg] text-[150px] leading-none">
            {T.sticker}
          </span>
        </div>
        <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[18px] text-j-muted-soft">{T.text}</p>
      </div>
    </FlowScreen>
  );
}
