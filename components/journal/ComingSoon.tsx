import { Button } from "@/components/journal/Button";
import { Note } from "@/components/journal/Note";

/** Pagina dell'MVP ancora da disegnare: dice cosa ci sarà e riporta alla Home, senza vicoli ciechi */
export function ComingSoon({ emoji, title, text }: { emoji: string; title: string; text: string }) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[40px] font-extrabold leading-[48px] text-j-on-night">
        <span aria-hidden="true">{emoji} </span>
        {title}
      </h1>
      <Note as="div" className="flex max-w-[640px] flex-col items-start gap-5">
        <p className="text-[17px] leading-snug">{text}</p>
        <Button href="/my/dashboard">Torna alla Home</Button>
      </Note>
    </div>
  );
}
