"use client";
// Dialogs for adding / editing / deleting people and relations (ported from the original app.js: form, kidsForm,
// spouseForm, parentForm, addMenu, inviteForm).
import { completeness } from "@/lib/vansh/completeness";
import { PlacesSection, compose, usePlaces, type Val } from "./PlacesSection";
import PhotoCrop, { type PhotoCropHandle } from "./PhotoCrop";
import React, { useEffect, useMemo, useRef, useState } from "react";
import type { VPerson, NewRequest, PersonDoc } from "@/lib/vansh/types";
import { ORDER, ROLE_L } from "@/lib/vansh/graph";
import {
  GOT, buildKidRequests, buildPersonPayload, makeRequest, type KidDraft,
} from "@/lib/vansh/requests";
import { AudPick, type PvChanges } from "./AudPick";
import { HighlightsEditor } from "./HighlightsEditor";
import { hlKey, type Highlight } from "@/lib/vansh/highlights";
import { MARITAL_OPTIONS, ageN, autoMarital, fbOk, np, oppositeGender, surnameOf, wifeNames, withFatherSurname, yr } from "@/lib/vansh/text";
import { gnum } from "@/lib/vansh/generation";
import { checkNewDocs, openDoc, uploadDocs } from "@/lib/vansh/docs";
import { genNo, relMap } from "@/lib/vansh/relations";
import { dispName } from "@/lib/vansh/text";
import { VIRTUAL_ME, kinshipBetween, withAnchor } from "@/lib/vansh/kinship";
import { BRANCH_LEVELS, branchPrint } from "@/lib/vansh/branchPrint";
import { loadPhotos } from "@/lib/vansh/exporters";
import { DownloadPreview, useStampMaker } from "./DownloadPreview";
import { useVansh } from "./VanshContext";
import { pwnedCount, PWNED_MSG } from "@/lib/vansh/pwned";
import { Avatar, DateField, NumInput, PasswordField, ProofBox, Sx, SXMSG, personOptions, useSx } from "./ui";

const siteUrl = () => `${location.origin}${location.pathname}`;

