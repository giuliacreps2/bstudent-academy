import Link from "next/link";
import { PBack, PLink, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, SETTINGS as T } from "@/lib/mvp/genitore";

// Genitore 12 · Impostazioni (mockup genitore/15-GenB-10-Impostazioni)
export default function ParentSettingsPage() {
  return (
    <PScreen
      className="px-4 pt-7"
      footer={
        // TODO (backend): «Esci» quando il genitore avrà il suo login
        <PLink href={R.site}>{T.exit}</PLink>
      }
    >
      <div className="flex items-center gap-3">
        <PBack href={R.page} bg="#E9E0F7" />
        <PTitle size={28}>{T.title}</PTitle>
      </div>
      <div className="flex flex-col gap-5 pt-5">
        {T.groups.map((g, i) => (
          <ul key={i} className="flex flex-col divide-y divide-[#DDD3EC] rounded-[22px] bg-[#F4EFFB] px-5 py-2">
            {g.map((it) => (
              <li key={it.title}>
                <Link href={it.to ? R[it.to] : "#"} className="flex min-h-[72px] items-center gap-3.5 py-3 text-[#17112D] no-underline">
                  <span className="flex flex-1 flex-col">
                    <b className="text-[18px]">{it.title}</b>
                    <span className="text-[15px] text-[#5A5070]">{it.text}</span>
                  </span>
                  <span aria-hidden="true" className="text-[20px] text-[#3A2066]">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </PScreen>
  );
}
