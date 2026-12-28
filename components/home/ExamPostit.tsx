import { Pin } from "lucide-react";
import type { ReactNode } from "react";
import { JExamNote } from "@/components/journal/ExamNote";
import { PostIt } from "@/components/journal/PostIt";
import type { HomeExam } from "@/types/home";

/**
 * Il post-it giallo di una verifica, con la sua nota attaccata sopra. Conta la larghezza della colonna, non dello schermo:
 * da 620px la nota sta a destra dentro il post-it, che si allunga con lei; sotto spunta dal bordo in basso.
 */
export function ExamPostit({
  exam,
  label,
  note = true,
  onCloseNote,
  children,
}: {
  exam: HomeExam;
  label: ReactNode;
  /** false quando la prova è passata */
  note?: boolean;
  /** Se c'è, la nota ha una X che la chiude */
  onCloseNote?: () => void;
  /** Dentro, il titolo ha id="urgenza" */
  children: ReactNode;
}) {
  return (
    <div className="@container">
      <div className="@min-[620px]:grid @min-[620px]:grid-cols-1">
        <PostIt
          labelledBy="urgenza"
          className="@min-[620px]:flex @min-[620px]:flex-col @min-[620px]:[grid-area:1/1] @min-[620px]:[&>div]:flex-1"
          label={
            <span className="flex items-start gap-2 text-[13px] leading-[18px] tracking-[0.04em] @min-[620px]:text-[14px]">
              <Pin aria-hidden="true" size={17} className="shrink-0" />
              <span>{label}</span>
            </span>
          }
        >
          <div
            className={`@min-[620px]:flex @min-[620px]:min-h-[202px] @min-[620px]:flex-col ${
              note ? "pb-11 @min-[620px]:pb-0 @min-[620px]:pr-[236px]" : ""
            }`}
          >
            {children}
          </div>
        </PostIt>
        {note && (
          <JExamNote
            key={exam.id}
            examId={exam.id}
            onHide={onCloseNote}
            title={exam.kind === "interrogazione" ? "Nota per l'interrogazione" : "Nota per la verifica"}
            className="-mr-1 -mt-[52px] ml-auto w-[87%] @min-[620px]:-mr-2 @min-[620px]:mb-6 @min-[620px]:mt-[30px] @min-[620px]:w-[258px] @min-[620px]:self-start @min-[620px]:[grid-area:1/1]"
          />
        )}
      </div>
    </div>
  );
}

export const POSTIT_TITLE = "text-[30px] font-extrabold leading-tight @min-[620px]:text-[36px]";
export const POSTIT_TEXT = "mt-2 text-[17px] leading-relaxed text-j-ink @min-[620px]:text-[18.5px]";
export const POSTIT_ACTIONS =
  "mt-5 flex flex-col gap-2 @min-[620px]:mt-auto @min-[620px]:flex-row @min-[620px]:flex-wrap @min-[620px]:items-center @min-[620px]:gap-x-4 @min-[620px]:pt-5";