interface SecInfo { icon: string; title: string; filled: number; total: number; sum: string }
/** One collapsible part of the form: title, how much of it is filled, a one-line summary while closed. The body stays mounted (hidden), so nothing typed is lost. */
function Sec({ s, open, onToggle, children }: { s: SecInfo; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  const pct = s.total ? Math.round((s.filled / s.total) * 100) : 0;
  return (
    <section className={"fsec" + (open ? " open" : "") + (s.total && s.filled >= s.total ? " done" : "")}>
      <button type="button" className="fsec-h" aria-expanded={open} onClick={onToggle}>
        <span className="fsec-t"><span aria-hidden>{s.icon}</span> {s.title}</span>
        {!open && s.sum && <span className="fsec-s">{s.sum}</span>}
        {s.total > 0 && (
          <span className="fsec-p" aria-label={`${np(s.filled)} / ${np(s.total)} भरियो`}>
            <i style={{ width: pct + "%" }} />
            <b>{s.filled >= s.total ? "✓" : `${np(s.filled)}/${np(s.total)}`}</b>
          </span>
        )}
        <span className="fsec-c" aria-hidden>{open ? "▾" : "▸"}</span>
      </button>
      <div className="fsec-b" hidden={!open}>{children}</div>
    </section>
  );
}

function Note({ label = "एडमिनलाई सन्देश", value, onChange }: { label?: string; value: string; onChange: (v: string) => void }) {
  const { perms } = useVansh();
  if (perms.isAdm) return null;
  return (
    <label>
      {label}
      <textarea rows={2} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

// ---------------- delete ----------------
/** एडमिन: लुकाउने / फेरि देखाउने. */
export function HideDialog({ p }: { p: VPerson }) {
  const { db, closeDialog, reload, toast } = useVansh();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const hide = !p.hidden;
  const go = async () => {
    setBusy(true);
    const { error } = await db.rpc("admin_set_hidden", { p_id: p.id, p_hidden: hide });
    setBusy(false);
    if (error) return setErr(error.message);
    closeDialog();
    await reload();
    toast(hide ? "🙈 लुकाइयो — अब एडमिनबाहेक कसैले देख्दैन" : "👁 फेरि देखिने भयो");
  };
  return (
    <>
      <h3>&quot;{p.name}&quot; {hide ? "लुकाउने" : "फेरि देखाउने"}</h3>
      {hide ? (
        <ul className="mut">
          <li>एडमिन (एडमिन भूमिकामा) बाहेक कसैले यो व्यक्ति वंशवृक्ष, सूची, खोज वा नाता-गणनामा देख्दैन।</li>
          <li>अरूका बुबा/आमा/जीवनसाथीका लिङ्कबाट पनि हटाइन्छ; यिनका सन्तान अर्का अभिभावकमा (नभए छुट्टै जरा) देखिन्छन्।</li>
          <li>छाप्दा, PDF/पोस्टर/Excel/CSV मा र इमेल रिमाइन्डरमा यो व्यक्ति कतै आउँदैन — एडमिनले छाप्दा समेत।</li>
          <li>पूर्ण JSON ब्याकअपमा भने डाटा सुरक्षित रहन्छ।</li>
        </ul>
      ) : (
        <p className="mut">यो व्यक्ति फेरि सबैले आफ्नो पहुँच अनुसार देख्न थाल्छन्।</p>
      )}
      <div className="msg">{err}</div>
      <div className="row">
        <button className={hide ? "bad" : ""} disabled={busy} onClick={go}>{hide ? "हो, लुकाउने" : "हो, देखाउने"}</button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

export function DeleteDialog({ p }: { p: VPerson }) {
  const { perms, send, closeDialog } = useVansh();
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  return (
    <>
      <h3>
        &quot;{p.name}&quot; {perms.isAdm ? "हटाउने" : "हटाउन अनुरोध"}
      </h3>
      {perms.isAdm ? (
        <p className="mut">यो व्यक्ति स्थायी रूपमा हटाइनेछ। पक्का हुनुहुन्छ?</p>
      ) : (
        <label>
          कारण
          <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
      )}
      <div className="msg" id="fm">{err}</div>
      <div className="row">
        <button
          className="bad"
          onClick={async () => {
            const e = await send("delete", p.id, {}, note);
            if (e) setErr(e);
            else closeDialog();
          }}
        >
          {perms.isAdm ? "हो, हटाउने" : "अनुरोध पठाउने"}
        </button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

// ---------------- add / edit person ----------------
interface PersonFormProps {
  action: "add" | "update";
  p?: VPerson | null;
  parent?: VPerson | null;
  pre?: Partial<VPerson> | null;
  /** scroll to a part of the form when it opens */
  focus?: "places";
}

export function PersonForm({ action, p = null, parent = null, pre = null, focus }: PersonFormProps) {
  const { db, g, perms, me, send, closeDialog, openDialog, toast, reload } = useVansh();
  const [v] = useState<Partial<VPerson>>(() => {
    const v: Partial<VPerson> = p ? { ...p } : { is_living: true };
    if (pre) Object.assign(v, pre);
    if (parent) {
      const sp = parent.spouse_id;
      if (parent.gender === "F") {
        v.mother_id = parent.id;
        v.father_id = sp || "";
      } else {
        v.father_id = parent.id;
        v.mother_id = sp || "";
      }
    }
    return v;
  });
  const { byId } = g;

  const [genderSel, setGender] = useState(v.gender || "");
  // बैवाहिक स्थिति: user's own choice (null until chosen); otherwise autoMarital() below
  const [mSel, setMSel] = useState<string | null>(null);
  const [name, setName] = useState(v.name || "");
  const [maiden, setMaiden] = useState(v.maiden_name || "");
  const [marriedName, setMarriedName] = useState(v.married_name || "");
  const [living, setLiving] = useState(v.is_living !== false);
  const [birth, setBirth] = useState(v.birth_bs || "");
  const [death, setDeath] = useState(v.death_bs || "");
  const [birthExact, setBirthExact] = useState(!!v.birth_exact);
  const [deathExact, setDeathExact] = useState(!!v.death_exact);
  const [marriageExact, setMarriageExact] = useState(!!v.marriage_exact);
  const [divorceBs, setDivorceBs] = useState(v.divorce_bs || "");
  const [divorceExact, setDivorceExact] = useState(!!v.divorce_exact);
  const [deathTithi, setDeathTithi] = useState(v.death_tithi || "");
  const [deathReason, setDeathReason] = useState(v.death_reason || "");
  const [birthTime, setBirthTime] = useState(v.birth_time || "");
  const [deathPlace, setDeathPlace] = useState(v.death_place || "");
  const [education, setEducation] = useState(v.education || "");
  const [occupation, setOccupation] = useState(v.occupation || "");
  const [organization, setOrganization] = useState(v.organization || "");
  const [docs, setDocs] = useState<PersonDoc[]>(v.documents || []);
  const [hl, setHl] = useState<Highlight[]>(v.highlights || []);
  const [newDocs, setNewDocs] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const addFiles = (fl: File[]) => {
    if (!fl.length) return;
    const msg = checkNewDocs(docs.length + newDocs.length, fl);
    if (msg) return setErr(msg);
    setErr("");
    setNewDocs((l) => [...l, ...fl]);
  };
  const [marriageBs, setMarriageBs] = useState(v.marriage_bs || "");
  const [phone, setPhone] = useState(v.phone || "");
  const [fb, setFb] = useState(v.facebook || "");
  useEffect(() => {
    if (focus === "places") setTimeout(() => document.getElementById("pls")?.scrollIntoView({ block: "start" }), 120);
  }, [focus]);
  const own = action === "update" && !!p && p.id === me?.position_person_id;
  const [pv, setPv] = useState<PvChanges>({});
  const pvBase = p?.privacy as Record<string, string> | undefined;
  const pick = (keys: import("@/lib/vansh/privacy").FieldKey[], label: string) => own && <AudPick keys={keys} label={label} base={pvBase} pv={pv} setPv={setPv} />;
  const pl = usePlaces(p, v.address || "", v.birth_place || "");
  const address = pl.address;
  const birthPlace = pl.birthPlace;
  const [notes, setNotes] = useState(v.notes || "");
  const [nt, setNt] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const cropRef = useRef<PhotoCropHandle>(null);
  const [pickMenu, setPickMenu] = useState(false);
  const [prevUrl, setPrevUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!photo) return setPrevUrl(null);
    const u = URL.createObjectURL(photo);
    setPrevUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [photo]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const lm = useRef((v.married_name || "").trim());

  const lab = (id?: string | null) => (id ? byId[id]?.name || "" : "");
  const father = useSx({ value: v.father_id, label: lab(v.father_id) });
  const mother = useSx({ value: v.mother_id, label: lab(v.mother_id) });
  const spouse = useSx({ value: v.spouse_id, label: lab(v.spouse_id) });
  const opts = personOptions(g, perms);
  const marital =
    mSel ??
    autoMarital({
      stored: v.marital_status,
      hasSpouse: !!(spouse.value || v.more_spouse_ids?.length || v.married_name || v.maiden_name),
      birth,
      death,
      living,
    });
  const married = marital === "married" || marital === "divorced";
  // Save stays off until something is changed (a cropped / uploaded photo or a new PDF counts). The starting values are taken a
  // moment after opening, once the form has finished filling in its own defaults (surnames, spouse gender...).
  const curKey = JSON.stringify([
    genderSel, mSel, name, maiden, marriedName, living, birth, death, birthExact, deathExact, marriageExact, divorceBs, divorceExact,
    deathTithi, deathReason, birthTime, birthPlace, deathPlace, education, occupation, organization, hlKey(hl), docs.map((d) => d.path),
    newDocs.map((f) => f.name + f.size), marriageBs, phone, fb, pl.key, notes, nt, father.text, father.value, mother.text, mother.value,
    spouse.text, spouse.value, photo ? photo.size + photo.name : "",
  ]);
  const curRef = useRef(curKey);
  curRef.current = curKey;
  const [baseKey, setBaseKey] = useState<string | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setBaseKey(curRef.current), 400);
    return () => clearTimeout(t);
  }, []);
  const dirty = baseKey !== null && curKey !== baseKey;
  // ---- the form in parts: how much of each is filled, a one-line summary, which are open
  const effPlace = (x: Val) => !!(x.key || x.detail.trim());
  const placeBirth = pl.st.sameBirth ? pl.st.perm : pl.st.birth;
  const placeCur = pl.st.sameCur ? pl.st.perm : pl.st.cur;
  const cnt = (...x: unknown[]) => x.filter(Boolean).length;
  const S: Record<string, SecInfo> = {
    person: { icon: "👤", title: "व्यक्तिगत", filled: cnt(name.trim(), genderSel), total: 2, sum: [name.trim(), genderSel === "M" ? "पुरुष" : genderSel === "F" ? "महिला" : ""].filter(Boolean).join(" · ") },
    birth: { icon: "🎂", title: "जन्म", filled: cnt(birth, effPlace(placeBirth)), total: 2, sum: [birth && np(birth), compose(placeBirth)].filter(Boolean).join(" · ") },
    marriage: { icon: "💍", title: "विवाह", filled: cnt(married || mSel !== null || (v.marital_status && v.marital_status !== "unknown")) + (married ? cnt(marriageBs) : 0), total: married ? 2 : 1, sum: [married ? "विवाहित" : "", marriageBs && np(marriageBs)].filter(Boolean).join(" · ") },
    death: { icon: "🕯", title: "मृत्यु", filled: cnt(death, deathPlace.trim()), total: 2, sum: [death && np(death), deathPlace.trim()].filter(Boolean).join(" · ") },
    edu: { icon: "🎓", title: "शिक्षा र पेशा", filled: cnt(education.trim(), occupation.trim()), total: 2, sum: [education.trim(), occupation.trim()].filter(Boolean).join(" · ") },
    hl: { icon: "✨", title: "जीवन-विवरण", filled: cnt(hl.length), total: 1, sum: hl.length ? `${np(hl.length)} विवरण` : "" },
    family: { icon: "👪", title: "परिवार", filled: cnt(father.value || father.newName, mother.value || mother.newName), total: 2, sum: [father.value ? byId[father.value]?.name : father.newName, mother.value ? byId[mother.value]?.name : mother.newName].filter(Boolean).join(" · ") },
    contact: { icon: "☎️", title: "सम्पर्क", filled: cnt(phone.trim(), fb.trim()), total: 2, sum: [phone.trim() && np(phone.trim()), fb.trim() && "Facebook"].filter(Boolean).join(" · ") },
    addr: { icon: "📍", title: "ठेगाना र बसाइँसराइ", filled: cnt(effPlace(pl.st.perm), effPlace(placeCur)), total: 2, sum: [compose(pl.st.perm), pl.st.stays.length ? `${np(pl.st.stays.length)} बसाइँसराइ` : ""].filter(Boolean).join(" · ") },
    notes: { icon: "📝", title: "टिप्पणी", filled: 0, total: 0, sum: notes.trim().slice(0, 40) },
    docs: { icon: "📎", title: "थप कागजात (PDF)", filled: 0, total: 0, sum: docs.length + newDocs.length ? `${np(docs.length + newDocs.length)} फाइल` : "" },
  };
  const [open, setOpen] = useState<Record<string, boolean>>(() => {
    const o: Record<string, boolean> = { person: true };
    if (focus === "places") o.addr = true;
    else { const first = Object.entries(S).find(([k, x]) => k !== "person" && x.total > 0 && x.filled < x.total && (k !== "death" || !living)); if (first) o[first[0]] = true; }
    return o;
  });
  const sp = (k: string) => ({ s: S[k], open: !!open[k], onToggle: () => setOpen((o) => ({ ...o, [k]: !o[k] })) });
  const counted = Object.entries(S).filter(([k, x]) => x.total > 0 && (k !== "death" || !living));
  const allDone = counted.reduce((a, [, x]) => a + x.filled, 0), allTotal = counted.reduce((a, [, x]) => a + x.total, 0);
  const allOpen = Object.keys(S).every((k) => open[k]);
  // the same number the profile and "आजको प्रश्न" show (lib/vansh/completeness), computed on what is typed now
  const prof = completeness({ id: "form", name, is_living: living, birth_bs: birth, birth_place: compose(placeBirth), address: compose(placeCur), death_bs: death, education, occupation } as VPerson);
  const spn = v.spouse_id && byId[v.spouse_id] ? byId[v.spouse_id].name : "";
  // a man marries a woman and a woman a man: while the gender is not chosen it follows the chosen spouse's
  const spG = spouse.value ? byId[spouse.value]?.gender : "";
  const gender = genderSel || (married && (spG === "M" || spG === "F") ? oppositeGender(spG) : "");
  const sameGender = married && !!spouse.value && (gender === "M" || gender === "F") && spG === gender;

  /** A wife takes her husband's surname: keeps name / maiden / married names consistent. */
  const marriedNames = (): { name: string; maiden: string; married: string } | null => {
    if (gender !== "F" || !married) return null;
    if (spouse.value && byId[spouse.value]?.gender === "F") return null;
    const hs = surnameOf(spouse.value ? byId[spouse.value]?.name : spouse.newName);
    if (!hs) return null;
    const r = wifeNames(name, maiden.trim(), marriedName.trim(), hs);
    return r ? { name: r.name, maiden: r.maiden_name, married: r.married_name } : null;
  };
  useEffect(() => {
    const r = marriedNames();
    if (!r) return;
    if (r.maiden !== maiden) setMaiden(r.maiden);
    if (r.married !== marriedName) setMarriedName(r.married);
    lm.current = r.married;
    if (r.name !== name) setName(r.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gender, married, spouse.value, spouse.newName]);

  const onMarriedName = (nv0: string) => {
    const nv = nv0.trim();
    let n = name.trim();
    if (lm.current && n.endsWith(" " + lm.current)) n = n.slice(0, -(lm.current.length + 1));
    setName(nv ? (n ? n + " " + nv : nv) : n);
    lm.current = nv;
    setMarriedName(nv0);
  };

  const pickContact = async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const nav = navigator as any;
    if (!nav.contacts?.select) return toast("सम्पर्क छान्न Android Chrome (HTTPS) चाहिन्छ");
    try {
      const [c] = await nav.contacts.select(["name", "tel"], { multiple: false });
      if (c?.tel?.[0]) setPhone(String(c.tel[0]).replace(/[^\d+]/g, ""));
      if (c?.name?.[0] && !name) setName(c.name[0]);
    } catch {}
  };

  const title =
    action === "add"
      ? perms.isAdm ? "नयाँ व्यक्ति थप्ने" : "नयाँ व्यक्ति थप्ने अनुरोध"
      : `${p?.name} को प्रोफाइल ${perms.isAdm ? "सच्याउने" : "सच्याउने अनुरोध"}`;

  const submit = async () => {
    if (busy) return;
    if (father.pending || mother.pending || spouse.pending) return setErr(SXMSG);
    if (pl.error) { setOpen((o) => ({ ...o, addr: true })); return setErr(pl.error); }
    setBusy(true);
    setErr("");
    try {
      // use the surname-adjusted names exactly as the original did at submit time
      const mn = marriedNames();
      // a child added with a first name only takes the father's surname
      const fatherNm = father.value ? byId[father.value]?.name : father.newName;
      const finalName = mn?.name ?? (action === "add" ? withFatherSurname(name, fatherNm) : name);
      const finalMaiden = mn?.maiden ?? maiden;
      const finalMarried = mn?.married ?? marriedName;

      let photoUrl: string | undefined;
      let offlinePhoto: { blob: Blob; name: string } | undefined;
      if (photo && navigator.onLine === false) {
        // no connection: the photo waits in the outbox and is uploaded together with the change
        offlinePhoto = { blob: photo, name: `${p?.id || "new"}-${Date.now()}.webp` };
      } else if (photo) {
        setErr("📸 फोटो अपलोड हुँदैछ...");
        const fileName = `${p?.id || "new"}-${Date.now()}.webp`;
        const { error: upErr } = await db.storage.from("profile-photos").upload(fileName, photo, { contentType: photo.type || undefined });
        if (upErr) return setErr(`❌ फोटो अपलोड असफल: ${/row-level|policy/i.test(upErr.message) ? "तपाईंलाई फोटो राख्ने अनुमति छैन। एडमिनलाई भन्नुहोस्" : /size|large|payload/i.test(upErr.message) ? "फोटो धेरै ठूलो छ" : /network|fetch/i.test(upErr.message) ? "इन्टरनेट जडान जाँच्नुहोस्" : upErr.message}`);
        photoUrl = db.storage.from("profile-photos").getPublicUrl(fileName).data.publicUrl;
        setErr("");
      }

      const mk = (documents: PersonDoc[]) =>
        buildPersonPayload(
          {
            action,
            person: p,
            married,
            facebook: action === "update" ? fb : undefined,
            photoUrl,
            documents,
            highlights: hl,
            places: pl.payload(),
            values: {
              name: finalName, gender, father_id: father.value, mother_id: mother.value, spouse_id: spouse.value,
              father_name: father.newName, mother_name: mother.newName, spouse_name: spouse.newName,
              is_living: living, birth_bs: birth, death_bs: death, phone, address, notes,
              maiden_name: finalMaiden, married_name: finalMarried, birth_place: birthPlace,
              death_place: deathPlace, education, occupation, organization, marital_status: marital,
              marriage_bs: married ? marriageBs : "",
              birth_exact: birthExact, death_exact: deathExact, marriage_exact: married && marriageExact, birth_time: birthTime,
              divorce_bs: marital === "divorced" ? divorceBs : "", divorce_exact: marital === "divorced" && divorceExact, death_tithi: living ? "" : deathTithi, death_reason: living ? "" : deathReason,
            },
          },
          fbOk
        );
      // validate before any PDF is uploaded, so a typo does not leave orphan files in the bucket
      const probe = mk([...docs, ...newDocs.map((f) => ({ path: "pending", name: f.name, size: f.size }))]);
      const savePv = async (): Promise<string | null> => {
        if (!own || !Object.keys(pv).length) return null;
        const { error } = await db.rpc("set_my_privacy", { p_privacy: { ...(pvBase || {}), ...pv } });
        return error ? error.message : null;
      };
      if (probe.error === "कुनै परिवर्तन गरिएको छैन।" && own && Object.keys(pv).length) {
        const pe = await savePv();
        if (pe) return setErr(pe);
        closeDialog();
        toast("✅ गोपनीयता सुरक्षित भयो");
        await reload();
        return;
      }
      if (probe.error || !probe.payload) return setErr(probe.error || "");
      let allDocs = docs;
      if (newDocs.length) {
        if (navigator.onLine === false) return setErr("PDF अपलोड गर्न इन्टरनेट चाहिन्छ।");
        setErr("📎 PDF अपलोड हुँदैछ...");
        const up = await uploadDocs(db, p?.id ?? null, newDocs);
        if (up.error || !up.docs) return setErr("❌ " + (up.error || "PDF अपलोड असफल"));
        allDocs = [...docs, ...up.docs];
        setErr("");
      }
      const res = newDocs.length ? mk(allDocs) : probe;
      if (res.error || !res.payload) return setErr(res.error || "");
      const payload = res.payload;
      const pe0 = await savePv();
      if (pe0) return setErr(pe0);
      if (res.facebookChanged && p) {
        if (perms.isAdm) {
          const { error } = await db.rpc("set_facebook", { pid: p.id, url: res.facebook });
          if (error) return setErr(/fetch|network/i.test(error.message) ? "Facebook लिंक फेर्न इन्टरनेट चाहिन्छ; अरू परिवर्तन मात्र अहिले सुरक्षित गर्न सकिन्छ।" : error.message);
          if (!Object.keys(payload).length) {
            closeDialog();
            toast("✅ सुरक्षित भयो");
            await reload();
            return;
          }
        } else payload.facebook = res.facebook;
      }
      const e = await send(action, p?.id ?? null, payload, nt, offlinePhoto ? { photo: offlinePhoto } : undefined);
      if (e) setErr(e);
      else closeDialog();
    } finally {
      setBusy(false);
    }
  };

  const radio = (nmx: string, val: string, label: string, cur: string, set: (v: string) => void) => (
    <label>
      <input type="radio" name={nmx} value={val} checked={cur === val} onChange={() => set(val)} />
      {label}
    </label>
  );

  return (
    <div className="edw">
      <aside className="eds">
        <div className="eds-pw">
          <div className={`pp-av g${gender || "O"}`} id="eds-a">
            <Avatar g={gender} photo={prevUrl || v.photo_url} live={living} />
          </div>
          <button type="button" className="ghost pp-cam" aria-label="फोटो अपलोड" title="फोटो अपलोड" onClick={() => setPickMenu((x) => !x)}>📷</button>
          {pickMenu && (
            <div className="eds-pm" role="menu">
              <button type="button" role="menuitem" className="ghost" onClick={() => { setPickMenu(false); cropRef.current?.openCamera(); }}>📷 क्यामेरा बाट</button>
              <button type="button" role="menuitem" className="ghost" onClick={() => { setPickMenu(false); cropRef.current?.openGallery(); }}>🌄 ग्यालरी बाट</button>
            </div>
          )}
        </div>
        <b id="eds-n">{name || "नयाँ व्यक्ति"}</b>
        {p && (
          <div className="eds-i">
            {(() => {
              const rl = relMap(g, me).R[p.id];
              const age = ageN(birth, living ? "" : death);
              return (
                <>
                  {rl && <span>💠 {rl === "तपाईं" ? "तपाईं" : "तपाईंको " + rl}</span>}
                  <span>🧬 पुस्ता# {gnum(genNo(g, p.id))}{age != null ? " · उमेर " + np(age) + " वर्ष" : ""}</span>
                  {address && <span>📍 {address}</span>}
                </>
              );
            })()}
          </div>
        )}
      </aside>
      <div className="edm">
        <div className="edb">
          <h2>{title}</h2>
          <div className="fprog">
            <span>प्रोफाइल पूर्णता <b>{np(prof ? prof.pct : allTotal ? Math.round((allDone / allTotal) * 100) : 0)}%</b> <em>— जति थाहा छ त्यति भर्नुहोस्</em></span>
            <i><u style={{ width: (prof ? prof.pct : allTotal ? Math.round((allDone / allTotal) * 100) : 0) + "%" }} /></i>
            <button type="button" className="ghost" onClick={() => setOpen(Object.fromEntries(Object.keys(S).map((k) => [k, !allOpen])))}>{allOpen ? "सबै बन्द" : "सबै खोल्ने"}</button>
          </div>
          <Sec {...sp("person")}>
          <div className="nrow">
            <label className="nm">
              नाम
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <div>
              <span className="fl">लिङ्ग</span>
              <div className="rad seg">
                {radio("gx", "M", "पुरुष", gender, setGender)}
                {radio("gx", "F", "महिला", gender, setGender)}
                {radio("gx", "O", "अन्य", gender, setGender)}
              </div>
            </div>
            <div>
              <span className="fl">अवस्था</span>
              <div className="rad seg">
                {radio("lv", "true", "जीवित", String(living), (x) => setLiving(x === "true"))}
                {radio("lv", "false", "दिवंगत", String(living), (x) => setLiving(x === "true"))}
              </div>
            </div>
          </div>
          {sameGender && <p className="mut" style={{ margin: ".4rem 0 0" }}>⚠ दुवैको लिङ्ग एउटै छ — पति/पत्नीको लिङ्ग जाँच्नुहोस्।</p>}
          <div className="pcw">
            <PhotoCrop ref={cropRef} bare onChange={setPhoto} current={v.photo_url} />
          </div>
          {pick(["photo_url"], "फोटो")}
          </Sec>
          <Sec {...sp("birth")}>
          <div className="edg">
            <div className="dtf wide">
              <span className="fl">जन्म मिति</span>
              <DateField
                value={birth}
                onChange={setBirth}
                after={
                  <>
                    <ProofBox checked={birthExact} onChange={setBirthExact} disabled={!birth} />
                    <label className="btime">
                      <span>समय</span>
                      <input type="time" value={birthTime} onChange={(e) => setBirthTime(e.target.value)} aria-label="जन्म समय (थाहा भए)" />
                    </label>
                  </>
                }
              />
            </div>
          </div>
          {pick(["birth_bs"], "जन्म मिति")}
          </Sec>
          <Sec {...sp("marriage")}>
          <label>
            बैवाहिक स्थिति
            <select value={marital} onChange={(e) => setMSel(e.target.value)}>
              {MARITAL_OPTIONS.map((o) => (
                <option key={o.v} value={o.v}>{o.l}</option>
              ))}
            </select>
          </label>
          <div className="mbk" hidden={!married}>
            <label>
              पति/पत्नी{spn ? ": " + spn : ""}
              <Sx st={spouse} options={opts} allowNew />
            </label>
            <div className="edg">
              <div className="dtf">
                <span className="fl">विवाह मिति</span>
                <DateField value={marriageBs} onChange={setMarriageBs} after={<ProofBox checked={marriageExact} onChange={setMarriageExact} disabled={!marriageBs} />} />
                {v.more_spouse_ids?.length ? (
                  <small className="mut">एकभन्दा बढी जोडी भएकाले यो मिति मुख्य जोडीको मात्र हो; अर्को जोडीसँग स्वतः मिल्दैन।</small>
                ) : spouse.value || spouse.newName ? (
                  <small className="mut">पति/पत्नी दुवैको विवाह मिति एउटै हुन्छ — एकमा राख्दा दुवैमा सच्चिन्छ।</small>
                ) : null}
              </div>
              {marital === "divorced" && (
                <div className="dtf">
                  <span className="fl">सम्बन्ध विच्छेद मिति</span>
                  <DateField value={divorceBs} onChange={setDivorceBs} after={<ProofBox checked={divorceExact} onChange={setDivorceExact} disabled={!divorceBs} />} />
                </div>
              )}
            </div>
            <label hidden={gender !== "F"}>
              विवाहपछिको थर (पतिको थरबाट स्वतः)
              <input value={marriedName} onChange={(e) => onMarriedName(e.target.value)} />
            </label>
          </div>
          {married && pick(["marriage_bs", "divorce_bs"], "विवाह र सम्बन्ध-विच्छेद मिति")}
          </Sec>
          <div hidden={living}>
            <Sec {...sp("death")}>
            <div className="edg">
              <div className="dtf">
                <span className="fl">मृत्यु मिति</span>
                <DateField value={death} onChange={setDeath} after={<ProofBox checked={deathExact} onChange={setDeathExact} disabled={!death} />} />
              </div>
              <label>
                मृत्यु तिथि
                <input value={deathTithi} maxLength={60} onChange={(e) => setDeathTithi(e.target.value)} placeholder="जस्तै: भाद्र शुक्ल पञ्चमी" />
              </label>
            </div>
            <div className="edg">
              <label>
                मृत्यु स्थान
                <input value={deathPlace} onChange={(e) => setDeathPlace(e.target.value)} />
              </label>
              <label>
                मृत्युको कारण
                <input value={deathReason} maxLength={120} onChange={(e) => setDeathReason(e.target.value)} placeholder="जस्तै: बिरामी, दुर्घटना" />
              </label>
            </div>
            </Sec>
          </div>
          <Sec {...sp("edu")}>
          <div className="edg">
            <label>
              शिक्षा
              <input value={education} onChange={(e) => setEducation(e.target.value)} placeholder="जस्तै: स्नातक, SLC" />
            </label>
            <label>
              पेशा
              <input value={occupation} onChange={(e) => setOccupation(e.target.value)} placeholder="जस्तै: शिक्षक, किसान" />
            </label>
          </div>
          <label>
            कार्यरत संस्था
            <input value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="जस्तै: विद्यालय, बैंक, कार्यालयको नाम" />
          </label>
          {pick(["education", "occupation", "organization"], "शिक्षा र पेशा")}
          </Sec>
          <Sec {...sp("hl")}>
          <HighlightsEditor value={hl} onChange={setHl} />
          {pick(["highlights"], "जीवन-विवरण")}
          </Sec>
          <Sec {...sp("family")}>
          <div className="edg">
            <label>
              बुबा
              <Sx st={father} options={opts} allowNew />
            </label>
            <label>
              आमा
              <Sx st={mother} options={opts} allowNew />
            </label>
          </div>
          </Sec>
          <Sec {...sp("contact")}>
          <div className="edg">
            <label>
              हालको फोन नम्बर
              <span style={{ display: "flex", gap: ".4rem" }}>
                <NumInput value={phone} onChange={setPhone} inputMode="tel" />
                <button type="button" className="ghost" aria-label="सम्पर्कबाट छान्ने" onClick={pickContact}>📇</button>
              </span>
            </label>
            {action === "update" && (
              <label>
                Facebook लिंक
                <input value={fb} onChange={(e) => setFb(e.target.value)} placeholder="https://facebook.com/..." />
              </label>
            )}
          </div>
          {pick(["phone"], "फोन नम्बर")}
          {action === "update" && pick(["facebook"], "Facebook")}
          </Sec>
          <Sec {...sp("addr")}>
          <PlacesSection api={pl} direct={perms.isStaff || action === "update" && !!p && p.id === me?.position_person_id} />
          {pick(["address", "places"], "ठेगाना र बसाइँसराइको बाटो")}
          {pick(["birth_place"], "जन्मस्थान")}
          </Sec>
          <Sec {...sp("notes")}>
          <label>
            टिप्पणी
            <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
          </Sec>
          <Sec {...sp("docs")}>
          <p className="mut" style={{ margin: ".3rem 0" }}>नोटभन्दा बढी जानकारी, हस्तलेखन वा कृतिहरू। PDF मात्र, एउटा बढीमा १०MB, बढीमा १० फाइल।</p>
          {(docs.length > 0 || newDocs.length > 0) && (
            <ul className="docs">
              {docs.map((d) => (
                <li key={d.path}>
                  <button type="button" className="ghost" title="खोल्ने" onClick={async () => { const e = await openDoc(db, d.path); if (e) setErr(e); }}>📄 {d.name}</button>
                  <button type="button" className="ghost dx" aria-label={`${d.name} हटाउने`} onClick={() => setDocs((l) => l.filter((x) => x.path !== d.path))}>✕</button>
                </li>
              ))}
              {newDocs.map((f, i) => (
                <li key={f.name + i}>
                  <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>📄 {f.name} <em>(सुरक्षित गर्दा अपलोड हुन्छ)</em></span>
                  <button type="button" className="ghost dx" aria-label={`${f.name} हटाउने`} onClick={() => setNewDocs((l) => l.filter((_, j) => j !== i))}>✕</button>
                </li>
              ))}
            </ul>
          )}
          <label
            className={"dz" + (dragOver ? " over" : "")}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); addFiles(Array.from(e.dataTransfer.files)); }}
          >
            <span className="dz-i" aria-hidden="true">📎</span>
            <b>PDF यहाँ तान्नुहोस्</b>
            <small>वा थिचेर फाइल छान्नुहोस्</small>
            <input
              type="file"
              accept="application/pdf,.pdf"
              multiple
              aria-label="PDF थप्ने"
              onChange={(e) => { const fl = Array.from(e.target.files || []); e.target.value = ""; addFiles(fl); }}
            />
          </label>
          </Sec>
          <Note label="एडमिनलाई सन्देश (स्रोत/प्रमाण)" value={nt} onChange={setNt} />
          <div className="msg" id="fm">{err}</div>
        </div>
        <div className="edf">
          <button data-save onClick={submit} disabled={busy || !dirty} title={dirty ? undefined : "कुनै परिवर्तन गरिएको छैन"}>{GOT(perms.isAdm)}</button>
          <button className="ghost" onClick={closeDialog}>रद्द</button>
        </div>
      </div>
    </div>
  );
}

// ---------------- several children at once ----------------
interface KidRow extends KidDraft {
  key: number;
}
let kidKey = 0;
const newKid = (): KidRow => ({ key: ++kidKey, name: "", gender: "M", is_living: true, birth_bs: "", birth_place: "", married: false, spouse: "" });

export function KidsDialog({ parent }: { parent: VPerson }) {
  const { g, perms, me, submit, closeDialog } = useVansh();
  const sp = g.spousesOf(parent);
  const [other, setOther] = useState(sp.length === 1 ? sp[0] : "");
  const [kids, setKids] = useState<KidRow[]>([newKid()]);
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const upd = (key: number, patch: Partial<KidRow>) => setKids((ks) => ks.map((k) => (k.key === key ? { ...k, ...patch } : k)));
  const otherList = sp.length ? sp.map((i) => g.byId[i]) : g.people.filter((p) => perms.can(p.id));
  return (
    <>
      <h3>&quot;{parent.name}&quot; का सन्तान थप्ने</h3>
      <label>
        अर्को अभिभावक ({parent.gender === "F" ? "बुबा" : "आमा"}) — सूचीमा नभए पहिले उनको विवरण थप्नुहोस्
        <select value={other} onChange={(e) => setOther(e.target.value)}>
          <option value="">— छैन —</option>
          {otherList.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </label>
      <div id="krows">
        {kids.map((k) => (
          <div className="kcard" key={k.key}>
            <div className="edg">
              <label>
                नाम *
                <input value={k.name} onChange={(e) => upd(k.key, { name: e.target.value })} />
              </label>
              <label>
                लिङ्ग
                <select value={k.gender} onChange={(e) => upd(k.key, { gender: e.target.value })}>
                  <option value="M">छोरा</option>
                  <option value="F">छोरी</option>
                  <option value="">—</option>
                </select>
              </label>
            </div>
            <div className="edg">
              <div>
                <label>जन्म मिति (BS)</label>
                <DateField value={k.birth_bs} onChange={(x) => upd(k.key, { birth_bs: x })} />
              </div>
              <label>
                जन्म स्थान
                <input value={k.birth_place} onChange={(e) => upd(k.key, { birth_place: e.target.value })} />
              </label>
            </div>
            <div className="edg">
              <label>
                अवस्था
                <select value={String(k.is_living)} onChange={(e) => upd(k.key, { is_living: e.target.value === "true" })}>
                  <option value="true">जीवित</option>
                  <option value="false">दिवंगत</option>
                </select>
              </label>
              <label className="rcb" style={{ marginTop: "1.8rem" }}>
                <input type="checkbox" checked={k.married} onChange={(e) => upd(k.key, { married: e.target.checked })} /> विवाहित
              </label>
            </div>
            <div className="k-sp" hidden={!k.married}>
              <label>
                <span>{k.gender === "M" ? "पत्नीको नाम" : k.gender === "F" ? "पतिको नाम" : "पति/पत्नीको नाम"}</span>
                <input value={k.spouse} onChange={(e) => upd(k.key, { spouse: e.target.value })} />
              </label>
            </div>
            <button type="button" className="bad k-x" onClick={() => kids.length > 1 && setKids(kids.filter((x) => x.key !== k.key))}>
              × हटाउने
            </button>
          </div>
        ))}
      </div>
      <div className="row">
        <button type="button" className="ghost" onClick={() => setKids([...kids, newKid()])}>+ अर्को सन्तान</button>
      </div>
      <Note value={note} onChange={setNote} />
      <div className="msg" id="fm">{err}</div>
      <div className="row">
        <button
          data-save
          onClick={async () => {
            if (!me) return;
            if (!perms.canEdit(parent.id)) return setErr("यो व्यक्ति तपाईंको सम्पादन क्षेत्रमा हुनुहुन्न।");
            const r = buildKidRequests(me, parent, other, kids, note, sp.length, parent.gender === "F" ? g.byId[other]?.name : parent.name);
            if (r.error || !r.requests) return setErr(r.error || "");
            const e = await submit(r.requests, `✅ ${r.requests.length} सन्तानको अनुरोध पठाइयो`);
            if (e) setErr(e);
            else closeDialog();
          }}
        >
          {GOT(perms.isAdm)}
        </button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

// ---------------- another spouse ----------------
export function SpouseDialog({ p }: { p: VPerson }) {
  const { g, perms, me, send, submit, closeDialog } = useVansh();
  const { byId } = g;
  const sx = useSx({});
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const opts = personOptions(g, perms);

  const go = async () => {
    if (!me) return;
    if (sx.pending) return setErr(SXMSG);
    const pl: Record<string, unknown> = {};
    const extra: NewRequest[] = [];
    const sw = sx.value ? byId[sx.value] : null;
    if (sx.value) {
      if (sx.value === p.id) return setErr("आफैंलाई छान्न मिल्दैन।");
      pl.add_spouse_id = sx.value;
    } else if (sx.newName.trim()) pl.add_spouse_name = sx.newName.trim();
    else return setErr("सूचीबाट छान्नुहोस् वा नाम लेख्नुहोस्।");

    const diff = (r: { name: string; maiden_name: string; married_name: string } | null, o: VPerson) =>
      Object.fromEntries(
        (["name", "maiden_name", "married_name"] as const)
          .filter((k) => r && String(r[k] || "") !== String(o[k] || ""))
          .map((k) => [k, r![k]])
      );
    if (p.gender === "F") {
      Object.assign(pl, diff(wifeNames(p.name, p.maiden_name, p.married_name, surnameOf(sw ? sw.name : sx.newName)), p));
    } else if (p.gender === "M") {
      if (!sw) {
        const r = wifeNames(sx.newName.trim(), "", "", surnameOf(p.name));
        if (r) pl.add_spouse_name = r.name;
      } else if (sw.gender === "F" && perms.canEdit(sw.id)) {
        const ch = diff(wifeNames(sw.name, sw.maiden_name, sw.married_name, surnameOf(p.name)), sw);
        if (Object.keys(ch).length) extra.push(makeRequest(me, "update", sw.id, ch, note));
      }
    }
    let e: string | null;
    if (!extra.length) e = await send("update", p.id, pl, note);
    else {
      if (!perms.isStaff && (perms.act !== "premium" || !perms.canEdit(p.id) || (pl.add_spouse_id && !perms.canEdit(String(pl.add_spouse_id)))))
        return setErr("यो व्यक्ति तपाईंको सम्पादन क्षेत्रमा हुनुहुन्न।");
      e = await submit([makeRequest(me, "update", p.id, pl, note), ...extra], "✅ अनुरोध पठाइयो — एडमिनको स्वीकृतिपछि देखिनेछ");
    }
    if (e) setErr(e);
    else closeDialog();
  };

  return (
    <>
      <h3>&quot;{p.name}&quot; को अर्को पति/पत्नी</h3>
      <label>
        सूचीबाट छान्नुहोस् वा नयाँ नाम लेख्नुहोस्
        <Sx st={sx} options={opts} allowNew />
      </label>
      <p className="mut">सन्तान थप्दा &quot;अर्को अभिभावक&quot; मा सम्बन्धित पत्नी/पति छान्नुहोस्, सन्तान आ-आफ्नी आमाको मुनि देखिन्छन्।</p>
      <Note value={note} onChange={setNote} />
      <div className="msg" id="fm">{err}</div>
      <div className="row">
        <button data-save onClick={go}>{GOT(perms.isAdm)}</button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

// ---------------- father / mother ----------------
export function ParentDialog({ p, k }: { p: VPerson; k: "father" | "mother" }) {
  const { g, perms, send, closeDialog } = useVansh();
  const L = k === "father" ? "बुबा" : "आमा";
  const sx = useSx({});
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  return (
    <>
      <h3>
        &quot;{p.name}&quot; का {L} थप्ने
      </h3>
      <label>
        {L}
        <Sx st={sx} options={personOptions(g, perms)} allowNew />
      </label>
      <p className="mut">सूचीबाट छान्नुहोस् वा नयाँ नाम लेख्नुहोस्। बाँकी विवरण पछि Edit बाट भर्न सकिन्छ।</p>
      <Note value={note} onChange={setNote} />
      <div className="msg" id="fm">{err}</div>
      <div className="row">
        <button
          data-save
          onClick={async () => {
            if (sx.pending) return setErr(SXMSG);
            const pl: Record<string, unknown> = {};
            if (sx.value) pl[k + "_id"] = sx.value;
            else if (sx.newName.trim()) pl[k + "_name"] = sx.newName.trim();
            else return setErr("सूचीबाट छान्नुहोस् वा नाम लेख्नुहोस्।");
            const e = await send("update", p.id, pl, note);
            if (e) setErr(e);
            else closeDialog();
          }}
        >
          {GOT(perms.isAdm)}
        </button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

// ---------------- "who to add" menu ----------------
export function AddMenu({ p }: { p: VPerson }) {
  const { openDialog, closeDialog, toast } = useVansh();
  const hp = !!p.father_id;
  const hm = !!p.mother_id;
  const go = (r: string) => {
    if (r === "kids") openDialog(<KidsDialog parent={p} />);
    else if (r === "spouse") openDialog(<SpouseDialog p={p} />);
    else if (r === "sib") {
      if (!hp && !hm) return toast("पहिले यो व्यक्तिको बुबा वा आमा थप्नुहोस्");
      openDialog(<PersonForm action="add" pre={{ father_id: p.father_id || "", mother_id: p.mother_id || "" }} />, true);
    } else openDialog(<ParentDialog p={p} k={r as "father" | "mother"} />);
  };
  return (
    <>
      <h3>&quot;{p.name}&quot; सँग को थप्ने?</h3>
      <p className="mut">कुन नाता थप्ने छान्नुहोस्।</p>
      <div className="relg">
        <button disabled={hp} onClick={() => go("father")}> बुबा{hp ? " (पहिले नै हुनुहुन्छ)" : ""}</button>
        <button disabled={hm} onClick={() => go("mother")}> आमा{hm ? " (पहिले नै हुनुहुन्छ)" : ""}</button>
        <button onClick={() => go("spouse")}> पति/पत्नी</button>
        <button onClick={() => go("kids")}> छोरा/छोरी</button>
        <button onClick={() => go("sib")}> दाजुभाइ/दिदीबहिनी</button>
      </div>
      <div className="row">
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

// ---------------- invitation link ----------------
export function InviteDialog({ p }: { p: VPerson }) {
  const { db } = useVansh();
  const [roles, setRoles] = useState<string[]>(["general"]);
  const [err, setErr] = useState("");
  const [link, setLink] = useState("");
  const list = ORDER.slice().reverse().filter((r) => r !== "admin");
  return (
    <>
      <h3>&quot;{p.name}&quot; का लागि निम्तो लिंक</h3>
      <p className="mut">
        यो लिंक यिनै व्यक्तिको प्रोफाइलका लागि मात्र हो, एकपटक मात्र चल्छ र १४ दिनमा सकिन्छ। लिंक हात पर्ने जोसुकैले लगइन गरे यो प्रोफाइल पाउँछ, त्यसैले सही व्यक्तिलाई मात्र पठाउनुहोस्।
      </p>
      <div className="roles">
        {list.map((r) => (
          <label className="rcb" key={r}>
            <input
              type="checkbox"
              checked={roles.includes(r)}
              onChange={(e) => setRoles(e.target.checked ? [...roles, r] : roles.filter((x) => x !== r))}
            />{" "}
            {ROLE_L[r]}
          </label>
        ))}
      </div>
      <div className="msg" id="fm">{err}</div>
      {link && (
        <div id="ivo">
          <label>
            लिंक
            <input readOnly value={link} onClick={(e) => (e.target as HTMLInputElement).select()} />
          </label>
          <p className="mut">सन्देशसहित कपी भयो। पुरानो लिंक भएको भए रद्द भयो।</p>
        </div>
      )}
      <div className="row">
        <button
          onClick={async () => {
            if (!roles.length) return setErr("कम्तिमा एक भूमिका छान्नुहोस्।");
            const { data, error } = await db.rpc("create_invite", { p_person: p.id, p_roles: roles });
            if (error) return setErr(error.message);
            const l = `${siteUrl()}?invite=${data}`;
            navigator.clipboard?.writeText(`नमस्ते ${p.name}! हाम्रो वंशावलीमा तपाईंको प्रोफाइलमा जोडिन यो लिंक खोल्नुहोस्: ${l}`).catch(() => {});
            setErr("");
            setLink(l);
          }}
        >
          लिंक बनाउने
        </button>
      </div>
    </>
  );
}

// ---------------- kinship reference ("म फलानाको … हुँ") ----------------
const ANCHOR_LABEL: [string, string][] = [
  ["son", "छोरा"], ["daughter", "छोरी"], ["father", "बुबा"], ["mother", "आमा"],
  ["husband", "पति"], ["wife", "पत्नी"], ["brother", "दाजु / भाइ"], ["sister", "दिदी / बहिनी"],
];

/** "म [व्यक्ति] को [नाता] हुँ": who the kinship terms are counted from. A member's choice is sent to the admin; an admin's (own or for another member via `userId`) applies at once. */
export function AnchorDialog({ userId, current, onDone }: { userId?: string; current?: { target_id: string; relation_type: string } | null; onDone?: () => void }) {
  const { db, g, perms, me, closeDialog, toast, boot } = useVansh();
  // admin opening it from the tree can pick which member the sentence is about ("" = me)
  const [subj, setSubj] = useState("");
  const [members, setMembers] = useState<{ id: string; full_name: string | null; email: string | null; custom_anchor?: { target_id: string; relation_type: string } | null }[]>([]);
  useEffect(() => {
    if (userId || !perms.isAdm) return;
    db.from("profiles").select("id,full_name,email,custom_anchor").order("full_name").then(({ data }) => setMembers((data as typeof members) || []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, userId, perms.isAdm]);
  const uid = userId || subj;
  const direct = !!uid || perms.isAdm;
  const cur = userId ? current : subj ? members.find((m) => m.id === subj)?.custom_anchor : me?.custom_anchor;
  const [rel, setRel] = useState(cur?.relation_type || "");
  const sx = useSx({ value: cur?.target_id, label: cur?.target_id ? g.byId[cur.target_id]?.name || "" : "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [mine, setMine] = useState<{ status: string; target_name: string; relation_type: string } | null>(null);
  useEffect(() => {
    if (direct) return;
    db.rpc("my_anchor_request").then(({ data }) => setMine((data as typeof mine) || null));
  }, [db, direct]);
  const opts = personOptions(g, perms, (p) => {
    const f = p.father_id ? g.byId[p.father_id] : null;
    return (f ? " (बुबा: " + f.name + ")" : "") + (p.birth_bs ? " · " + String(p.birth_bs).slice(0, 4) : "");
  });
  const target = sx.value ? g.byId[sx.value] : undefined;
  const relT = ANCHOR_LABEL.find(([v]) => v === rel)?.[1];
  const subjM = members.find((m) => m.id === subj);
  const who = userId ? "यो सदस्य" : subj ? subjM?.full_name || subjM?.email || "सदस्य" : "म";
  const verb = uid ? "हुनुहुन्छ" : "हुँ";
  const pickSubj = (id: string) => {
    setSubj(id);
    const a = id ? members.find((m) => m.id === id)?.custom_anchor : me?.custom_anchor;
    setRel(a?.relation_type || "");
    if (a?.target_id) sx.pickValue(a.target_id, g.byId[a.target_id]?.name || "");
    else sx.setText("");
    setErr("");
  };

  // what the choice means for the family: the "me" the kinship terms will be counted from
  const result = useMemo(() => {
    if (!target || !rel) return null;
    const v = withAnchor(g.people, { position_person_id: null, position_parent_id: null, custom_anchor: { target_id: target.id, relation_type: rel } });
    const list = v.people;
    const by: Record<string, VPerson> = {};
    list.forEach((x) => (by[x.id] = x));
    const m = by[VIRTUAL_ME];
    if (!m) return null;
    const nm = (id?: string | null) => (id && by[id] ? perms.nm(by[id]) : "");
    const sibs = list.filter((x) => x.id !== m.id && ((m.father_id && x.father_id === m.father_id) || (m.mother_id && x.mother_id === m.mother_id))).map((x) => perms.nm(x));
    const kids = list.filter((x) => x.father_id === m.id || x.mother_id === m.id).map((x) => perms.nm(x));
    return { father: nm(m.father_id), mother: nm(m.mother_id), spouse: nm(m.spouse_id), sibs, kids };
  }, [g, target, rel, perms]);
  const warn =
    target && ((rel === "husband" && target.gender === "M") || (rel === "wife" && target.gender === "F"))
      ? "सावधान: दुवै एउटै लिङ्गका देखिन्छन् — नाता फेरि जाँच्नुहोस्।"
      : "";
  const save = async (clear: boolean) => {
    if (!clear && !sx.value) return setErr("पहिलो ठाउँमा सूचीबाट व्यक्ति छान्नुहोस्।");
    if (!clear && !rel) return setErr("दोस्रो ठाउँमा नाता छान्नुहोस्।");
    setBusy(true);
    setErr("");
    let error;
    if (!clear && !direct) ({ error } = await db.rpc("request_anchor", { p_target: sx.value, p_rel: rel }));
    else {
      const args = clear ? { p_target: null, p_rel: null } : { p_target: sx.value, p_rel: rel };
      ({ error } = uid ? await db.rpc("admin_set_anchor", { p_user: uid, ...args }) : await db.rpc("set_my_anchor", args));
    }
    setBusy(false);
    if (error) return setErr(error.message);
    toast(clear ? "सन्दर्भ हटाइयो" : direct ? "✅ सन्दर्भ सुरक्षित भयो" : "✅ अनुरोध एडमिनलाई पठाइयो — स्वीकृत भएपछि लागू हुन्छ");
    closeDialog();
    if (!uid || uid === me?.id) await boot();
    onDone?.();
  };
  return (
    <div className="dlw">
      <h3>🧭 नाता गणनाको सन्दर्भ</h3>
      <p className="mut">
        नाताका शब्द (काका, भतिजा, भिनाजु…) यहाँबाट गनिन्छन्। खाली ठाउँ भर्नुहोस्।{direct ? "" : " तपाईंको छनोट एडमिनले स्वीकृत गरेपछि मात्र लागू हुन्छ।"}
      </p>
      {!direct && mine?.status === "pending" && (
        <p className="msg" style={{ color: "#7d5a1e" }}>⏳ पर्खाइमा: “म {mine.target_name} को {ANCHOR_LABEL.find(([v]) => v === mine.relation_type)?.[1]} हुँ”। नयाँ अनुरोध पठाएमा यो बदलिन्छ।</p>
      )}
      {!direct && mine?.status === "rejected" && <p className="msg">पछिल्लो अनुरोध एडमिनले स्वीकार गरेनन्। ठीक नाता छानेर फेरि पठाउन सक्नुहुन्छ।</p>}
      <div className="anc-sent">
        {!userId && perms.isAdm ? (
          <select value={subj} onChange={(e) => pickSubj(e.target.value)} aria-label="सदस्य">
            <option value="">म</option>
            {members.filter((m) => m.id !== me?.id).map((m) => (
              <option key={m.id} value={m.id}>{m.full_name || m.email}</option>
            ))}
          </select>
        ) : (
          <span>{who}</span>
        )}
        {!userId && perms.isAdm && <span>सदस्य</span>}
        <div className="anc-blank"><Sx st={sx} options={opts} /></div>
        <span>को</span>
        <select value={rel} onChange={(e) => setRel(e.target.value)} aria-label="नाता">
          <option value="">— नाता छान्नुहोस् —</option>
          {ANCHOR_LABEL.map(([v, t]) => (
            <option key={v} value={v}>{t}</option>
          ))}
        </select>
        <span>{uid ? "हुनुहुन्छ" : "हुँ"}।</span>
      </div>
      {target && relT ? (
        <div className="anc-confirm">
          <div className="anc-full">“{who} <b>{target.name}</b> को <b>{relT}</b> {verb}।”</div>
          {result && (
            <ul>
              {result.father && <li>बुबा: {result.father}</li>}
              {result.mother && <li>आमा: {result.mother}</li>}
              {result.spouse && <li>जीवनसाथी: {result.spouse}</li>}
              {result.sibs.length > 0 && <li>दाजुभाइ/दिदीबहिनी: {result.sibs.slice(0, 6).join(", ")}{result.sibs.length > 6 ? " …" : ""}</li>}
              {result.kids.length > 0 && <li>सन्तान: {result.kids.slice(0, 6).join(", ")}{result.kids.length > 6 ? " …" : ""}</li>}
            </ul>
          )}
          <p className="mut" style={{ margin: ".2rem 0 0" }}>माथिको वाक्य र विवरण सही छ भने मात्र पठाउनुहोस्।</p>
          {warn && <p className="msg">{warn}</p>}
        </div>
      ) : (
        <p className="mut">व्यक्ति र नाता दुवै छानेपछि पूरा वाक्य यहाँ देखिन्छ।</p>
      )}
      <p className="mut" style={{ fontSize: ".82rem" }}>यहाँ सीधा नाता मात्र छान्न मिल्छ (छोरा/छोरी, बुबा/आमा, पति/पत्नी, दाजुभाइ/दिदीबहिनी)। भतिजा, भान्जा, नाति आदि भए त्यसको सीधा अभिभावक वा दाजुभाइलाई छानेर आफ्नो नाता भन्नुहोस् — जस्तै भतिजा भए आफ्नो बुबालाई छानेर “छोरा”।</p>
      <div className="msg">{err}</div>
      <div className="row">
        <button disabled={busy || !target || !rel} onClick={() => save(false)}>{direct ? "सुरक्षित गर्ने" : "एडमिनलाई पठाउने"}</button>
        {cur && <button className="bad" onClick={() => save(true)}>सन्दर्भ हटाउने</button>}
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </div>
  );
}

// ---------------- add email/password to a Google/Facebook account ----------------
export function PasswordDialog() {
  const { db, closeDialog, toast, me } = useVansh();
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [err, setErr] = useState("");
  // signed in with Google/Facebook only: this adds a password; otherwise it changes the existing one
  const [adding, setAdding] = useState(false);
  useEffect(() => {
    db.auth.getUser().then(({ data }) => {
      const ids = (data.user?.identities || []).map((i) => i.provider);
      setAdding(ids.length > 0 && !ids.includes("email"));
    });
  }, [db]);
  const save = async () => {
    if (a.length < 8) return setErr("पासवर्ड कम्तिमा ८ अक्षरको हुनुपर्छ।");
    if (a !== b) return setErr("दुई पासवर्ड मिलेन।");
    if (await pwnedCount(a)) return setErr(PWNED_MSG);
    const { error } = await db.auth.updateUser({ password: a });
    if (error) return setErr(error.message);
    toast(adding ? "✅ अब इमेल र पासवर्डले पनि लगइन गर्न सकिन्छ" : "✅ पासवर्ड परिवर्तन भयो");
    closeDialog();
  };
  return (
    <>
      <h3>🔑 {adding ? "इमेल / पासवर्ड जोड्ने" : "पासवर्ड परिवर्तन"}</h3>
      <p className="mut">
        {adding ? (
          <>तपाईं Google/Facebook बाट लगइन हुनुभएको छ। पासवर्ड राखेपछि <b>{me?.email}</b> र यो पासवर्डले पनि लगइन गर्न सकिन्छ।</>
        ) : (
          <><b>{me?.email}</b> को नयाँ पासवर्ड राख्नुहोस्। अर्को पटकदेखि यही पासवर्डले लगइन गर्नुपर्छ।</>
        )}
      </p>
      <PasswordField label="नयाँ पासवर्ड" value={a} onChange={setA} autoComplete="new-password" />
      <PasswordField label="पासवर्ड फेरि लेख्नुहोस्" value={b} onChange={setB} autoComplete="new-password" onEnter={save} />
      <div className="msg">{err}</div>
      <div className="row">
        <button data-save onClick={save}>सुरक्षित गर्ने</button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

/** शाखा प्रिन्ट: explains the 7-generation A3 PDF, then downloads it or points to the main download window. */
export function BranchPrintDialog({ p }: { p: VPerson }) {
  const { gPrint: g, perms, openDialog, closeDialog } = useVansh();
  const mkStamp = useStampMaker();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const run = async () => {
    setBusy(true);
    setErr("");
    try {
      const st = await mkStamp(`branch|${p.id}`);
      if (p.hidden || !g.byId[p.id]) throw new Error("लुकाइएको सदस्य वा उनको शाखा छापिँदैन।");
      const out = await branchPrint(g, p.id, { can: perms.can, nm: perms.nm }, "a3", st, (ps) => loadPhotos(ps, perms.can));
      openDialog(
        <DownloadPreview
          data={{
            blob: out.blob,
            fileName: `baral-banshabrikshya-${p.name.replace(/\s+/g, "-")}-shakha-A3.pdf`,
            images: out.pages.map((x) => ({ src: x.thumb, label: x.label })),
            note: `${np(out.cascadePages)} झरना पृष्ठ + ${np(out.chartPages)} चार्ट पृष्ठ · हस्ताक्षर ID ${st.id}`,
          }}
          onCancel={() => openDialog(<BranchPrintDialog p={p} />)}
        />
      );
    } catch (e) {
      setErr((e as Error).message || "PDF बनाउन सकिएन");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div>
      <h3>🖨 शाखा प्रिन्ट — {p.name}</h3>
      <p>यहाँ बाट तपाईले आफ्नो सबै भन्दा तल बाट {np(BRANCH_LEVELS)} पुस्ता माथि सम्म मात्र प्रिन्ट गर्न सक्नुहुन्छ। A3 पेपरमा ठाडो (portrait) झरना ढाँचाका पृष्ठ र त्यसपछि चार्टका पृष्ठ भएको PDF बन्छ — डाउनलोड अघि हेर्न पाइन्छ।</p>
      {err && <p className="mut" role="alert">{err}</p>}
      <div className="row" style={{ marginTop: ".9rem" }}>
        <button disabled={busy} onClick={run}>{busy ? "बन्दैछ…" : "👁 हेर्ने / डाउनलोड"}</button>
        <button
          className="ghost"
          disabled={busy}
          onClick={() => {
            closeDialog();
            setTimeout(() => window.dispatchEvent(new Event("vv-open-download")), 50);
          }}
        >
          मुख्य डाउनलोड मेनुमा जाने
        </button>
      </div>
    </div>
  );
}

// ---------------- "मेरो परिवार" → + सदस्य थप्ने: link someone who is already in the Vansavali ----------------
type Rel = "father" | "mother" | "spouse" | "kid" | "sib";
const REL_L: Record<Rel, string> = { father: "बुबा", mother: "आमा", spouse: "पति/पत्नी", kid: "छोरा/छोरी", sib: "दाजुभाइ/दिदीबहिनी" };

/** every ancestor of id (through father / mother) */
function ancestorsOf(byId: Record<string, VPerson>, id: string): Set<string> {
  const seen = new Set<string>();
  const up = (x?: string | null) => {
    const q = x ? byId[x] : undefined;
    if (!q || seen.has(q.id)) return;
    seen.add(q.id);
    up(q.father_id);
    up(q.mother_id);
  };
  up(byId[id]?.father_id);
  up(byId[id]?.mother_id);
  return seen;
}

export function LinkRelationDialog({ p, initRel, said }: { p: VPerson; initRel?: Rel; /** wording of the place that was tapped, e.g. "हजुरबुबा" */ said?: string }) {
  const { g, perms, send, openDialog, closeDialog } = useVansh();
  const [rel, setRel] = useState<Rel | "">(initRel || "");
  const sx = useSx({});
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  // same name, same relation: the father's name and the birth year tell them apart
  const opts = personOptions(g, perms, (x) => {
    const f = x.father_id ? g.byId[x.father_id]?.name : "";
    const by = yr(x.birth_bs);
    return f || by ? ` — ${[f && `${f} का सन्तान`, by && `जन्म ${np(by)}`].filter(Boolean).join(", ")}` : "";
  }).filter((o) => o.v !== p.id && (rel !== "father" || g.byId[o.v]?.gender !== "F") && (rel !== "mother" || g.byId[o.v]?.gender !== "M"));
  const addNew = () => {
    if (rel === "father" || rel === "mother") openDialog(<ParentDialog p={p} k={rel} />);
    else if (rel === "spouse") openDialog(<SpouseDialog p={p} />);
    else if (rel === "kid") openDialog(<KidsDialog parent={p} />);
    else if (rel === "sib") openDialog(<PersonForm action="add" pre={{ father_id: p.father_id || "", mother_id: p.mother_id || "" }} />, true);
    else openDialog(<AddMenu p={p} />);
  };

  const link = async () => {
    if (!rel) return setErr("पहिले नाता छान्नुहोस्।");
    if (sx.pending) return setErr(SXMSG);
    const c = sx.value ? g.byId[sx.value] : null;
    if (!c) return setErr("सूचीबाट व्यक्ति छान्नुहोस् (नाम लेखेर खोज्नुहोस्)।");
    if (c.id === p.id) return setErr("आफैंलाई छान्न मिल्दैन।");
    let target = p.id;
    const pl: Record<string, unknown> = {};
    if (rel === "father" || rel === "mother") {
      if (p[rel === "father" ? "father_id" : "mother_id"]) return setErr(`${REL_L[rel]} पहिले नै हुनुहुन्छ।`);
      if (ancestorsOf(g.byId, c.id).has(p.id)) return setErr("यो व्यक्ति त आफ्नै सन्तान/वंशज हुनुहुन्छ।");
      pl[rel === "father" ? "father_id" : "mother_id"] = c.id;
    } else if (rel === "spouse") {
      if (p.spouse_id === c.id || (p.more_spouse_ids || []).includes(c.id)) return setErr("यो व्यक्ति पहिले नै पति/पत्नी हुनुहुन्छ।");
      pl.add_spouse_id = c.id;
    } else if (rel === "kid") {
      if (p.gender !== "M" && p.gender !== "F") return setErr("पहिले यो व्यक्तिको लिङ्ग थप्नुहोस्।");
      const k = p.gender === "F" ? "mother_id" : "father_id";
      if (c[k] === p.id) return setErr("यो व्यक्ति पहिले नै सन्तान हुनुहुन्छ।");
      if (c[k]) return setErr(`${c.name} को ${p.gender === "F" ? "आमा" : "बुबा"} पहिले नै अर्कै छन्।`);
      if (ancestorsOf(g.byId, p.id).has(c.id)) return setErr("यो व्यक्ति त पुर्खा हुनुहुन्छ, सन्तान बनाउन मिल्दैन।");
      target = c.id;
      pl[k] = p.id;
    } else {
      if (!p.father_id && !p.mother_id) return setErr("पहिले यो व्यक्तिको बुबा वा आमा थप्नुहोस्।");
      for (const k of ["father_id", "mother_id"] as const) {
        if (!p[k]) continue;
        if (c[k] && c[k] !== p[k]) return setErr(`${c.name} को ${k === "father_id" ? "बुबा" : "आमा"} अर्कै छन्, दाजुभाइ-दिदीबहिनी बनाउन मिल्दैन।`);
        if (!c[k]) pl[k] = p[k];
      }
      if (!Object.keys(pl).length) return setErr("यो व्यक्ति पहिले नै दाजुभाइ/दिदीबहिनी हुनुहुन्छ।");
      target = c.id;
    }
    setBusy(true);
    const e = await send("update", target, pl, note);
    setBusy(false);
    if (e) setErr(e);
    else closeDialog();
  };

  return (
    <>
      <h3>{initRel ? <>&quot;{p.name}&quot; का {said || REL_L[initRel]} थप्ने</> : <>&quot;{p.name}&quot; सँग वंश-सम्बन्ध जोड्ने</>}</h3>
      <p className="mut">वंशावलीमा पहिल्यै भएको व्यक्तिलाई बुबा/आमा/पति-पत्नी/सन्तान/दाजुभाइको रूपमा जोड्ने। कुन नाता हो छान्नुहोस्, अनि नाम लेखेर खोज्नुहोस्।</p>
      <div className="relg" role="group" aria-label="नाता">
        {(Object.keys(REL_L) as Rel[]).map((r) => (
          <button key={r} type="button" className={rel === r ? "on" : ""} aria-pressed={rel === r} onClick={() => { setRel(r); setErr(""); }}>
            {REL_L[r]}
          </button>
        ))}
      </div>
      <label>
        {rel ? `${REL_L[rel]} — नामले खोज्नुहोस्` : "नामले खोज्नुहोस्"}
        <Sx st={sx} options={opts} />
      </label>
      <p className="mut">एउटै नामका धेरै भए नामको छेउमा बुबाको नाम र जन्म वर्ष हेरेर छान्नुहोस्।</p>
      <Note value={note} onChange={setNote} />
      <div className="msg" id="fm">{err}</div>
      <div className="row">
        <button data-save disabled={busy} onClick={link}>{busy ? "पठाउँदै…" : GOT(perms.isAdm)}</button>
        <button className="ghost" onClick={addNew}>सूचीमा छैन? नयाँ व्यक्ति थप्ने</button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

/** "मेरो परिवार" → + सदस्य थप्ने: pick a name only. The relation word is worked out by the kinship engine. */
export function LinkFamilyDialog({ p }: { p: VPerson }) {
  const { g, perms, famLinks, setFamilyLink, openDialog, closeDialog, toast } = useVansh();
  const sx = useSx({});
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const opts = personOptions(g, perms, (x) => {
    const f = x.father_id ? g.byId[x.father_id]?.name : "";
    const by = yr(x.birth_bs);
    return f || by ? ` — ${[f && `${f} का सन्तान`, by && `जन्म ${np(by)}`].filter(Boolean).join(", ")}` : "";
  }).filter((o) => o.v !== p.id);
  const c = sx.value ? g.byId[sx.value] : null;
  const word = c ? kinshipBetween(g, p.id, c.id) : null;
  const add = async () => {
    if (sx.pending) return setErr(SXMSG);
    if (!c) return setErr("सूचीबाट व्यक्ति छान्नुहोस् (नाम लेखेर खोज्नुहोस्)।");
    if (famLinks.some((l) => (l.a === p.id && l.b === c.id) || (l.a === c.id && l.b === p.id))) return setErr("यो व्यक्ति पहिले नै परिवारमा हुनुहुन्छ।");
    setBusy(true);
    const e = await setFamilyLink(p.id, c.id, true);
    setBusy(false);
    if (e) return setErr(e);
    toast("✅ परिवारमा थपियो");
    closeDialog();
  };
  return (
    <>
      <h3>&quot;{p.name}&quot; को परिवारमा सदस्य थप्ने</h3>
      <p className="mut">नाम मात्र छान्नुहोस् — हजुरबुबा, फुपू वा एउटै घरमा बस्ने जोसुकै। साइनो वंशावलीबाट आफैँ देखिन्छ।</p>
      <label>
        नामले खोज्नुहोस्
        <Sx st={sx} options={opts} />
      </label>
      {c && <p className="mut">{dispName(c)}: {word ? `तपाईंको ${word}` : "साइनो अहिले तोकिएको छैन"}</p>}
      <p className="mut">एउटै नामका धेरै भए नामको छेउमा बुबाको नाम र जन्म वर्ष हेरेर छान्नुहोस्।</p>
      <div className="msg" id="fm">{err}</div>
      <div className="row">
        <button data-save disabled={busy} onClick={add}>{busy ? "थप्दै…" : "परिवारमा थप्ने"}</button>
        <button className="ghost" onClick={() => openDialog(<LinkRelationDialog p={p} />)}>बुबा/आमा/सन्तान जस्तो वंश-सम्बन्ध जोड्ने</button>
        <button className="ghost" onClick={() => openDialog(<AddMenu p={p} />)}>सूचीमा छैन? नयाँ व्यक्ति थप्ने</button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}


// ---------------- the empty "+ थप्नुहोस्" places of the family chart, and the "नपुगेको विवरण" list ----------------
export type SlotKey = "father" | "mother" | "gf" | "gm" | "mgf" | "mgm" | "spouse" | "kid" | "sib";
const SLOT_L: Record<SlotKey, string> = { father: "बुबा", mother: "आमा", gf: "हजुरबुबा", gm: "हजुरआमा", mgf: "मावली हजुरबुबा", mgm: "मावली हजुरआमा", spouse: "पति/पत्नी", kid: "छोरा/छोरी", sib: "दाजुभाइ/दिदीबहिनी" };

/** whom the new relative hangs from, and which relation it is. `broken`: the branch above is missing, so this one cannot be attached yet. */
function slotTarget(g: ReturnType<typeof useVansh>["g"], me: VPerson, k: SlotKey): { anchor: VPerson; rel: Rel } | { broken: string; fix: { anchor: VPerson; rel: Rel } | null } {
  const at = (i?: string | null) => (i ? g.byId[i] : undefined);
  if (k === "father" || k === "mother") return { anchor: me, rel: k };
  if (k === "spouse" || k === "kid") return { anchor: me, rel: k };
  if (k === "sib") {
    if (me.father_id || me.mother_id) return { anchor: me, rel: "sib" };
    return { broken: `${me.name} को बुबा वा आमा रेकर्डमा छैन, त्यसैले दाजुभाइ-दिदीबहिनी जोड्न मिल्दैन — हाँगा टुटेको छ। पहिले बुबा वा आमा थप्नुहोस्।`, fix: { anchor: me, rel: "father" } };
  }
  const maternal = k === "mgf" || k === "mgm";
  const par = maternal ? at(me.mother_id) : at(me.father_id);
  if (!par) return { broken: `${me.name} को ${maternal ? "आमा" : "बुबा"} रेकर्डमा छैनन्, त्यसैले ${SLOT_L[k]} जोड्न मिल्दैन — हाँगा टुटेको छ। पहिले ${maternal ? "आमा" : "बुबा"} थप्नुहोस्।`, fix: { anchor: me, rel: maternal ? "mother" : "father" } };
  return { anchor: par, rel: k === "gf" || k === "mgf" ? "father" : "mother" };
}

export function SlotDialog({ me: who, slot }: { me: VPerson; slot: SlotKey }) {
  const { g, openDialog } = useVansh();
  const t = slotTarget(g, who, slot);
  if ("broken" in t) {
    return (
      <>
        <h3>🌿 हाँगा टुटेको छ</h3>
        <p>{t.broken}</p>
        <div className="row">
          {t.fix && <button onClick={() => openDialog(<LinkRelationDialog p={t.fix!.anchor} initRel={t.fix!.rel} />)}>पहिले बुबा थप्ने</button>}
          {t.fix && <button className="ghost" onClick={() => openDialog(<LinkRelationDialog p={t.fix!.anchor} initRel="mother" />)}>वा आमा थप्ने</button>}
        </div>
      </>
    );
  }
  return <LinkRelationDialog p={t.anchor} initRel={t.rel} said={SLOT_L[slot]} />;
}

/** "+ नपुगेको विवरण थप्नुहोस्": who is already recorded around this person (by name), and what can still be added */
export function MissingDialog({ p }: { p: VPerson }) {
  const { g, perms, openDialog } = useVansh();
  const at = (i?: string | null) => (i ? g.byId[i] : undefined);
  const fa = at(p.father_id), mo = at(p.mother_id);
  const nm = (x?: VPerson) => (x ? perms.nm(x) : "");
  const kids = g.kidsOf(p);
  const sibs = g.sibsOf(p);
  const sps = g.spousesOf(p).map((i) => g.byId[i]).filter(Boolean);
  const rows: { k: SlotKey; have: string[]; need: boolean }[] = [
    { k: "gf", have: [nm(at(fa?.father_id))].filter(Boolean), need: !at(fa?.father_id) },
    { k: "gm", have: [nm(at(fa?.mother_id))].filter(Boolean), need: !at(fa?.mother_id) },
    { k: "mgf", have: [nm(at(mo?.father_id))].filter(Boolean), need: !at(mo?.father_id) },
    { k: "mgm", have: [nm(at(mo?.mother_id))].filter(Boolean), need: !at(mo?.mother_id) },
    { k: "father", have: [nm(at(p.father_id))].filter(Boolean), need: !at(p.father_id) },
    { k: "mother", have: [nm(at(p.mother_id))].filter(Boolean), need: !at(p.mother_id) },
    { k: "spouse", have: sps.map(nm), need: sps.length === 0 },
    { k: "sib", have: sibs.map(nm), need: false },
    { k: "kid", have: kids.map(nm), need: false },
  ];
  return (
    <>
      <h3>&quot;{p.name}&quot; — नपुगेको विवरण</h3>
      <p className="mut">रेकर्डमा भएका व्यक्ति नामसहित देखिन्छन्। खाली ठाउँमा पहिल्यै वंशावलीमा भएको व्यक्ति जोड्न वा नयाँ थप्न सकिन्छ।</p>
      <ul className="miss">
        {rows.map((r) => (
          <li key={r.k}>
            <b>{SLOT_L[r.k]}</b>
            <span>{r.have.length ? r.have.join(", ") : <em className="mut">रेकर्डमा छैन</em>}</span>
            {(r.need || r.k === "sib" || r.k === "kid") && (
              <button className="ghost" onClick={() => openDialog(<SlotDialog me={p} slot={r.k} />)}>+ थप्ने</button>
            )}
          </li>
        ))}
      </ul>
      <div className="row">
        <button className="ghost" onClick={() => openDialog(<PersonForm action="update" p={p} />, true)}>✏ अरू विवरण सच्याउने</button>
      </div>
    </>
  );
}
