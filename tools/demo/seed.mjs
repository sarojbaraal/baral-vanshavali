// Fake family for the local demo. Every person, number and address below is invented; nothing is copied from the real project.
import { randomUUID } from "node:crypto";

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const R = rng(20261220);
const pick = (a) => a[Math.floor(R() * a.length)];
const chance = (p) => R() < p;
const int = (a, b) => a + Math.floor(R() * (b - a + 1));

const MALE = ["राम", "श्याम", "हरि", "कृष्ण", "गोपाल", "शिव", "नारायण", "लक्ष्मण", "भरत", "मोहन", "सुरेश", "रमेश", "दिनेश", "महेश", "सुनील", "अनिल", "प्रकाश", "प्रदीप", "राजेन्द्र", "देवेन्द्र", "भीम", "अर्जुन", "पदम", "केशव", "माधव", "ईश्वर", "बद्री", "तुलसी", "खगेन्द्र", "योगेन्द्र", "सागर", "सन्तोष", "विकास", "अभिषेक", "आशिष", "निरज", "सुमन", "उमेश", "कमल", "धनञ्जय"];
const MSUF = ["", "", "प्रसाद", "बहादुर", "राज", "नाथ", "चन्द्र", "कुमार", "मणि", "लाल"];
const FEM = ["सीता", "गीता", "सरस्वती", "पार्वती", "लक्ष्मी", "कमला", "मीना", "सुनिता", "अनिता", "सविता", "रञ्जु", "सरिता", "मञ्जु", "कौशिला", "देवकी", "यमुना", "गंगा", "राधा", "रुक्मिणी", "सुशीला", "शान्ति", "प्रमिला", "कल्पना", "पूजा", "निशा", "सपना", "सृजना", "अस्मिता", "प्रियंका", "रिता"];
const INLAW = ["न्यौपाने", "भट्टराई", "पौडेल", "अधिकारी", "गौतम", "दुवे", "खनाल", "सापकोटा", "ढकाल", "रिजाल", "पन्त", "जोशी", "उपाध्याय", "आचार्य"];
const DISTRICTS = ["काठमाडौं", "ललितपुर", "भक्तपुर", "कास्की", "चितवन", "झापा", "मोरङ", "गोरखा", "लमजुङ", "तनहुँ", "स्याङ्जा", "रुपन्देही", "नवलपरासी", "कन्चनपुर", "दाङ"];
const OCC = ["शिक्षक", "किसान", "इन्जिनियर", "डाक्टर", "व्यापारी", "सरकारी कर्मचारी", "बैंकर", "विद्यार्थी", "पत्रकार", "वकिल", "नर्स", "फ्रिलान्सर"];
const EDU = ["एसएलसी", "+२", "स्नातक", "स्नातकोत्तर", "प्राविधिक डिप्लोमा", "साक्षर"];

let phoneN = 100;
const phone = () => "9800000" + String(phoneN++).padStart(3, "0");

