"use client";
// Address text field with suggestions (used in the person form for the birthplace and the written address).
import React from "react";
import { displayPlace, placeOf, searchPlaces, type Place } from "@/lib/vansh/places";

/** A text field for a place / address that helps while typing: after a comma the last word is matched against known districts, towns and countries
 *  (tap one to write its proper name), and a line under it says whether the whole text is recognised on the map — what is not is left for the admin. */
export function AddressInput({ value, onChange, placeholder, hint }: { value: string; onChange: (v: string) => void; placeholder?: string; hint?: string }) {
  const parts = value.split(",");
  const last = parts[parts.length - 1].trim();
  const sug = last.length >= 2 ? searchPlaces(last, 4).filter((x) => x.name !== last) : [];
  const hit = value.trim() ? placeOf(value) : null;
  const pick = (x: Place) => onChange([...parts.slice(0, -1).map((t) => t.trim()), x.name].filter(Boolean).join(", "));
  return (
    <>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder || "टोल / घर, वडा, नगर, जिल्ला"} />
      {sug.length > 0 && (
        <span className="plc-sug" role="listbox" aria-label="ठाउँको सुझाव">
          {sug.map((x) => <button key={x.key} type="button" className="ghost" onClick={() => pick(x)}>{x.name} <small>{x.level === "city" ? x.parent : x.level === "country" ? "विदेश" : "जिल्ला"}</small></button>)}
        </span>
      )}
      {value.trim() && (
        <small className={hit ? "plc-ok" : "plc-no"}>
          {hit === "abroad" ? "🌏 विदेश जस्तो देखियो — देशको नाम लेख्नुहोस्" : hit ? `✅ नक्सामा चिनियो: ${displayPlace(hit).name}${hit.level === "city" ? ` (${hit.name})` : ""}` : "⚠ नक्सामा चिनिएन — एडमिनले पछि मिलाउँछन्"}
        </small>
      )}
      {hint && <small className="mut">{hint}</small>}
    </>
  );
}
