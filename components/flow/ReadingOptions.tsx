"use client";

import { useId, type CSSProperties } from "react";
import { readingFontOptions, readingSizeOptions, readingSpacingOptions } from "@/constants/account";
import { useReadingPreferences } from "@/hooks/userReadingPreferences";

/** Font, dimensione e spaziatura del pannello «Aa»: tre voci di elenco. La pagina cambia mentre si sceglie */
export function ReadingOptions() {
  const { preferences, update } = useReadingPreferences();
  return (
    <>
      <Choice
        legend="Font"
        columns="flex flex-wrap *:flex-[1_1_90px]"
        options={readingFontOptions.map((o) => ({ key: o.key, label: o.label, style: { fontFamily: o.fontFamily } }))}
        value={preferences.font}
        onChange={(font) => update({ font })}
      />
      <Choice
        legend="Dimensione"
        columns="grid grid-cols-3"
        options={readingSizeOptions}
        value={preferences.textSize}
        onChange={(textSize) => update({ textSize })}
      />
      <Choice
        legend="Spaziatura"
        columns="grid grid-cols-2"
        options={readingSpacingOptions}
        value={preferences.spacing}
        onChange={(spacing) => update({ spacing })}
      />
    </>
  );
}

function Choice<K extends string>({
  legend,
  columns,
  options,
  value,
  onChange,
}: {
  legend: string;
  columns: string;
  options: { key: K; label: string; ariaLabel?: string; letterClass?: string; style?: CSSProperties }[];
  value: K;
  onChange: (key: K) => void;
}) {
  const name = useId();
  return (
    <li>
      <fieldset>
        <legend className="mb-2 text-[15px] font-bold text-j-on-night-muted">{legend}</legend>
        <div className={`gap-2 ${columns}`}>
          {options.map((o) => (
            <label
              key={o.key}
              style={o.style}
              className="flex min-h-12 cursor-pointer items-center justify-center rounded-j-control bg-j-note-solid px-3 text-center font-bold text-j-on-night hover:bg-j-note-solid-hover has-checked:bg-j-on-night has-checked:text-j-night has-focus-visible:outline-[3px] has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
            >
              <input
                type="radio"
                name={name}
                checked={value === o.key}
                onChange={() => onChange(o.key)}
                aria-label={o.ariaLabel}
                className="sr-only"
              />
              <span className={o.letterClass ?? "text-[15px] leading-tight"}>{o.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </li>
  );
}
