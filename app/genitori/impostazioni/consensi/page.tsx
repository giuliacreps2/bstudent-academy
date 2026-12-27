import { ConsentList } from "@/components/parent-mvp/Interactive";
import { PBack, PLink, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, SETTINGS_CONSENTS as T } from "@/lib/mvp/genitore";

// Genitore 12c · Consensi dalle impostazioni (mockup genitore/17-GenB-10c-Consensi). Salvare è del backend.
export default function ParentSettingsConsentsPage() {
  return (
    <PScreen className="px-4 pt-7">
      <div className="flex items-center gap-3">
        <PBack href={R.settings} bg="#E9E0F7" />
        <PTitle size={28}>{T.title}</PTitle>
      </div>
      <p className="py-5 text-[17px] text-[#5A5070]">{T.lead}</p>
      <ConsentList
        items={T.items}
        initial={T.items.map((i) => i.on)}
        cta={T.cta}
        href={R.settings}
        card="rounded-[22px] bg-[#F4EFFB] px-5 py-[22px]"
        middle={
          <section className="mt-5 flex flex-col items-start gap-1.5 rounded-[22px] bg-[#F4EFFB] px-5 py-[18px]">
            <h2 className="text-[19px] font-extrabold">{T.data.title}</h2>
            <p className="text-[17px] leading-snug text-[#5A5070]">{T.data.text}</p>
            {/* TODO (DOMANDE.md): manca l'informativa */}
            <span className="-ml-2">
              <PLink>{T.data.link}</PLink>
            </span>
          </section>
        }
      />
    </PScreen>
  );
}
