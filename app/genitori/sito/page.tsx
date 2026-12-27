import Link from "next/link";
import { PARENT_ROUTES as R, SITE as T } from "@/lib/mvp/genitore";

// Dal sito 1 · Il sito, con il tasto «Genitori» (mockup genitore/24-GenB-B1-Sito).
// È una pagina a parte: la home vera del sito (app/page.tsx) non è nei mockup e non l'ho toccata.
export default function ParentSitePage() {
  return (
    <div className="min-h-dvh bg-[#17112D] bg-[radial-gradient(120%_260px_at_50%_0,#3A2066_0,#17112D_100%)] bg-no-repeat text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-[560px] flex-col px-4 pb-7 pt-7">
        <div className="flex items-center gap-3">
          <p className="flex-1 text-[22px] font-extrabold">{T.brand}</p>
          <Link href={R.signIn} className="inline-flex min-h-11 items-center rounded-full bg-[#DCCDF2] px-5 text-[17px] font-bold text-[#17112D] no-underline">
            {T.parents}
          </Link>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-3.5">
          <h1 className="text-[clamp(38px,11.6vw,46px)] font-extrabold leading-[1.05]">{T.title}</h1>
          <p className="text-[19px] leading-snug text-[#CFC4E6]">{T.text}</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/register" className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-white px-6 text-[17px] font-bold text-[#17112D] no-underline">
            {T.start}
          </Link>
          <Link href="/login" className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#332B52] px-6 text-[17px] font-bold text-white no-underline">
            {T.have}
          </Link>
        </div>
      </div>
    </div>
  );
}
