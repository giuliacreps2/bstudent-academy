import { InfoRow } from "@/components/parent-mvp/Parent";
import { Constancy, Events, Panel, ParentHome, WeekBars } from "@/components/parent-mvp/ParentHome";
import { EVENTS, PAGE as T } from "@/lib/mvp/genitore";

// Genitore 11 · La pagina del genitore (mockup genitore/14-GenB-9-Pagina; al computer 18-GenB-Computer)
export default function ParentPage() {
  return (
    <ParentHome
      title={T.title}
      aside={
        <>
          <Panel className="lg:gap-5">
            <InfoRow {...T.can} />
            <span aria-hidden="true" className="h-px bg-[#DDD3EC]" />
            <InfoRow {...T.working} />
          </Panel>
          <Events items={[EVENTS.test, EVENTS.oral]} framed />
        </>
      }
    >
      <Constancy {...T.constancy}>
        <WeekBars weeks={T.weeks} label={T.weeksLabel} />
      </Constancy>
    </ParentHome>
  );
}
