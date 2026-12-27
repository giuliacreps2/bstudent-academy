import { InfoRow } from "@/components/parent-mvp/Parent";
import { Constancy, Events, Panel, ParentHome } from "@/components/parent-mvp/ParentHome";
import { EVENTS, FIRST_DAYS as T } from "@/lib/mvp/genitore";

// Genitore 9 · I primi giorni (mockup genitore/12-GenB-7-Primi)
export default function ParentFirstDaysPage() {
  return (
    <ParentHome title={T.title} aside={<Events items={[EVENTS.test]} />}>
      <div className="flex flex-col gap-5">
        <Constancy {...T.constancy} />
        <Panel>
          <InfoRow {...T.working} />
        </Panel>
      </div>
    </ParentHome>
  );
}
