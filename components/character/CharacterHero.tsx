"use client";

import Image from "next/image";
import { ArrowUturnLeftIcon } from "@heroicons/react/24/outline";
import { useCharacter } from "./CharacterContext";

export function CharacterHero() {
  const {
    character,
    selectedCharacterId,
    equipCharacter,
    isViewedCharacterEquipped,
    previewedStage,
    isViewingPastStage,
    setPreviewedStageId,
  } = useCharacter();

  const lastReachedId = [...character.evolutionStages]
    .reverse()
    .find((s) => s.reached)?.id;

  return (
    <div className="relative flex h-full min-h-125 flex-col overflow-hidden j-on-paper rounded-j-card bg-j-lavender">
      <div className="relative flex-1">
        <Image
          key={previewedStage.id}
          src={previewedStage.portraitUrl ?? "/placeholder-skin.png"}
          alt={character.name}
          fill
          priority
          className="object-contain object-bottom"
        />
      </div>

      {/* Overlay in alto: nome + stadio */}
      <div className="pointer-events-none absolute inset-x-0 top-0 p-5 sm:p-7">
        <div className="pointer-events-auto max-w-xs rounded-j-note bg-j-photocopy px-5 py-4 text-j-ink shadow-j-paper">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">
            Il mio personaggio
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
            {character.name}
          </h1>
          <p className="mt-1 text-sm font-bold">
            {previewedStage.label}
          </p>
          <p className="mt-2 text-sm leading-5 text-j-ink-muted">
            Ogni attività fa evolvere il tuo personaggio.
          </p>

          {isViewingPastStage && lastReachedId && (
            <button
              type="button"
              onClick={() => setPreviewedStageId(lastReachedId)}
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline underline-offset-4"
            >
              <ArrowUturnLeftIcon className="h-3.5 w-3.5" />
              Torna allo stadio attuale
            </button>
          )}
        </div>
      </div>

      {/* Equip button */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <div className="pointer-events-auto flex justify-end">
          <button
            type="button"
            onClick={() => equipCharacter(selectedCharacterId)}
            disabled={isViewedCharacterEquipped}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isViewedCharacterEquipped
              ? "Personaggio equipaggiato ✓"
              : "Equipaggia"}
          </button>
        </div>
      </div>
    </div>
  );
}
