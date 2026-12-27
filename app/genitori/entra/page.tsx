import { Field, GoogleButton, OrLine, PBack, PButton, PLink, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { ACCOUNT, PARENT_EMAIL, PARENT_ROUTES as R, SIGN_IN as T } from "@/lib/mvp/genitore";

// Dal sito 2 · Entra come genitore (mockup genitore/25-GenB-B2-Entra). L'accesso vero è del backend.
export default function ParentSignInPage() {
  return (
    <PScreen
      footer={
        <>
          <PButton href={R.page}>{T.cta}</PButton>
          <PButton href={R.newAccount} tone="soft">
            {T.first}
          </PButton>
        </>
      }
    >
      <div className="px-5 pt-7">
        <PBack href={R.site} />
      </div>
      <div className="flex flex-col gap-2 px-5 pt-[22px]">
        <PTitle size={34}>{T.title}</PTitle>
        <p className="text-[18px] leading-snug text-[#5A5070]">{T.lead}</p>
      </div>
      <div className="flex flex-col gap-[18px] px-5 pt-[26px]">
        <GoogleButton href={R.page} />
        <OrLine>{ACCOUNT.or}</OrLine>
        <Field id="le" label={ACCOUNT.email} type="email" defaultValue={PARENT_EMAIL} autoComplete="email" />
        <Field id="lp" label={T.password} type="password" autoComplete="current-password" />
        <div className="self-center">
          {/* TODO (DOMANDE.md): manca la schermata per la password dimenticata */}
          <PLink>{T.forgot}</PLink>
        </div>
      </div>
    </PScreen>
  );
}
