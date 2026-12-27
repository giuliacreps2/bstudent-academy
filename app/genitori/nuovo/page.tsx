import { Field, GoogleButton, OrLine, PBack, PButton, PLink, PScreen } from "@/components/parent-mvp/Parent";
import { ACCOUNT as T, PARENT_EMAIL, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Genitore Prima volta 1 · Crea l’account (mockup genitore/26-GenB-B3-Account). L'account vero va fatto nel backend: qui si va avanti e basta.
export default function Page() {
  return (
    <PScreen
      footer={
        <>
          <PButton href={R.child}>{T.cta}</PButton>
          <PLink href={R.signIn}>{T.have}</PLink>
        </>
      }
    >
      <div className="flex flex-col gap-3 bg-[#3A2066] px-5 pb-[58px] pt-7">
        <PBack href={R.signIn} />
        <h1 className="pt-2 text-[34px] font-extrabold leading-[1.1] text-white">{T.title}</h1>
        <p className="text-[17px] leading-snug text-[#DCCDF2]">{T.leadNew}</p>
      </div>
      <div className="-mt-8 flex flex-col gap-5 rounded-t-[32px] bg-white px-5 pt-[30px]">
        <GoogleButton href={R.child} />
        <OrLine>{T.or}</OrLine>
        <Field id="em" label={T.email} type="email" defaultValue={PARENT_EMAIL} autoComplete="email" />
        <Field id="pw" label={T.password} type="password" autoComplete="new-password" />
      </div>
    </PScreen>
  );
}