export function makeFamily() {
  const people = [];
  const byId = new Map();
  const add = (p) => { const row = { id: randomUUID(), is_living: true, more_spouse_ids: [], documents: [], privacy: {}, ...p }; people.push(row); byId.set(row.id, row); return row; };
  const maleName = () => pick(MALE) + (pick(MSUF) ? " " + pick(MSUF) : "");
  const decorate = (p, by, living) => {
    p.birth_bs = `${by}-${String(int(1, 12)).padStart(2, "0")}-${String(int(1, 28)).padStart(2, "0")}`;
    p.is_living = living;
    if (!living) { const dy = Math.min(2082, by + int(45, 88)); p.death_bs = `${dy}-${String(int(1, 12)).padStart(2, "0")}-${String(int(1, 28)).padStart(2, "0")}`; p.death_place = pick(DISTRICTS); }
    p.birth_place = pick(DISTRICTS);
    if (living && by < 2066) {
      p.phone = chance(0.8) ? phone() : null;
      p.address = pick(DISTRICTS) + ", वडा नं. " + int(1, 12);
      p.occupation = pick(OCC);
      p.education = pick(EDU);
      if (chance(0.25)) p.email = `demo.${people.length}@example.invalid`;
      if (chance(0.15)) p.notes = "डेमो नोट: परिवारिक भेलामा जानकारी लिइएको।";
      if (chance(0.12)) p.privacy = { phone: "me" };
      if (chance(0.06)) p.privacy = { phone: "me", birth_bs: "me", address: "me" };
    }
    return p;
  };
  const SURN = "बराल";
  // generation 1: the root couple, then each generation about 24 years later
  const gens = [[]];
  const root = decorate(add({ name: "शिवराज " + SURN, gender: "M" }), 1862, false);
  const rootW = decorate(add({ name: "सरस्वती " + SURN, gender: "F", marital_status: "married", maiden_name: "सरस्वती अधिकारी" }), 1866, false);
  root.spouse_id = rootW.id; rootW.spouse_id = root.id;
  gens[0].push(root);
  const maxGen = 9;
  for (let g = 1; g < maxGen; g++) {
    const next = [];
    for (const father of gens[g - 1]) {
      const mother = byId.get(father.spouse_id);
      if (!mother) continue;
      const fy = Number(father.birth_bs.slice(0, 4));
      const kids = g < 3 ? int(3, 5) : g < 7 ? int(2, 5) : int(0, 3);
      let cy = fy + int(22, 30);
      for (let k = 0; k < kids; k++) {
        cy += int(1, 4);
        if (cy > 2082) break;
        const male = chance(0.52);
        const living = cy > (g < 4 ? 2020 : 1985) ? chance(0.97) : chance(0.12);
        const kid = decorate(add({ name: male ? maleName() + " " + SURN : pick(FEM) + " " + SURN, gender: male ? "M" : "F", father_id: father.id, mother_id: mother.id }), cy, living);
        if (male) {
          next.push(kid);
          if (cy < 2062 && chance(0.9)) {
            const wy = cy + int(-3, 4);
            const sn = pick(INLAW);
            const fn = pick(FEM);
            const w = decorate(add({ name: fn + " " + SURN, gender: "F", maiden_name: fn + " " + sn, marital_status: "married" }), wy, kid.is_living ? chance(0.97) : chance(0.2));
            kid.spouse_id = w.id; w.spouse_id = kid.id; kid.marital_status = "married";
            if (chance(0.05)) { kid.marital_status = "divorced"; w.marital_status = "divorced"; kid.divorce_bs = `${cy + 12}-06-10`; }
          } else if (cy < 2062) kid.marital_status = "unmarried";
        } else if (cy < 2060 && chance(0.7)) {
          // married daughter: husband is outside the surname; some of their children are in the tree too
          const hy = cy + int(0, 6);
          const h = decorate(add({ name: maleName() + " " + pick(INLAW), gender: "M", marital_status: "married" }), hy, kid.is_living);
          kid.spouse_id = h.id; h.spouse_id = kid.id; kid.marital_status = "married";
          if (chance(0.5)) {
            let dy = cy + int(22, 28);
            for (let q = 0; q < int(1, 2); q++) { dy += int(1, 3); if (dy < 2082) decorate(add({ name: (chance(0.5) ? maleName() : pick(FEM)) + " " + h.name.split(" ").pop(), gender: chance(0.5) ? "M" : "F", father_id: h.id, mother_id: kid.id }), dy, true); }
          }
        }
      }
    }
    gens.push(next);
  }
  // hide two records (shown only to staff) and mark one as unknown-name placeholder
  const hid = people.filter((p) => p.is_living && p.father_id).slice(5, 7);
  hid.forEach((p) => (p.hidden = true));
  return { people, gens, root };
}

export function makeSecondFamily() {
  const people = [];
  const add = (p) => { const row = { id: randomUUID(), is_living: true, more_spouse_ids: [], documents: [], privacy: {}, ...p }; people.push(row); return row; };
  const d = add({ name: "बलराम दुवे", gender: "M", birth_bs: "1950-04-04", is_living: false, death_bs: "2030-05-05" });
  const dw = add({ name: "यशोदा दुवे", gender: "F", birth_bs: "1955-01-01", marital_status: "married" });
  d.spouse_id = dw.id; dw.spouse_id = d.id;
  const c1 = add({ name: "रविन दुवे", gender: "M", father_id: d.id, mother_id: dw.id, birth_bs: "1978-02-02", phone: "9800000900", address: "पोखरा, कास्की" });
  const c1w = add({ name: "सुमित्रा दुवे", gender: "F", birth_bs: "1982-03-03", marital_status: "married" });
  c1.spouse_id = c1w.id; c1w.spouse_id = c1.id;
  add({ name: "आयुष दुवे", gender: "M", father_id: c1.id, mother_id: c1w.id, birth_bs: "2060-07-07" });
  add({ name: "अनुष्का दुवे", gender: "F", father_id: c1.id, mother_id: c1w.id, birth_bs: "2068-09-09" });
  add({ name: "विमला दुवे", gender: "F", father_id: d.id, mother_id: dw.id, birth_bs: "1981-08-08" });
  return { people, root: d, branchPerson: c1 };
}
