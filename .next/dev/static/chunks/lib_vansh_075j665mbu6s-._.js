(()=>{"use strict";(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/vansh/aiSummary.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Generates and saves the AI summary of one person (shared by the profile panel and the family home).
__turbopack_context__.s([
    "autoBio",
    ()=>autoBio,
    "generateAiSummary",
    ()=>generateAiSummary,
    "generateBio",
    ()=>generateBio,
    "generateSelfStory",
    ()=>generateSelfStory
]);
async function generateAiSummary(db, g, p) {
    const { data, error } = await db.functions.invoke("generate-ai-insights", {
        body: {
            action: "summarize",
            person: {
                name: p.name,
                gender: p.gender,
                birth_bs: p.birth_bs,
                death_bs: p.death_bs,
                birth_exact: p.birth_exact,
                death_exact: p.death_exact,
                is_living: p.is_living,
                birth_place: p.birth_place,
                highlights: p.highlights
            },
            family_context: {
                father: p.father_id && g.byId[p.father_id]?.name || "अज्ञात",
                mother: p.mother_id && g.byId[p.mother_id]?.name || "अज्ञात",
                spouse: p.spouse_id ? g.byId[p.spouse_id]?.name : "अज्ञात",
                children: g.kidsOf(p).map((k)=>k.name).join(", ") || "उल्लेख नभएको"
            }
        }
    });
    if (error) throw error;
    const { error: e2 } = await db.rpc("set_ai_summary", {
        pid: p.id,
        summary: data.summary,
        tags: data.tags || []
    });
    if (e2) throw e2;
}
async function generateSelfStory(db, personId) {
    const { data, error } = await db.functions.invoke("generate-ai-insights", {
        body: {
            action: "summarize_self",
            person_id: personId
        }
    });
    if (error) {
        // the function answers with a readable Nepali message in the body
        let msg = error.message;
        try {
            const j = await error.context?.json();
            if (j?.error) msg = j.error;
        } catch  {
        /* keep the generic message */ }
        throw new Error(msg);
    }
    if (!data?.success) throw new Error(data?.error || "कथा बनेन");
}
async function generateBio(db, personId) {
    const { data, error } = await db.functions.invoke("generate-ai-insights", {
        body: {
            action: "biography",
            person_id: personId
        }
    });
    if (error) {
        let msg = error.message;
        try {
            const j = await error.context?.json();
            if (j?.error) msg = j.error;
        } catch  {
        /* keep the generic message */ }
        throw new Error(msg);
    }
    if (!data?.success) throw new Error(data?.error || "जीवनी बनेन");
    return !!data.draft;
}
async function autoBio(db, personId) {
    const { data, error } = await db.functions.invoke("generate-ai-insights", {
        body: {
            action: "auto_biography",
            person_id: personId
        }
    });
    return !error && !!data?.generated;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/authHint.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Pages are rendered for signed-out visitors, so a signed-in member used to see the public page (login buttons, public
// hero) for a moment until the session was read. A cookie check runs before first paint (AUTH_HINT_SCRIPT) and sets
// <html data-auth="1">; CSS then hides the signed-out parts until we know. If the session turns out to be gone we call
// clearAuthHint() and they come back.
__turbopack_context__.s([
    "AUTH_HINT_SCRIPT",
    ()=>AUTH_HINT_SCRIPT,
    "clearAuthHint",
    ()=>clearAuthHint
]);
const AUTH_HINT_SCRIPT = `try{if(/(?:^|; )sb-[^=;]*-auth-token/.test(document.cookie))document.documentElement.dataset.auth="1"}catch(e){}`;
function clearAuthHint() {
    try {
        delete document.documentElement.dataset.auth;
    } catch  {
    /* not in a browser */ }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/avatars.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Site-wide default avatars. Admin may upload male.* / female.* to the public `site-assets` bucket; until then (or
// if the bucket is missing) the built-in SVGs are used. The last known URLs are cached so the first paint is right.
__turbopack_context__.s([
    "AVATAR_FILES",
    ()=>AVATAR_FILES,
    "getSiteAvatars",
    ()=>getSiteAvatars,
    "loadSiteAvatars",
    ()=>loadSiteAvatars,
    "primeSiteAvatars",
    ()=>primeSiteAvatars,
    "siteAvatarFor",
    ()=>siteAvatarFor,
    "subscribeSiteAvatars",
    ()=>subscribeSiteAvatars
]);
const KEY = "vv_avatars";
let cur = {};
const subs = new Set();
const getSiteAvatars = ()=>cur;
const subscribeSiteAvatars = (f)=>{
    subs.add(f);
    return ()=>{
        subs.delete(f);
    };
};
const set = (a)=>{
    if (a.M === cur.M && a.F === cur.F) return;
    cur = a;
    subs.forEach((f)=>f());
};
function primeSiteAvatars() {
    try {
        set(JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch  {}
}
const AVATAR_FILES = {
    M: "male",
    F: "female"
};
async function loadSiteAvatars(db) {
    try {
        const { data, error } = await db.storage.from("site-assets").list("", {
            limit: 50
        });
        if (error || !data) return;
        const next = {};
        [
            "M",
            "F"
        ].forEach((g)=>{
            // the newest upload wins (an older file of another type may still be lying around)
            const f = data.filter((o)=>o.name.split(".")[0] === AVATAR_FILES[g]).sort((a, b)=>String(b.updated_at || b.created_at || "").localeCompare(String(a.updated_at || a.created_at || "")))[0];
            if (f) next[g] = db.storage.from("site-assets").getPublicUrl(f.name).data.publicUrl + "?v=" + encodeURIComponent(f.updated_at || f.created_at || "");
        });
        set(next);
        try {
            localStorage.setItem(KEY, JSON.stringify(next));
        } catch  {}
    } catch  {}
}
const siteAvatarFor = (p, a)=>p.gender === "F" ? a?.F : a?.M;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/branchPrint.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Printing: a branch (or the whole accessible tree) as PDF pages.
//  1. Cascade pages (portrait): one person per row, children indented below the parent, flowed into columns.
//     Wherever a column starts inside a branch, a "↳ parent · पृ. x स्तं. y" line says where it continues from.
//  2. Chart pages (landscape, branch print only): the usual chart, tiled when it is wider than a page.
// jsPDF cannot shape Devanagari, so every page is drawn on a canvas by the browser and embedded as an image.
__turbopack_context__.s([
    "BRANCH_LEVELS",
    ()=>BRANCH_LEVELS,
    "allPrint",
    ()=>allPrint,
    "allRows",
    ()=>allRows,
    "branchPrint",
    ()=>branchPrint,
    "branchSubset",
    ()=>branchSubset,
    "cascadeRows",
    ()=>cascadeRows,
    "flowColumns",
    ()=>flowColumns,
    "renderPrint",
    ()=>renderPrint
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/graph.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/layout.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$poster$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/poster.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$posterPlan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/posterPlan.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/notice.ts [app-client] (ecmascript)");
;
;
;
;
;
;
const BRANCH_LEVELS = 7;
/** Descendants of `rootId` with depth (0 = the person). */ function depths(g, rootId) {
    const d = new Map([
        [
            rootId,
            0
        ]
    ]);
    const q = [
        rootId
    ];
    while(q.length){
        const id = q.shift();
        for (const k of g.kidsOf(g.byId[id]))if (!d.has(k.id)) {
            d.set(k.id, d.get(id) + 1);
            q.push(k.id);
        }
    }
    return d;
}
function branchSubset(g, rootId, levels = BRANCH_LEVELS) {
    const d = depths(g, rootId);
    const maxDepth = Math.max(...d.values());
    const from = Math.max(0, maxDepth - (levels - 1));
    const keep = new Set();
    for (const [id, dep] of d)if (dep >= from) keep.add(id);
    for (const id of [
        ...keep
    ])for (const s of g.spousesOf(g.byId[id]))keep.add(s);
    const people = [
        ...keep
    ].map((id)=>g.byId[id]);
    return {
        people,
        maxDepth,
        from,
        count: d.size,
        shown: keep.size,
        levels: maxDepth - from + 1
    };
}
function cascadeRows(g, rootId, levels = BRANCH_LEVELS) {
    const { from } = branchSubset(g, rootId, levels);
    const rows = [];
    const seen = new Set();
    const visit = (id, dep, parentRow)=>{
        const p = g.byId[id];
        if (seen.has(id)) return;
        seen.add(id);
        let me = parentRow;
        if (dep >= from) {
            const spouses = g.spousesOf(p).map((x)=>g.byId[x]).filter((x)=>x && !seen.has(x.id));
            spouses.forEach((x)=>seen.add(x.id));
            rows.push({
                p,
                spouses,
                lvl: dep - from,
                parent: parentRow
            });
            me = rows.length - 1;
        }
        for (const k of g.kidsOf(p).sort(g.byBirth))visit(k.id, dep + 1, me);
    };
    visit(rootId, 0, null);
    return rows;
}
function allRows(g) {
    const rows = [];
    const seen = new Set();
    const visit = (id, lvl, parent)=>{
        const p = g.byId[id];
        if (!p || seen.has(id)) return;
        seen.add(id);
        const spouses = g.spousesOf(p).map((x)=>g.byId[x]).filter((x)=>x && !seen.has(x.id));
        spouses.forEach((x)=>seen.add(x.id));
        rows.push({
            p,
            spouses,
            lvl,
            parent
        });
        const me = rows.length - 1;
        for (const k of g.kidsOf(p).sort(g.byBirth))visit(k.id, lvl + 1, me);
    };
    for (const p of g.people.filter((x)=>!g.hasParents(x) && !g.isMarriedIn(x)).sort(g.byBirth))visit(p.id, 0, null);
    for (const p of g.people)visit(p.id, 0, null);
    return rows;
}
function flowColumns(rows, cap) {
    const cols = [];
    let cur = [];
    let inCur = new Set();
    let ctxSeen = new Set();
    const flush = ()=>{
        if (cur.length) cols.push(cur);
        cur = [];
        inCur = new Set();
        ctxSeen = new Set();
    };
    rows.forEach((r, i)=>{
        for(;;){
            const need = r.parent != null && !inCur.has(r.parent) && !ctxSeen.has(r.parent);
            if (cur.length + (need ? 2 : 1) <= Math.max(cap, 2)) {
                if (need) {
                    cur.push({
                        kind: "ctx",
                        parent: r.parent
                    });
                    ctxSeen.add(r.parent);
                }
                cur.push({
                    kind: "row",
                    i
                });
                inCur.add(i);
                return;
            }
            flush();
        }
    });
    flush();
    return cols;
}
// ------------------------------------------------------------------ drawing
const PAPER = {
    a4: {
        w: 210,
        h: 297,
        dpi: 300
    },
    a3: {
        w: 297,
        h: 420,
        dpi: 300
    },
    a2: {
        w: 420,
        h: 594,
        dpi: 200
    }
};
const MIN_FS = 2.8; // mm (≈ 8 pt)
const MIN_SCALE = 0.2; // chart pages: smallest mm-per-pixel scale that keeps names readable (14px text ≈ 2.8 mm)
const F = '"Noto Sans Devanagari", sans-serif';
function newCanvas(pw, ph, dpi) {
    const mm = (v)=>v / 25.4 * dpi;
    const cv = document.createElement("canvas");
    cv.width = Math.round(mm(pw));
    cv.height = Math.round(mm(ph));
    const c = cv.getContext("2d");
    if (!c) throw new Error("canvas");
    return {
        c,
        cv,
        pw,
        ph,
        mm
    };
}
/** Header (brand, title, subtitle) and footer (usage notice, signature, page number). Returns the content box in mm. */ function frame(x, job, n, total, extraRight) {
    const { c, mm, pw, ph } = x;
    const M = 12, HEAD = 25, FOOT = 17;
    c.fillStyle = "#fff";
    c.fillRect(0, 0, x.cv.width, x.cv.height);
    c.textBaseline = "alphabetic";
    c.textAlign = "left";
    c.fillStyle = "#1F6F78";
    c.font = `600 ${mm(3.6)}px ${F}`;
    c.fillText(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"], mm(M), mm(M + 3));
    c.fillStyle = "#1B2A2F";
    c.font = `600 ${mm(7.5)}px ${F}`;
    c.fillText(job.title, mm(M), mm(M + 11.5));
    c.fillStyle = "#5C6C70";
    c.font = `${mm(3.8)}px ${F}`;
    c.fillText(job.sub, mm(M), mm(M + 18));
    c.textAlign = "right";
    c.fillText(`पृष्ठ ${n} / ${total}${extraRight ? " · " + extraRight : ""}`, mm(pw - M), mm(M + 3));
    c.textAlign = "left";
    // footer
    c.strokeStyle = "#C5D0CC";
    c.lineWidth = mm(0.25);
    c.beginPath();
    c.moveTo(mm(M), mm(ph - M - FOOT + 1));
    c.lineTo(mm(pw - M), mm(ph - M - FOOT + 1));
    c.stroke();
    c.fillStyle = "#47565A";
    c.font = `${mm(3.1)}px ${F}`;
    const per = Math.floor((pw - 2 * M) / 3.1 * 1.75);
    const lines = [
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wrapChars"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"], per),
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wrapChars"])(job.stamp.line, per)
    ];
    lines.forEach((l, i)=>c.fillText(l, mm(M), mm(ph - M - FOOT + 5.5 + i * 3.9)));
    return {
        x: M,
        y: M + HEAD,
        w: pw - 2 * M,
        h: ph - M - HEAD - M - FOOT
    };
}
const shrink = (cv, w = 900)=>{
    const t = document.createElement("canvas");
    t.width = w;
    t.height = Math.round(cv.height / cv.width * w);
    t.getContext("2d").drawImage(cv, 0, 0, t.width, t.height);
    return t.toDataURL("image/jpeg", 0.8);
};
function svgImage(svg) {
    return new Promise((res, rej)=>{
        const url = URL.createObjectURL(new Blob([
            svg
        ], {
            type: "image/svg+xml;charset=utf-8"
        }));
        const img = new Image();
        img.onload = ()=>{
            URL.revokeObjectURL(url);
            res(img);
        };
        img.onerror = ()=>{
            URL.revokeObjectURL(url);
            rej(new Error("चार्ट बनाउन सकिएन"));
        };
        img.src = url;
    });
}
async function renderPrint(job) {
    if ("fonts" in document) await document.fonts.ready.catch(()=>{});
    const { rows, can, nm } = job;
    const paper = PAPER[job.paper];
    const label = (r)=>{
        const who = (p)=>can(p.id) ? nm(p) : "🔒";
        const life = (p)=>can(p.id) ? ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs) || "") + (p.is_living ? "" : "–" + ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.death_bs) || "")) : "";
        return {
            name: who(r.p),
            life: life(r.p),
            sp: r.spouses.map((s)=>who(s) + (life(s) ? " " + life(s) : "")).join(", ")
        };
    };
    const labels = rows.map(label);
    // ---- plan: fewest portrait pages that keep text at least MIN_FS
    const probe = newCanvas(10, 10, 72).c;
    probe.font = `1px ${F}`;
    const w1 = (t)=>probe.measureText(t).width;
    const ctxText = (name)=>`↳ ${name.length > 22 ? name.slice(0, 21) + "…" : name} · पृ. १२ स्तं. ३`;
    const maxW1 = Math.max(1, ...labels.map((l)=>w1(`${l.name}  ${l.life}${l.sp ? "  ⚭ " + l.sp : ""}`)), ...labels.map((l)=>w1(ctxText(l.name)))) * 1.06;
    const maxLvl = Math.max(0, ...rows.map((r)=>r.lvl));
    const M = 12, HEAD = 25, FOOT = 17, gap = 6;
    const aw = paper.w - 2 * M, ah = paper.h - M - HEAD - M - FOOT;
    const tryPlan = (pages)=>{
        let best = null;
        for(let cols = 1; cols <= 5; cols++){
            const colW = (aw - gap * (cols - 1)) / cols;
            const fsW = Math.min((colW - 4) / (maxLvl * 1.7 + 2.2 + maxW1), 6);
            for(let fs = fsW; fs >= MIN_FS - 1e-6; fs -= 0.1){
                const cap = Math.floor(ah / (fs * 1.45));
                const columns = flowColumns(rows, cap);
                if (columns.length <= pages * cols) {
                    if (!best || fs > best.fs) best = {
                        fs,
                        cols,
                        pages,
                        columns
                    };
                    break;
                }
            }
        }
        return best;
    };
    let plan = null;
    for(let p = 1; p <= 14 && !plan; p++)plan = tryPlan(p);
    if (!plan) {
        const cols = 3, colW = (aw - gap * (cols - 1)) / cols, fs = MIN_FS, cap = Math.floor(ah / (fs * 1.45));
        void colW;
        const columns = flowColumns(rows, cap);
        plan = {
            fs,
            cols,
            pages: Math.ceil(columns.length / cols),
            columns
        };
    }
    const { fs, cols, columns } = plan;
    const pagesN = Math.max(1, Math.ceil(columns.length / cols));
    const rowH = fs * 1.45, indent = fs * 1.7, colW = (aw - gap * (cols - 1)) / cols;
    // chart section: split into poster pages (one branch per page, each says where it continues from)
    const lw = paper.h, lh = paper.w; // landscape
    const caw = lw - 2 * M, cah = lh - M - HEAD - M - FOOT;
    const posters = [];
    const idxPage = job.chart ? 1 : 0; // index page before the posters
    if (job.chart && job.chart.people.length) {
        const sub = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createGraph"])(job.chart.people.map((p)=>({
                ...p
            })));
        const byId = Object.fromEntries(job.chart.people.map((p)=>[
                p.id,
                p
            ]));
        const who = (id)=>can(id) ? nm(byId[id]) : "🔒";
        for (const limit of [
            40,
            30,
            22,
            16
        ]){
            const pages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$posterPlan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["planPosterPages"])(sub, limit);
            const abs = (i)=>pagesN + 1 + i + 1; // PDF page number of poster i
            const built = pages.map((pg)=>{
                const inPage = new Set(pg.ids);
                const keep = (v)=>v && inPage.has(v) ? v : null;
                // references leaving the page are cut, otherwise the page root would not count as a root
                const g2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createGraph"])(pg.ids.map((id)=>({
                        ...byId[id],
                        father_id: keep(byId[id].father_id),
                        mother_id: keep(byId[id].mother_id),
                        spouse_id: keep(byId[id].spouse_id),
                        more_spouse_ids: (byId[id].more_spouse_ids || []).filter((x)=>inPage.has(x))
                    })));
                const best = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$poster$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bestLayout"])(g2, caw, cah);
                return {
                    page: pg,
                    layout: best
                };
            });
            const fits = built.every(({ layout })=>Math.min(caw / (layout.W + 2 * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$poster$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["POSTER_PAD"]), cah / (layout.H + 46 + 120)) >= MIN_SCALE);
            if (!fits && limit !== 16) continue;
            posters.length = 0;
            for (const { page: pg, layout } of built){
                const chips = Object.fromEntries(Object.entries(pg.cuts).map(([id, to])=>[
                        id,
                        `→ पृ. ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(abs(to))}`
                    ]));
                const banner = pg.from ? `↳ ${who(pg.from.id)} बाट निरन्तर · पृ. ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(abs(pg.from.page))} मा` : undefined;
                const svg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$poster$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["posterSvg"])(layout, can, nm, job.chart.photos, {
                    bare: true,
                    genOffset: job.firstLvl + pg.depth,
                    chips,
                    banner
                });
                const img = await svgImage(svg);
                const fit = Math.min(caw / img.width, cah / img.height, 0.5);
                posters.push({
                    page: pg,
                    img,
                    w: img.width * fit,
                    h: img.height * fit,
                    s: fit,
                    name: pg.root ? who(pg.root) : "अन्य परिवार",
                    count: pg.ids.length
                });
            }
            break;
        }
    }
    const chartN = posters.length ? posters.length + idxPage : 0;
    const total = pagesN + chartN;
    const { jsPDF } = await __turbopack_context__.A("[project]/node_modules/jspdf/dist/jspdf.es.min.js [app-client] (ecmascript, async loader)");
    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: job.paper,
        compress: true
    });
    pdf.setProperties({
        title: `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"]} — ${job.title}`,
        subject: job.sub,
        author: job.stamp.who,
        keywords: `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"]}, ${job.stamp.id}`,
        creator: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"]
    });
    const out = [];
    let pageNo = 0;
    const addPage = (x, lab, landscape)=>{
        if (pageNo > 0) pdf.addPage(job.paper, landscape ? "landscape" : "portrait");
        pdf.addImage(x.cv.toDataURL("image/jpeg", 0.9), "JPEG", 0, 0, x.pw, x.ph);
        out.push({
            url: "",
            thumb: shrink(x.cv),
            w: x.pw,
            h: x.ph,
            label: lab
        });
        pageNo++;
    };
    // first page orientation: portrait already set by constructor
    const where = new Map(); // row index -> column index
    columns.forEach((col, ci)=>col.forEach((l)=>l.kind === "row" && where.set(l.i, ci)));
    for(let pg = 0; pg < pagesN; pg++){
        const x = newCanvas(paper.w, paper.h, paper.dpi);
        const box = frame(x, job, pg + 1, total, "झरना ढाँचा");
        const { c, mm } = x;
        const pos = new Map(); // "r<i>" / "c<col>:<parent>"
        columns.slice(pg * cols, pg * cols + cols).forEach((col, k)=>{
            const ci = pg * cols + k;
            const cx = box.x + k * (colW + gap);
            col.forEach((l, slot)=>pos.set(l.kind === "row" ? `r${l.i}` : `c${ci}:${l.parent}`, {
                    x: cx,
                    y: box.y + slot * rowH
                }));
        });
        // connectors
        c.strokeStyle = "#9AA9AB";
        c.lineWidth = mm(0.25);
        columns.slice(pg * cols, pg * cols + cols).forEach((col, k)=>{
            const ci = pg * cols + k;
            for (const l of col){
                if (l.kind !== "row") continue;
                const r = rows[l.i];
                if (r.parent == null || r.lvl === 0) continue;
                const me = pos.get(`r${l.i}`);
                const src = where.get(r.parent) === ci ? pos.get(`r${r.parent}`) : pos.get(`c${ci}:${r.parent}`);
                if (!src) continue;
                const px0 = me.x + (r.lvl - 1) * indent + fs * 0.62;
                const cy = me.y + rowH / 2;
                c.beginPath();
                c.moveTo(mm(px0), mm(src.y + rowH / 2 + fs * 0.35));
                c.lineTo(mm(px0), mm(cy));
                c.lineTo(mm(me.x + r.lvl * indent + fs * 0.3), mm(cy));
                c.stroke();
            }
        });
        // lines
        columns.slice(pg * cols, pg * cols + cols).forEach((col, k)=>{
            const ci = pg * cols + k;
            for (const l of col){
                c.textBaseline = "middle";
                if (l.kind === "ctx") {
                    const at = pos.get(`c${ci}:${l.parent}`);
                    const pr = rows[l.parent], pc = where.get(l.parent) ?? 0;
                    const pgIdx = Math.floor(pc / cols) + 1, colIdx = pc % cols + 1;
                    const nmv = labels[l.parent].name;
                    c.fillStyle = "#E7F1F2";
                    c.fillRect(mm(at.x + pr.lvl * indent), mm(at.y + rowH * 0.1), mm(colW - pr.lvl * indent), mm(rowH * 0.8));
                    c.fillStyle = "#1F6F78";
                    c.font = `italic 600 ${mm(fs * 0.82)}px ${F}`;
                    c.fillText(`↳ ${nmv.length > 24 ? nmv.slice(0, 23) + "…" : nmv} · पृ. ${pgIdx} स्तं. ${colIdx} बाट निरन्तर`, mm(at.x + pr.lvl * indent + fs * 0.3), mm(at.y + rowH / 2));
                    // dot where the connector starts
                    c.fillStyle = "#9AA9AB";
                    c.beginPath();
                    c.arc(mm(at.x + pr.lvl * indent + fs * 0.62), mm(at.y + rowH / 2 + fs * 0.35), mm(0.35), 0, Math.PI * 2);
                    c.fill();
                    continue;
                }
                const r = rows[l.i], lab = labels[l.i], me = pos.get(`r${l.i}`);
                const xx = me.x + r.lvl * indent, cy = me.y + rowH / 2;
                c.fillStyle = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GEN"][(r.lvl + job.firstLvl) % __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GEN"].length];
                c.fillRect(mm(xx), mm(me.y + rowH * 0.12), mm(fs * 0.16), mm(rowH * 0.76));
                c.fillStyle = r.p.gender === "M" ? "#4A78A8" : r.p.gender === "F" ? "#C0587A" : "#7A8C8F";
                c.beginPath();
                c.arc(mm(xx + fs * 0.62), mm(cy), mm(fs * 0.3), 0, Math.PI * 2);
                c.fill();
                let tx = xx + fs * 1.1;
                c.fillStyle = r.p.is_living ? "#1B2A2F" : "#47565A";
                c.font = `600 ${mm(fs)}px ${F}`;
                c.fillText(lab.name, mm(tx), mm(cy));
                tx += c.measureText(lab.name).width / mm(1) + fs * 0.5;
                if (lab.life) {
                    c.fillStyle = "#5C6C70";
                    c.font = `${mm(fs * 0.85)}px ${F}`;
                    c.fillText(lab.life, mm(tx), mm(cy));
                    tx += c.measureText(lab.life).width / mm(1) + fs * 0.6;
                }
                if (lab.sp) {
                    c.fillStyle = "#8A4A63";
                    c.font = `${mm(fs * 0.92)}px ${F}`;
                    c.fillText("⚭ " + lab.sp, mm(tx), mm(cy));
                }
            }
        });
        addPage(x, `झरना ${pg + 1}`, false);
    }
    if (posters.length) {
        // index page
        const xi = newCanvas(lw, lh, paper.dpi);
        const bi = frame(xi, job, pagesN + 1, total, "चार्ट सूची");
        {
            const { c, mm } = xi;
            c.textBaseline = "alphabetic";
            c.textAlign = "left";
            c.fillStyle = "#1F6F78";
            c.font = `600 ${mm(4)}px ${F}`;
            c.fillText(posters.length === 1 ? "चार्ट अर्को पृष्ठमा छ।" : `चार्ट ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(posters.length)} पृष्ठमा बाँडिएको छ — हरेक पृष्ठ एउटा शाखा हो र माथि "कहाँबाट निरन्तर" लेखिएको छ।`, mm(bi.x), mm(bi.y + 4));
            const rowH = 6.2, perCol = Math.max(1, Math.floor((bi.h - 12) / rowH)), colW = bi.w / Math.ceil(posters.length / perCol);
            posters.forEach((pp, i)=>{
                const col = Math.floor(i / perCol), row = i % perCol;
                const xx = bi.x + col * colW, yy = bi.y + 14 + row * rowH;
                c.fillStyle = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$poster$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PGEN"][(pp.page.depth + job.firstLvl) % __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$poster$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PGEN"].length];
                c.beginPath();
                c.arc(mm(xx + 1.6), mm(yy - 1.2), mm(1.4), 0, Math.PI * 2);
                c.fill();
                c.fillStyle = "#1B2A2F";
                c.font = `600 ${mm(3.5)}px ${F}`;
                const label = `पृ. ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(pagesN + 1 + i + 1)}  ${pp.name.length > 22 ? pp.name.slice(0, 21) + "…" : pp.name} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(pp.count)} जना`;
                c.fillText(label, mm(xx + 5), mm(yy));
                if (pp.page.from) {
                    c.fillStyle = "#5C6C70";
                    c.font = `${mm(3)}px ${F}`;
                    c.fillText(`(पृ. ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(pagesN + 1 + pp.page.from.page + 1)} बाट)`, mm(xx + 5 + colW * 0.62), mm(yy));
                }
            });
        }
        addPage(xi, "चार्ट सूची", true);
        posters.forEach((pp, i)=>{
            const x = newCanvas(lw, lh, paper.dpi);
            const box = frame(x, job, pagesN + idxPage + i + 1, total, `चार्ट · ${pp.name}`);
            const { c, mm } = x;
            c.fillStyle = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$poster$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["POSTER_BG"];
            c.fillRect(mm(box.x), mm(box.y), mm(box.w), mm(box.h));
            c.imageSmoothingQuality = "high";
            c.drawImage(pp.img, mm(box.x + (box.w - pp.w) / 2), mm(box.y + (box.h - pp.h) / 2), mm(pp.w), mm(pp.h));
            addPage(x, `चार्ट ${i + 1}`, true);
        });
    }
    return {
        blob: pdf.output("blob"),
        pages: out,
        cascadePages: pagesN,
        chartPages: chartN
    };
}
async function branchPrint(g, rootId, w, paper, stamp, loadPh) {
    const sub = branchSubset(g, rootId);
    const rows = cascadeRows(g, rootId);
    const photos = await loadPh(sub.people);
    const root = g.byId[rootId];
    return renderPrint({
        rows,
        can: w.can,
        nm: w.nm,
        paper,
        title: `${w.can(rootId) ? w.nm(root) : "शाखा"} को शाखा`,
        sub: `${sub.levels} पुस्ता · ${sub.shown} जना · ${paper.toUpperCase()}`,
        // the branch head's real generation number (admin anchors) when known, else his depth in this chart
        firstLvl: (()=>{
            const n = g.genOf(rootId);
            return n !== undefined && n >= 1 ? n - 1 : sub.from;
        })(),
        stamp,
        chart: {
            people: sub.people,
            photos
        }
    });
}
async function allPrint(g, w, paper, stamp, loadPh) {
    const rows = allRows(g);
    const vis = g.people.filter((p)=>w.can(p.id));
    return renderPrint({
        rows,
        can: w.can,
        nm: w.nm,
        paper,
        title: "पूर्ण वंशावली",
        sub: `${vis.length} जना · ${paper.toUpperCase()}`,
        firstLvl: 0,
        stamp,
        chart: {
            people: vis,
            photos: loadPh ? await loadPh(vis) : {}
        }
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/bs.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AD_MAX_YEAR",
    ()=>AD_MAX_YEAR,
    "AD_MIN_YEAR",
    ()=>AD_MIN_YEAR,
    "WEEKDAYS_NE",
    ()=>WEEKDAYS_NE,
    "adToBsPartial",
    ()=>adToBsPartial,
    "adToBsStr",
    ()=>adToBsStr,
    "ageLabel",
    ()=>ageLabel,
    "ageText",
    ()=>ageText,
    "ageYMD",
    ()=>ageYMD,
    "bsToAdPartial",
    ()=>bsToAdPartial,
    "bsToAdStr",
    ()=>bsToAdStr,
    "dateProof",
    ()=>dateProof,
    "daysUntilBs",
    ()=>daysUntilBs,
    "deceasedLine",
    ()=>deceasedLine,
    "neDate",
    ()=>neDate,
    "neTime",
    ()=>neTime,
    "todayBs",
    ()=>todayBs
]);
// Bikram Sambat helpers: AD → BS conversion (so dates can be typed in either calendar) and display in Nepali.
// Everything is stored and shown in BS; AD is only an input convenience.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$sbmdkl$2f$nepali$2d$date$2d$converter$2f$dist$2f40$sbmdkl$2f$nepali$2d$date$2d$converter$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@sbmdkl/nepali-date-converter/dist/@sbmdkl/nepali-date-converter.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
const AD_MIN_YEAR = 1924;
const AD_MAX_YEAR = 2042;
const z = (n)=>String(n).padStart(2, "0");
function adToBsStr(ad) {
    const [y, m, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(ad).split("-").map((x)=>parseInt(x, 10));
    if (!y || !m || !d || y < AD_MIN_YEAR || y > AD_MAX_YEAR) return null;
    try {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$sbmdkl$2f$nepali$2d$date$2d$converter$2f$dist$2f40$sbmdkl$2f$nepali$2d$date$2d$converter$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adToBs"])(`${y}-${z(m)}-${z(d)}`);
    } catch  {
        return null;
    }
}
function bsToAdStr(bs) {
    const [y, m, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(bs).split("-").map((x)=>parseInt(x, 10));
    if (!y || !m || !d) return null;
    try {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$sbmdkl$2f$nepali$2d$date$2d$converter$2f$dist$2f40$sbmdkl$2f$nepali$2d$date$2d$converter$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bsToAd"])(`${y}-${z(m)}-${z(d)}`);
    } catch  {
        return null;
    }
}
function bsToAdPartial(bs) {
    const [y, m, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(bs).split("-").map((x)=>parseInt(x, 10) || 0);
    if (!y) return "";
    if (m && d) return bsToAdStr(bs) || "";
    const ad = bsToAdStr(m ? `${y}-${z(m)}-15` : `${y}-04-01`); // mid-month / Shrawan 1 (mid-July)
    if (!ad) return "";
    const [ay, am] = ad.split("-");
    return m ? `${ay}-${am}-00` : `${ay}-00-00`;
}
function adToBsPartial(ad) {
    const [y, m, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(ad).split("-").map((x)=>parseInt(x, 10) || 0);
    if (!y || y < AD_MIN_YEAR || y > AD_MAX_YEAR || m > 12) return null;
    if (m && d) return adToBsStr(`${y}-${z(m)}-${z(d)}`);
    const bs = adToBsStr(m ? `${y}-${z(m)}-15` : `${y}-07-01`);
    if (!bs) return null;
    const [by, bm] = bs.split("-");
    return m ? `${by}-${bm}-00` : `${by}-00-00`;
}
function todayBs(now = new Date()) {
    const s = adToBsStr(`${now.getFullYear()}-${z(now.getMonth() + 1)}-${z(now.getDate())}`);
    return s ? s.split("-").map(Number) : null;
}
function neDate(s) {
    if (!s) return "";
    const [y, m, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(s).split("-").map((x)=>parseInt(x, 10) || 0);
    if (!y) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(s);
    return [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(y),
        m >= 1 && m <= 12 ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONTHS_NE"][m - 1] : "",
        m && d ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(d) : ""
    ].filter(Boolean).join(" ");
}
const WEEKDAYS_NE = [
    "आइतबार",
    "सोमबार",
    "मङ्गलबार",
    "बुधबार",
    "बिहीबार",
    "शुक्रबार",
    "शनिबार"
];
function daysUntilBs(stored, now = new Date()) {
    const [, m, d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(stored || "").split("-").map((x)=>parseInt(x, 10) || 0);
    const t = todayBs(now);
    if (!t || !m || !d) return null;
    for (const yy of [
        t[0],
        t[0] + 1
    ]){
        const ad = bsToAdStr(`${yy}-${z(m)}-${z(d)}`);
        if (!ad) continue;
        const [ay, am, ad2] = ad.split("-").map(Number);
        const diff = Math.round((new Date(ay, am - 1, ad2).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 864e5);
        if (diff >= 0) return diff;
    }
    return null;
}
/** Days in a BS month (from the conversion tables), or null outside them. */ function bsMonthDays(y, m) {
    const a = bsToAdStr(`${y}-${z(m)}-01`);
    const b = m === 12 ? bsToAdStr(`${y + 1}-01-01`) : bsToAdStr(`${y}-${z(m + 1)}-01`);
    if (!a || !b) return null;
    return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
}
function ageYMD(birth, end, now = new Date()) {
    const p = (x)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(x || "").split("-").map((v)=>parseInt(v, 10) || 0);
    const [by, bm, bd] = p(birth);
    if (!by || !bm || !bd) return null;
    const e = end ? p(end) : todayBs(now);
    if (!e || !e[0] || !e[1] || !e[2]) return null;
    let [y, m, d] = [
        e[0] - by,
        e[1] - bm,
        e[2] - bd
    ];
    if (d < 0) {
        m--;
        const pm = e[1] === 1 ? 12 : e[1] - 1;
        d += bsMonthDays(pm === 12 && e[1] === 1 ? e[0] - 1 : e[0], pm) ?? 30;
    }
    if (m < 0) {
        y--;
        m += 12;
    }
    return y < 0 ? null : {
        y,
        m,
        d
    };
}
function ageText(a) {
    return [
        a.y ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(a.y)} वर्ष` : "",
        a.m ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(a.m)} महिना` : "",
        a.d ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(a.d)} दिन` : ""
    ].filter(Boolean).join(" ") || "० दिन";
}
function neTime(t) {
    const m = /^(\d{2}):(\d{2})$/.exec(t || "");
    if (!m) return "";
    const h = +m[1];
    const part = h < 4 ? "राति" : h < 12 ? "बिहान" : h < 16 ? "दिउँसो" : h < 20 ? "साँझ" : "राति";
    return `${part} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(h % 12 || 12)}:${m[2].replace(/\d/g, (c)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(c))} बजे`;
}
function dateProof(date, exact) {
    const t = neDate(date);
    return t ? `${t} ${exact ? "✔" : "(अनुमानित)"}` : "";
}
function ageLabel(p, now = new Date()) {
    const living = p.is_living !== false;
    if (p.birth_exact && (living || p.death_exact)) {
        const a = ageYMD(p.birth_bs, living ? null : p.death_bs, now);
        if (a) return ageText(a);
    }
    const y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ageN"])(p.birth_bs, living ? null : p.death_bs, now);
    return y == null ? "" : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(y)} वर्ष`;
}
function deceasedLine(p, now = new Date()) {
    if (p.is_living !== false) return "";
    const atDeath = (()=>{
        if (!p.birth_bs || !p.death_bs) return "";
        if (p.birth_exact && p.death_exact) {
            const a = ageYMD(p.birth_bs, p.death_bs, now);
            if (a) return ageText(a);
        }
        const y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ageN"])(p.birth_bs, p.death_bs, now);
        return y == null ? "" : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(y)} वर्ष`;
    })();
    const ago = (()=>{
        if (!p.death_bs) return "";
        if (p.death_exact) {
            const a = ageYMD(p.death_bs, null, now);
            if (a) return `${ageText(a)} अगाडि`;
        }
        const d = parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(p.death_bs).slice(0, 4), 10);
        const y = d ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bsYear"])(now) - d : NaN;
        return y > 0 ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(y)} वर्ष अगाडि` : y === 0 ? "यसै वर्ष" : "";
    })();
    return [
        atDeath,
        ago && `(${ago})`
    ].filter(Boolean).join(" ");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/chartGoto.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// One-shot hand-off: a profile asks the chart to open on a person; the chart picks it up when it mounts.
__turbopack_context__.s([
    "chartGoto",
    ()=>chartGoto
]);
const chartGoto = {
    id: null
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/completeness.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Profile completeness and the "वाइल्ड कार्ड" queue: which facts are still missing, and whom to ask about first.
// Pure (no React / no network). Only fields a member may suggest through submit_wildcard are counted.
__turbopack_context__.s([
    "WLABEL",
    ()=>WLABEL,
    "applicable",
    ()=>applicable,
    "bsYearNow",
    ()=>bsYearNow,
    "circles",
    ()=>circles,
    "completeness",
    ()=>completeness,
    "familyOf",
    ()=>familyOf,
    "gapsOf",
    ()=>gapsOf,
    "groupCompleteness",
    ()=>groupCompleteness,
    "wildcardQueue",
    ()=>wildcardQueue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$descendants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/descendants.ts [app-client] (ecmascript)");
;
const WLABEL = {
    birth_bs: "जन्म मिति (वर्ष मात्र भए पनि)",
    death_bs: "मृत्यु मिति (वर्ष मात्र भए पनि)",
    birth_place: "जन्मस्थान",
    education: "शिक्षा",
    occupation: "पेशा",
    address: "हालको ठेगाना (टोल/नगर, जिल्ला)"
};
const ORDER = [
    "birth_bs",
    "death_bs",
    "birth_place",
    "address",
    "occupation",
    "education"
];
function bsYearNow(now = new Date()) {
    const y = now.getFullYear();
    return y + (now >= new Date(y, 3, 14) ? 57 : 56);
}
const filled = (p, f)=>String(p[f] ?? "").trim() !== "";
const birthYear = (p)=>/^\d{4}/.test(p.birth_bs || "") ? Number(p.birth_bs.slice(0, 4)) : 0;
const isMinor = (p, nowBs)=>p.is_living !== false && birthYear(p) > 0 && birthYear(p) >= nowBs - 18;
function applicable(p, nowBs = bsYearNow()) {
    const out = [
        "birth_bs",
        "birth_place"
    ];
    if (p.is_living !== false) out.push("address");
    if (p.is_living === false) out.push("death_bs");
    if (p.is_living === false || birthYear(p) > 0 && !isMinor(p, nowBs)) out.push("occupation", "education");
    return out;
}
const askable = (p)=>!p.hidden && !p.is_locked && !p.name_only;
function gapsOf(p, nowBs = bsYearNow()) {
    if (!askable(p)) return [];
    const locked = p.locked_fields || [];
    return applicable(p, nowBs).filter((f)=>!filled(p, f) && !locked.includes(f));
}
function completeness(p, nowBs = bsYearNow()) {
    if (!askable(p)) return null;
    const locked = p.locked_fields || [];
    const fs = applicable(p, nowBs).filter((f)=>!locked.includes(f));
    if (!fs.length) return null;
    const done = fs.filter((f)=>filled(p, f)).length;
    return {
        pct: Math.round(done / fs.length * 100),
        done,
        total: fs.length
    };
}
function groupCompleteness(people, ids, nowBs = bsYearNow()) {
    let done = 0, total = 0;
    for (const p of people){
        if (ids && !ids.has(p.id)) continue;
        const c = completeness(p, nowBs);
        if (c) {
            done += c.done;
            total += c.total;
        }
    }
    return {
        pct: total ? Math.round(done / total * 100) : 100,
        done,
        total
    };
}
function circles(g, meId) {
    const family = new Set(), branch = new Set();
    const me = meId ? g.byId[meId] : undefined;
    if (!me) return {
        family,
        branch
    };
    family.add(me.id);
    [
        me.father_id,
        me.mother_id
    ].forEach((x)=>x && family.add(x));
    g.spousesOf(me).forEach((x)=>family.add(x));
    g.kidsOf(me).forEach((x)=>family.add(x.id));
    g.sibsOf(me).forEach((x)=>family.add(x.id));
    g.branchOf([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$descendants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["descendantsRoot"])(g, me).id
    ]).forEach((x)=>branch.add(x));
    return {
        family,
        branch
    };
}
function familyOf(g, id) {
    const out = new Set();
    const p = g.byId[id];
    if (!p) return out;
    out.add(id);
    [
        p.father_id,
        p.mother_id
    ].forEach((x)=>x && g.byId[x] && out.add(x));
    g.spousesOf(p).forEach((x)=>out.add(x));
    g.kidsOf(p).forEach((x)=>out.add(x.id));
    g.sibsOf(p).forEach((x)=>out.add(x.id));
    return out;
}
function wildcardQueue(g, meId, skipped = new Set(), nowBs = bsYearNow(), /** profile mode: only this person (asked first) and their immediate family */ focus) {
    const only = focus ? familyOf(g, focus) : null;
    const { family, branch } = circles(g, meId);
    const rank = (c)=>c === "family" ? 0 : c === "branch" ? 1 : 2;
    const out = [];
    for (const p of Object.values(g.byId)){
        if (only && !only.has(p.id)) continue;
        const circle = family.has(p.id) ? "family" : branch.has(p.id) ? "branch" : "other";
        for (const f of gapsOf(p, nowBs))if (!skipped.has(`${p.id}:${f}`)) out.push({
            personId: p.id,
            field: f,
            circle
        });
    }
    return out.sort((a, b)=>(focus ? Number(b.personId === focus) - Number(a.personId === focus) : 0) || rank(a.circle) - rank(b.circle) || ORDER.indexOf(a.field) - ORDER.indexOf(b.field) || g.byId[a.personId].name.localeCompare(g.byId[b.personId].name, "ne"));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/dateEdit.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Editing helpers for the one-box date input ("YYYY-MM-DD", Latin digits in, Nepali digits shown by the component).
/** digits → "YYYY", "YYYY-MM" or "YYYY-MM-DD"; a month/day that can only be one digit long gets its leading 0. */ __turbopack_context__.s([
    "fmtDate",
    ()=>fmtDate,
    "reflowDate",
    ()=>reflowDate
]);
function fmtDate(digits) {
    const y = digits.slice(0, 4);
    let rest = digits.slice(4);
    let m = "";
    let d = "";
    if (rest) {
        if (+rest[0] > 1) rest = "0" + rest;
        m = rest.slice(0, 2);
        rest = rest.slice(2);
    }
    if (rest) {
        if (+rest[0] > 3) rest = "0" + rest;
        d = rest.slice(0, 2);
    }
    return [
        y,
        m,
        d
    ].filter((x, i)=>x || i === 0).join("-");
}
function reflowDate(raw, grow) {
    const clean = raw.replace(/[^\d-]/g, "");
    if (!clean.includes("-")) return fmtDate(clean.slice(0, 8));
    const parts = clean.split("-");
    const y = parts[0].slice(0, 4);
    let m = parts[1] || "";
    let d = parts[2] || "";
    if (parts[0].length > 4) m = parts[0].slice(4) + m;
    if (m.length > 2) {
        d = m.slice(2) + d;
        m = m.slice(0, 2);
    }
    d = d.slice(0, 2);
    if (grow && m.length === 1 && +m > 1 && parts.length === 2) m = "0" + m;
    if (grow && d.length === 1 && +d > 3 && parts.length === 3) d = "0" + d;
    let out = y;
    if (parts.length > 1 || m) out += "-" + m;
    if (parts.length > 2 || d) out += "-" + d;
    return out;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/decode.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Decodes an image Blob into a square data URL (centre crop, like the chart's `object-fit: cover`).
//
// createImageBitmap() cannot decode SVG (Chrome throws InvalidStateError) and the site's default avatars
// (male.svg / female.svg in the `site-assets` bucket) are SVG, so they must go through an <img> element.
// The old code silently fell back to the built-in avatar when this failed, which is why downloads showed
// the old avatar while the chart showed the uploaded one.
__turbopack_context__.s([
    "blobToSquare",
    ()=>blobToSquare
]);
async function decodeBlob(blob) {
    if (blob.type !== "image/svg+xml") {
        try {
            const bmp = await createImageBitmap(blob);
            return {
                img: bmp,
                w: bmp.width,
                h: bmp.height,
                done: ()=>bmp.close()
            };
        } catch  {
        // fall through to <img>
        }
    }
    // a server may label an SVG as text/plain or octet-stream; <img> only accepts it as image/svg+xml
    const typed = /^image\//.test(blob.type) ? blob : new Blob([
        blob
    ], {
        type: "image/svg+xml"
    });
    const url = URL.createObjectURL(typed);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    try {
        await img.decode();
    } catch (e) {
        URL.revokeObjectURL(url);
        throw e;
    }
    // an SVG with only a viewBox may report 0 in some browsers
    return {
        img,
        w: img.naturalWidth || 512,
        h: img.naturalHeight || 512,
        done: ()=>URL.revokeObjectURL(url)
    };
}
async function blobToSquare(blob, size, opts = {}) {
    const { img, w, h, done } = await decodeBlob(blob);
    try {
        const cv = document.createElement("canvas");
        cv.width = cv.height = size;
        const c = cv.getContext("2d");
        if (!c) return "";
        if (!opts.png) {
            c.fillStyle = opts.bg || "#fff";
            c.fillRect(0, 0, size, size);
        }
        const m = Math.min(w, h);
        c.drawImage(img, (w - m) / 2, (h - m) / 2, m, m, 0, 0, size, size);
        return opts.png ? cv.toDataURL("image/png") : cv.toDataURL("image/jpeg", 0.82);
    } finally{
        done();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/descendants.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "descendantsRoot",
    ()=>descendantsRoot,
    "descendantsSvg",
    ()=>descendantsSvg,
    "familyOrder",
    ()=>familyOrder,
    "parentSlot",
    ()=>parentSlot,
    "sortKids",
    ()=>sortKids
]);
// "वंश-विस्तार": every descendant of the grandfather (the father's father; the father, or the person themself when
// the record stops earlier), drawn as an SVG on light warm paper with curved wooden branches, leaves, generation
// bands and a faint mandala behind the root. The path from the root to the viewer is lit in saffron.
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$face$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/face.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
const SLOT = 108; // width of one person
const R = 29; // medallion radius
const ROW = 168; // generation pitch
const TOP = 134;
const FONT = 'font-family="Noto Serif Devanagari, Tiro Devanagari Hindi, serif"';
const esc = (s)=>s.replace(/[&<>"']/g, (c)=>({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
const cut = (s, n)=>Array.from(s).length > n ? Array.from(s).slice(0, n - 1).join("") + "…" : s;
function descendantsRoot(g, p) {
    const f = p.father_id ? g.byId[p.father_id] : undefined;
    const gf = f?.father_id ? g.byId[f.father_id] : undefined;
    return gf || f || p;
}
function familyOrder(p, spouses) {
    if (spouses.length < 2) return [
        p,
        ...spouses
    ];
    const l = Math.floor(spouses.length / 2);
    return [
        ...spouses.slice(0, l),
        p,
        ...spouses.slice(l)
    ];
}
function parentSlot(p, order, kid) {
    if (order.length < 3) return null;
    const other = kid.father_id === p.id ? kid.mother_id : kid.father_id;
    const i = order.findIndex((o)=>o.id === other);
    return i < 0 ? order.indexOf(p) : i;
}
function sortKids(p, order, kids) {
    if (order.length < 3) return kids;
    return [
        ...kids
    ].sort((a, b)=>parentSlot(p, order, a) - parentSlot(p, order, b));
}
function descendantsSvg(g, me, o = {}) {
    const nm = (x)=>o.nm ? o.nm(x) : x.name;
    const root = descendantsRoot(g, me);
    const seen = new Set();
    let count = 0;
    let maxDepth = 0;
    const build = (p, depth)=>{
        seen.add(p.id);
        const spouses = g.spousesOf(p).map((id)=>g.byId[id]).filter((s)=>!!s && !seen.has(s.id));
        spouses.forEach((s)=>seen.add(s.id));
        count += 1 + spouses.length;
        maxDepth = Math.max(maxDepth, depth);
        const order = familyOrder(p, spouses);
        const kids = depth > 12 ? [] : sortKids(p, order, g.kidsOf(p).filter((k)=>!seen.has(k.id)).sort(g.byBirth)).map((k)=>build(k, depth + 1));
        const own = (1 + spouses.length) * SLOT;
        const w = Math.max(own, kids.reduce((s, k)=>s + k.w, 0));
        return {
            p,
            spouses,
            order,
            kids,
            depth,
            w,
            x: 0,
            y: TOP + depth * ROW,
            lit: false
        };
    };
    const tree = build(root, 0);
    // light the road from the root down to the viewer
    const mark = (u)=>{
        const hit = u.p.id === me.id || u.spouses.some((s)=>s.id === me.id);
        const below = u.kids.map(mark).some(Boolean);
        u.lit = hit || below;
        return u.lit;
    };
    mark(tree);
    const place = (u, left)=>{
        u.x = left + u.w / 2;
        let c = left + (u.w - u.kids.reduce((s, k)=>s + k.w, 0)) / 2;
        u.kids.forEach((k)=>{
            place(k, c);
            c += k.w;
        });
    };
    place(tree, 0);
    const PAD = 70;
    const width = Math.max(tree.w + PAD * 2, 520);
    const gens = maxDepth + 1;
    const height = TOP + maxDepth * ROW + 150;
    const sx = (width - tree.w) / 2;
    const X = (u)=>u.x + sx;
    // ---- background: warm paper with soft colour washes, generation bands, a faint mandala behind the root, corner ornaments
    const cx0 = X(tree);
    let bg = `<rect width="${width}" height="${height}" fill="url(#dpaper)"/>` + `<rect width="${width}" height="${height}" fill="url(#dwash1)"/><rect width="${width}" height="${height}" fill="url(#dwash2)"/><rect width="${width}" height="${height}" fill="url(#dwash3)"/>` + `<rect width="${width}" height="${height}" fill="url(#dgrain)"/>`;
    for(let d = 0; d < gens; d++){
        const y = TOP + d * ROW - ROW / 2 + 18;
        if (d % 2 === 0) bg += `<rect x="0" y="${y}" width="${width}" height="${ROW}" fill="#6f8f4f" opacity=".075"/>`;
        bg += `<rect x="16" y="${y + 12}" width="98" height="24" rx="12" fill="#fffdf8" stroke="#c9a45c" stroke-width="1"/>`;
        bg += `<text x="65" y="${y + 29}" text-anchor="middle" font-size="12.5" fill="#7d5a1e" ${FONT}>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(d + 1)} औँ पुस्ता</text>`;
    }
    // mandala: concentric rings and petals
    const petals = Array.from({
        length: 16
    }, (_, i)=>`<ellipse cx="0" cy="-86" rx="13" ry="42" transform="rotate(${i * 22.5})"/>`).join("");
    const petals2 = Array.from({
        length: 8
    }, (_, i)=>`<ellipse cx="0" cy="-150" rx="20" ry="52" transform="rotate(${i * 45 + 22.5})"/>`).join("");
    bg += `<g transform="translate(${cx0} ${TOP + 10})" fill="#c9a45c" fill-opacity=".05" stroke="#b58a42" stroke-width="1.1" opacity=".3">` + `<circle r="214" fill="none"/><circle r="196" fill="none" stroke-dasharray="2 7"/><circle r="120" fill="none"/>${petals}${petals2}</g>`;
    // frame with corner ornaments
    bg += `<rect x="8" y="8" width="${width - 16}" height="${height - 16}" rx="20" fill="none" stroke="#b58a42" stroke-width="1.8" opacity=".85"/>`;
    bg += `<rect x="16" y="16" width="${width - 32}" height="${height - 32}" rx="15" fill="none" stroke="#b58a42" stroke-width=".7" opacity=".5"/>`;
    const corner = (x, y, sx, sy)=>`<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="#b58a42" stroke-linecap="round" opacity=".8">` + `<path d="M0 46 C0 20 20 0 46 0" stroke-width="1.6"/><path d="M0 30 C0 14 14 0 30 0" stroke-width="1"/>` + `<path d="M12 12 q14 -2 20 -14 q-14 -1 -20 14z" fill="#7f9a5a" stroke="none" opacity=".8"/><circle cx="8" cy="8" r="3" fill="#c9a45c" stroke="none"/></g>`;
    bg += corner(10, 10, 1, 1) + corner(width - 10, 10, -1, 1) + corner(10, height - 10, 1, -1) + corner(width - 10, height - 10, -1, -1);
    // ---- branches (curved Béziers, wooden) first, so the medallions sit on top
    let shadow = "";
    let branches = "";
    let glow = "";
    let leaves = "";
    const leaf = (x, y, side, size, fill, op)=>`<path d="M${x} ${y} q${side * size * 0.75} ${-size * 0.3} ${side * size} ${-size} q${-side * size * 0.85} ${size * 0.05} ${-side * size} ${size}z" fill="${fill}" opacity="${op}"/>`;
    const rowXs = (u)=>{
        const left = X(u) - u.order.length * SLOT / 2 + SLOT / 2;
        return u.order.map((_, i)=>left + i * SLOT);
    };
    const walk = (u)=>{
        const y1 = u.y + R + 4;
        const pxs = rowXs(u);
        u.kids.forEach((k)=>{
            const si = parentSlot(u.p, u.order, k.p);
            const x1 = si === null ? X(u) : pxs[si];
            const x2 = rowXs(k)[k.order.indexOf(k.p)]; // the branch meets the child by blood, never the in-law beside them
            const y2 = k.y - R - 6;
            const d = `M${x1} ${y1} C${x1} ${y1 + (y2 - y1) * 0.62}, ${x2} ${y1 + (y2 - y1) * 0.38}, ${x2} ${y2}`;
            const w = Math.max(2, 5.4 - u.depth * 0.8);
            shadow += `<path d="${d}" stroke="#4a361d" stroke-opacity=".16" stroke-width="${w + 1.5}" fill="none" stroke-linecap="round" transform="translate(1.5 2.5)"/>`;
            if (k.lit) {
                glow += `<path d="${d}" stroke="#f6c75e" stroke-width="${w + 9}" opacity=".4" fill="none" stroke-linecap="round"/>`;
                branches += `<path d="${d}" stroke="#d98a1e" stroke-width="${w + 1.4}" fill="none" stroke-linecap="round"/>`;
                branches += `<path d="${d}" stroke="#ffe29a" stroke-width="${Math.max(1, w * 0.3)}" fill="none" stroke-linecap="round" opacity=".8" transform="translate(-.8 -.5)"/>`;
            } else {
                branches += `<path d="${d}" stroke="#7a5a31" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
                branches += `<path d="${d}" stroke="#b9935e" stroke-width="${Math.max(0.9, w * 0.28)}" fill="none" stroke-linecap="round" opacity=".6" transform="translate(-.7 -.4)"/>`;
            }
            // a pair of leaves where each branch meets its child
            const side = x2 >= x1 ? 1 : -1;
            leaves += leaf(x2, y2 + 1, side, 15, k.lit ? "#f0b43e" : "#6f8f4f", k.lit ? 0.95 : 0.85);
            leaves += leaf(x2, y2 + 1, -side, 12, k.lit ? "#f6cf6f" : "#8fae63", k.lit ? 0.9 : 0.75);
            walk(k);
        });
    };
    walk(tree);
    // ---- medallions
    let defs = "";
    let nodes = "";
    let idx = 0;
    const halo = (t, x, y, size, weight, fill)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${fill}" stroke="#fffdf8" stroke-width="4" stroke-linejoin="round" paint-order="stroke" ${FONT}>${esc(t)}</text>`;
    const medal = (p, x, y, o2)=>{
        const i = idx++;
        const accent = p.gender === "F" ? "#a4506a" : p.gender === "M" ? "#44563a" : "#6b6a5c";
        const gone = p.is_living === false;
        const ring = o2.focus ? "#d98a1e" : o2.lit ? "#e0a037" : p.gender === "F" ? "#c98099" : p.gender === "M" ? "#7f9a5a" : "#c9a45c";
        let face;
        const src = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$face$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["faceSrc"])(p, o);
        if (src) {
            defs += `<clipPath id="dm${i}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath>`;
            face = `<circle cx="${x}" cy="${y}" r="${R}" fill="${p.gender === "F" ? "#f4e3e8" : "#e6ecdf"}"/><image href="${esc(src)}" x="${x - R}" y="${y - R}" width="${R * 2}" height="${R * 2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#dm${i})"${gone ? ' opacity=".85"' : ""}/>`;
        } else {
            face = `<circle cx="${x}" cy="${y}" r="${R}" fill="${accent}"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="25" font-weight="700" fill="#fff" ${FONT}>${esc(Array.from(nm(p).trim())[0] || "•")}</text>`;
        }
        const span = (()=>{
            const b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs);
            const d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.death_bs);
            return b && d ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(b)}–${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(d)}` : b ? gone ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(b)}–` : `जन्म ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(b)}` : d ? `मृ. ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(d)}` : "";
        })();
        const full = (gone ? "स्व. " : "") + nm(p).trim();
        const words = full.split(/\s+/);
        const nameLines = Array.from(full).length <= 14 || words.length < 2 ? [
            cut(full, 16)
        ] : [
            cut(words.slice(0, -1).join(" "), 16),
            cut(words[words.length - 1], 14)
        ];
        nodes += `<g data-tip="${esc(p.id)}">` + (o2.focus ? `<circle cx="${x}" cy="${y}" r="${R + 16}" fill="url(#dhalo)"/>` : "") + `<circle cx="${x}" cy="${y + 2.5}" r="${R + 5}" fill="#3b2d16" opacity=".2"/>` + `<circle cx="${x}" cy="${y}" r="${R + 5}" fill="#fffdf8" stroke="${ring}" stroke-width="${o2.focus ? 3.6 : o2.rootNode ? 3 : 2.2}"${o2.role ? ' stroke-dasharray="5 3"' : ""}/>` + (o2.rootNode ? `<circle cx="${x}" cy="${y}" r="${R + 11}" fill="none" stroke="#b58a42" stroke-width="1" stroke-dasharray="2 5"/>` : "") + face + nameLines.map((l, k)=>halo(l, x, y + R + 24 + k * 15, 13, 700, o2.focus ? "#8a4f06" : "#2b2a20")).join("") + (span ? halo(span, x, y + R + 40 + (nameLines.length - 1) * 15, 10.5, 400, "#7d5a1e") : "") + (o2.role ? halo(o2.role, x, y - R - 12, 11, 600, "#8a6a3a") : "") + `</g>`;
        if (o2.focus) nodes += `<g transform="translate(${x} ${y - R - 17})"><rect x="-27" y="-11" width="54" height="20" rx="10" fill="#d98a1e"/><text y="3.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" ${FONT}>तपाईं</text></g>`;
        if (o2.rootNode) {
            // a small lotus above the founder
            const fy = y - R - 20;
            nodes += `<g transform="translate(${x} ${fy})" fill="#c4475f" opacity=".92"><path d="M0 8 C-5 0 -5 -8 0 -13 C5 -8 5 0 0 8z"/><path d="M-2 8 C-11 5 -15 -2 -14 -8 C-8 -6 -3 0 -2 8z" fill="#d97a91"/><path d="M2 8 C11 5 15 -2 14 -8 C8 -6 3 0 2 8z" fill="#d97a91"/></g>`;
        }
    };
    const draw = (u)=>{
        const people = u.order;
        const xs = rowXs(u);
        // the pair is tied by a small arc and a heart
        for(let i = 1; i < xs.length; i++){
            const a = xs[i - 1] + R + 6;
            const b = xs[i] - R - 6;
            branches += `<path d="M${a} ${u.y} Q${(a + b) / 2} ${u.y - 20} ${b} ${u.y}" stroke="#b8862f" stroke-width="1.8" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/>`;
            branches += `<path d="M${(a + b) / 2} ${u.y - 2} c-7 -6 -8 -13 -3 -14 c2 0 3 1 3 3 c0 -2 1 -3 3 -3 c5 1 4 8 -3 14z" fill="#c4475f" stroke="#fffdf8" stroke-width="1.6" paint-order="stroke"/>`;
        }
        people.forEach((p, i)=>{
            // someone who married into the family is named as such, so a son-in-law never looks like a son (nor a daughter like a daughter-in-law)
            const role = u.depth >= 1 && p.id !== u.p.id && p.id !== me.id ? u.p.gender === "F" && p.gender !== "F" ? "जवाइँ" : u.p.gender !== "F" && p.gender === "F" ? "बुहारी" : "" : "";
            medal(p, xs[i], u.y, {
                focus: p.id === me.id,
                lit: u.lit && p.id === u.p.id,
                rootNode: u.depth === 0 && p.id === u.p.id,
                role
            });
        });
        u.kids.forEach(draw);
    };
    draw(tree);
    const tw = Math.min(width - 120, 400);
    const title = `<rect x="${width / 2 - tw / 2}" y="24" width="${tw}" height="46" rx="23" fill="#fffdf8" stroke="#b58a42" stroke-width="1.6"/>` + `<rect x="${width / 2 - tw / 2 + 5}" y="29" width="${tw - 10}" height="36" rx="18" fill="none" stroke="#c9a45c" stroke-width=".7"/>` + `<text x="${width / 2}" y="54" text-anchor="middle" font-size="21" font-weight="700" fill="#3b4b2c" ${FONT}>${esc(cut(nm(root), 22))} को वंश-विस्तार</text>`;
    const foot = `<text x="${width / 2}" y="${height - 30}" text-anchor="middle" font-size="12.5" fill="#7d5a1e" ${FONT}>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(count)} सदस्य · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(gens)} पुस्ता</text>`;
    const defsAll = `<defs>` + `<linearGradient id="dpaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf9ef"/><stop offset="1" stop-color="#f3ead3"/></linearGradient>` + `<radialGradient id="dwash1" cx="0%" cy="0%" r="70%"><stop offset="0" stop-color="#9db878" stop-opacity=".32"/><stop offset="1" stop-color="#9db878" stop-opacity="0"/></radialGradient>` + `<radialGradient id="dwash2" cx="100%" cy="100%" r="70%"><stop offset="0" stop-color="#e6c06a" stop-opacity=".34"/><stop offset="1" stop-color="#e6c06a" stop-opacity="0"/></radialGradient>` + `<radialGradient id="dwash3" cx="0%" cy="100%" r="55%"><stop offset="0" stop-color="#e3a3b4" stop-opacity=".2"/><stop offset="1" stop-color="#e3a3b4" stop-opacity="0"/></radialGradient>` + `<pattern id="dgrain" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#8a6a3a" opacity=".12"/><circle cx="14" cy="14" r=".8" fill="#8a6a3a" opacity=".08"/></pattern>` + `<radialGradient id="dhalo"><stop offset=".5" stop-color="#f6c75e" stop-opacity=".6"/><stop offset="1" stop-color="#f6c75e" stop-opacity="0"/></radialGradient>` + defs + `</defs>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(nm(root))} को वंश-विस्तार">` + defsAll + bg + title + shadow + glow + branches + leaves + nodes + foot + `</svg>`;
    return {
        svg,
        width,
        height,
        count,
        gens,
        root
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/docs.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// PDF attachments (handwriting, written works) kept in the private `person-docs` bucket.
// The list lives in people.documents; the object path is only revealed through get_people, which is visibility-filtered.
__turbopack_context__.s([
    "DOC_BUCKET",
    ()=>DOC_BUCKET,
    "DOC_MAX_BYTES",
    ()=>DOC_MAX_BYTES,
    "DOC_MAX_COUNT",
    ()=>DOC_MAX_COUNT,
    "checkNewDocs",
    ()=>checkNewDocs,
    "isPdf",
    ()=>isPdf,
    "openDoc",
    ()=>openDoc,
    "uploadDocs",
    ()=>uploadDocs
]);
const DOC_BUCKET = "person-docs";
const DOC_MAX_BYTES = 10 * 1024 * 1024; // matches the bucket's file_size_limit
const DOC_MAX_COUNT = 10; // matches people_documents_chk
const isPdf = (f)=>f.type === "application/pdf" || /\.pdf$/i.test(f.name);
function checkNewDocs(have, files) {
    if (have + files.length > DOC_MAX_COUNT) return `एक व्यक्तिको बढीमा ${DOC_MAX_COUNT} PDF राख्न मिल्छ।`;
    for (const f of files){
        if (!isPdf(f)) return `"${f.name}" PDF होइन — PDF मात्र राख्न मिल्छ।`;
        if (f.size > DOC_MAX_BYTES) return `"${f.name}" १०MB भन्दा ठूलो छ।`;
        if (f.size === 0) return `"${f.name}" खाली फाइल हो।`;
    }
    return "";
}
const uploadMsg = (m)=>/row-level|policy/i.test(m) ? "तपाईंलाई कागजात राख्ने अनुमति छैन। एडमिनलाई भन्नुहोस्" : /size|large|payload/i.test(m) ? "फाइल धेरै ठूलो छ" : /network|fetch/i.test(m) ? "इन्टरनेट जडान जाँच्नुहोस्" : m;
async function uploadDocs(db, personId, files) {
    const docs = [];
    for (const f of files){
        const path = `${personId || "new"}/${crypto.randomUUID()}.pdf`;
        const { error } = await db.storage.from(DOC_BUCKET).upload(path, f, {
            contentType: "application/pdf"
        });
        if (error) return {
            error: `"${f.name}" अपलोड असफल: ${uploadMsg(error.message)}`
        };
        docs.push({
            path,
            name: f.name.slice(0, 120),
            size: f.size
        });
    }
    return {
        docs
    };
}
async function openDoc(db, path) {
    // open the tab synchronously (inside the click) so the popup blocker allows it, then point it at the signed URL
    const w = window.open("", "_blank");
    const { data, error } = await db.storage.from(DOC_BUCKET).createSignedUrl(path, 300);
    if (error || !data?.signedUrl) {
        w?.close();
        return "कागजात खोल्न सकिएन: " + (error?.message || "लिंक बन्न सकेन");
    }
    if (w) {
        w.opener = null;
        w.location.href = data.signedUrl;
    } else window.location.href = data.signedUrl;
    return "";
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/events.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Upcoming family occasions: birthdays, श्राद्ध (death-anniversary tithi) and wedding anniversaries.
__turbopack_context__.s([
    "familyEvents",
    ()=>familyEvents,
    "whenLabel",
    ()=>whenLabel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/bs.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$tithi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/tithi.ts [app-client] (ecmascript)");
;
;
;
const parts = (s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(s || "").split("-").map((x)=>parseInt(x, 10) || 0);
const full = (s)=>{
    const [y, m, d] = parts(s);
    return !!y && !!m && !!d;
};
const addDays = (now, n)=>new Date(now.getFullYear(), now.getMonth(), now.getDate() + n);
/** Days from `now` to the next/last occurrence of a BS month/day; also tells which BS year it falls in. */ function nextBs(stored, now) {
    const d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["daysUntilBs"])(stored, now);
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["todayBs"])(now);
    if (d == null || !t) return null;
    const [, m, dd] = parts(stored);
    const later = m > t[1] || m === t[1] && dd >= t[2];
    return {
        days: d,
        year: later ? t[0] : t[0] + 1
    };
}
/** Birthday that passed within the last `back` days (negative days) or null. */ function recentBs(stored, now, back) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["todayBs"])(now);
    if (!t) return null;
    const [, m, dd] = parts(stored);
    if (!m || !dd) return null;
    for(let i = 1; i <= back; i++){
        const past = addDays(now, -i);
        const pb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["todayBs"])(past);
        if (pb && pb[1] === m && pb[2] === dd) return {
            days: -i,
            year: pb[0]
        };
    }
    return null;
}
function familyEvents(people, o) {
    const now = o.now || new Date();
    const ahead = o.ahead ?? 7;
    const back = o.back ?? 7;
    const byId = new Map(people.map((p)=>[
            p.id,
            p
        ]));
    const upcoming = [];
    const recent = [];
    let own = null;
    // birthdays
    people.forEach((p)=>{
        if (p.is_living === false || p.name_only || !o.can(p.id) || !full(p.birth_bs)) return;
        const nx = nextBs(p.birth_bs, now);
        if (!nx) return;
        const born = parts(p.birth_bs)[0];
        const age = born ? nx.year - born : 0;
        const detail = age > 0 && age < 130 ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(age)} वर्ष पुग्दै` : "";
        const ev = {
            kind: "birthday",
            person: p,
            days: nx.days,
            detail,
            own: p.id === o.meId
        };
        if (ev.own) own = ev;
        if (nx.days <= ahead) upcoming.push(ev);
        else {
            const rc = recentBs(p.birth_bs, now, back);
            if (rc) recent.push({
                ...ev,
                days: rc.days,
                detail: born && rc.year - born > 0 ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(rc.year - born)} वर्ष पुग्नुभयो` : ""
            });
        }
    });
    // श्राद्ध: the tithi (and lunar month) of the death date comes round again
    const wanted = people.filter((p)=>p.is_living === false && !p.name_only && o.can(p.id) && full(p.death_bs));
    if (wanted.length) {
        const days = Array.from({
            length: ahead + 1
        }, (_, i)=>{
            const d = addDays(now, i);
            return {
                i,
                pc: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$tithi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["panchangOn"])(d.getFullYear(), d.getMonth() + 1, d.getDate())
            };
        });
        const cache = new Map();
        wanted.forEach((p)=>{
            let pc = cache.get(p.death_bs);
            if (pc === undefined) {
                const ad = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bsToAdStr"])(p.death_bs);
                pc = ad ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$tithi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["panchangOn"])(...ad.split("-").map(Number)) : null; // before BS 2000 the tables end
                cache.set(p.death_bs, pc);
            }
            if (!pc) return;
            const hit = days.find((x)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$tithi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sameTithi"])(x.pc, pc));
            if (hit) upcoming.push({
                kind: "shraddha",
                person: p,
                days: hit.i,
                detail: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$tithi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tithiLabel"])(pc)
            });
        });
    }
    // wedding anniversaries: both living (or the other not recorded); one entry per couple
    const seen = new Set();
    people.forEach((p)=>{
        if (p.is_living === false || p.name_only || !o.can(p.id) || !full(p.marriage_bs)) return;
        const sp = p.spouse_id ? byId.get(p.spouse_id) : undefined;
        if (sp && (sp.is_living === false || !o.can(sp.id))) return;
        const key = [
            p.id,
            sp?.id || ""
        ].sort().join("|");
        if (seen.has(key)) return;
        seen.add(key);
        const nx = nextBs(p.marriage_bs, now);
        if (!nx || nx.days > ahead) return;
        const m = parts(p.marriage_bs)[0];
        const yrs = m ? nx.year - m : 0;
        upcoming.push({
            kind: "anniversary",
            person: p,
            spouse: sp,
            days: nx.days,
            detail: yrs > 0 && yrs < 100 ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(yrs)} औं वर्षगाँठ` : "वर्षगाँठ"
        });
    });
    const order = (a, b)=>a.days - b.days || (b.own ? 1 : 0) - (a.own ? 1 : 0);
    return {
        own,
        upcoming: upcoming.sort(order),
        recent: recent.sort((a, b)=>b.days - a.days)
    };
}
function whenLabel(days) {
    if (days === 0) return "आज";
    if (days === 1) return "भोलि";
    if (days === -1) return "हिजो";
    return days > 0 ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(days)} दिनमा` : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(-days)} दिन अघि`;
}
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/exportMain.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MAIN_COLS",
    ()=>MAIN_COLS,
    "NEAR_GEN",
    ()=>NEAR_GEN,
    "mainRows",
    ()=>mainRows,
    "mainXlsxBlob",
    ()=>mainXlsxBlob,
    "nearGraph",
    ()=>nearGraph,
    "nearSubset",
    ()=>nearSubset
]);
// Data behind the main download window: role-limited Excel rows and the "me ± 2 generations" photo subset.
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/notice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/graph.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/exporters.ts [app-client] (ecmascript)");
;
;
;
const MAIN_COLS = [
    "नाम",
    "हजुरबुबा",
    "बुबा",
    "आमा",
    "जन्म मिति",
    "जन्म स्थान",
    "ठेगाना",
    "शिक्षा",
    "पेशा",
    "वैवाहिक अवस्था",
    "पति/पत्नी",
    "सम्पर्क नम्बर",
    "email address",
    "facebook link",
    "टिप्पणी"
];
function mainRows(g, ctx) {
    const nameOf = (id)=>id && g.byId[id] ? g.byId[id].name : "";
    return g.people.filter((p)=>ctx.can(p.id) && !p.name_only).sort(g.byBirth).map((p)=>{
        const sp = g.spousesOf(p);
        const private_ = ctx.isStaff || p.id === ctx.myPosId;
        const married = g.isMarriedP(p);
        const f = p.father_id ? g.byId[p.father_id] : null;
        return [
            p.name,
            f ? nameOf(f.father_id) : "",
            nameOf(p.father_id),
            nameOf(p.mother_id),
            p.birth_bs || "",
            p.birth_place || "",
            p.address || "",
            p.education || "",
            p.occupation || "",
            married ? "विवाहित" : p.is_living ? "अविवाहित" : "",
            sp.map((id)=>ctx.can(id) ? nameOf(id) : "").filter(Boolean).join("; "),
            private_ ? p.phone || "" : "",
            private_ ? p.email || "" : "",
            p.facebook || "",
            p.notes || ""
        ];
    });
}
async function mainXlsxBlob(g, ctx, st) {
    const XLSX = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadXLSX"])();
    const rows = mainRows(g, ctx);
    const ws = XLSX.utils.aoa_to_sheet([
        [
            ...MAIN_COLS
        ],
        ...rows,
        [],
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"]
        ],
        [
            st.line
        ]
    ]);
    const textCols = [
        4,
        11
    ]; // date and phone stay text
    for(let r = 1; r <= rows.length; r++)for (const c of textCols){
        const cell = ws[XLSX.utils.encode_cell({
            r,
            c
        })];
        if (cell) {
            cell.t = "s";
            cell.z = "@";
        }
    }
    ws["!cols"] = MAIN_COLS.map((k)=>({
            wch: k === "टिप्पणी" || k === "ठेगाना" || k === "facebook link" ? 30 : 18
        }));
    ws["!freeze"] = {
        xSplit: 1,
        ySplit: 1
    };
    const notice = XLSX.utils.aoa_to_sheet([
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"]
        ],
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"]
        ],
        [
            st.line
        ]
    ]);
    notice["!cols"] = [
        {
            wch: 120
        }
    ];
    const wb = XLSX.utils.book_new();
    wb.Props = {
        Title: `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"]} — वंशावली`,
        Author: st.who,
        Company: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"],
        Comments: `${st.line} · ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"]}`
    };
    XLSX.utils.book_append_sheet(wb, ws, "वंशावली");
    XLSX.utils.book_append_sheet(wb, notice, "सूचना");
    const buf = XLSX.write(wb, {
        bookType: "xlsx",
        type: "array"
    });
    return {
        blob: new Blob([
            buf
        ], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        }),
        head: [
            ...MAIN_COLS
        ],
        rows
    };
}
const NEAR_GEN = 7;
function nearSubset(g, myId, up = NEAR_GEN, down = NEAR_GEN) {
    const keep = new Set([
        myId
    ]);
    const climb = (id, n)=>{
        if (n === 0) return;
        const p = g.byId[id];
        for (const pid of [
            p.father_id,
            p.mother_id
        ])if (pid && g.byId[pid]) {
            keep.add(pid);
            climb(pid, n - 1);
        }
    };
    const fall = (id, n)=>{
        if (n === 0) return;
        for (const k of g.kidsOf(g.byId[id])){
            keep.add(k.id);
            fall(k.id, n - 1);
        }
    };
    climb(myId, up);
    fall(myId, down);
    for (const id of [
        ...keep
    ])for (const s of g.spousesOf(g.byId[id]))keep.add(s);
    const people = [
        ...keep
    ].map((id)=>g.byId[id]).map((p)=>({
            ...p,
            father_id: p.father_id && keep.has(p.father_id) ? p.father_id : null,
            mother_id: p.mother_id && keep.has(p.mother_id) ? p.mother_id : null
        }));
    return people;
}
const nearGraph = (g, myId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createGraph"])(nearSubset(g, myId));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/exporters.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Export helpers: JSON / CSV / XLSX / SVG / JPG (ported from the original app.js).
__turbopack_context__.s([
    "PF",
    ()=>PF,
    "SHEET_COLS",
    ()=>SHEET_COLS,
    "avKey",
    ()=>avKey,
    "csvText",
    ()=>csvText,
    "download",
    ()=>download,
    "exportCSV",
    ()=>exportCSV,
    "exportJSON",
    ()=>exportJSON,
    "exportXLSX",
    ()=>exportXLSX,
    "footerHeight",
    ()=>footerHeight,
    "jpgBlob",
    ()=>jpgBlob,
    "jsonText",
    ()=>jsonText,
    "loadPhotos",
    ()=>loadPhotos,
    "loadXLSX",
    ()=>loadXLSX,
    "pdfBlob",
    ()=>pdfBlob,
    "sheetRows",
    ()=>sheetRows,
    "siteSymbols",
    ()=>siteSymbols,
    "stamp",
    ()=>stamp,
    "svgBlob",
    ()=>svgBlob,
    "svgText",
    ()=>svgText,
    "symbol",
    ()=>symbol
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/layout.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$avatars$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/avatars.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$decode$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/decode.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$spriteInner$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/spriteInner.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/notice.ts [app-client] (ecmascript)");
;
;
;
;
;
;
const PF = [
    "id",
    "name",
    "gender",
    "father_id",
    "mother_id",
    "spouse_id",
    "more_spouse_ids",
    "is_living",
    "birth_bs",
    "death_bs",
    "phone",
    "address",
    "notes",
    "maiden_name",
    "married_name",
    "birth_place",
    "email",
    "facebook",
    "death_place",
    "education",
    "occupation",
    "marriage_bs"
];
const SHEET_COLS = [
    "id",
    "name",
    "gender",
    "father",
    "mother",
    "spouse",
    "is_living",
    "birth_bs",
    "death_bs",
    "phone",
    "address",
    "notes",
    "death_place",
    "education",
    "occupation",
    "marriage_bs"
];
const stamp = ()=>new Date().toISOString().slice(0, 10);
function download(name, content, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([
        content
    ], {
        type
    }));
    a.download = name;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href), 1500);
}
const csvq = (v)=>`"${String(v ?? "").replace(/"/g, '""')}"`;
const xmlEsc = (s)=>s.replace(/[&<>"']/g, (c)=>({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
function sheetRows(g) {
    const { people, byId, spousesOf } = g;
    const nameRef = (id)=>{
        const q = id ? byId[id] : undefined;
        if (!q) return "";
        return people.filter((x)=>x.name === q.name).length > 1 ? q.id : q.name;
    };
    return people.map((p)=>({
            id: p.id,
            name: p.name,
            gender: p.gender || "",
            father: nameRef(p.father_id),
            mother: nameRef(p.mother_id),
            spouse: spousesOf(p).map(nameRef).join("; "),
            is_living: p.is_living ? "हो" : "होइन",
            birth_bs: p.birth_bs || "",
            death_bs: p.death_bs || "",
            phone: p.phone || "",
            address: p.address || "",
            notes: p.notes || "",
            death_place: p.death_place || "",
            education: p.education || "",
            occupation: p.occupation || "",
            marriage_bs: p.marriage_bs || ""
        }));
}
function csvText(g) {
    const rows = sheetRows(g);
    return "﻿" + [
        SHEET_COLS,
        ...rows.map((r)=>SHEET_COLS.map((k)=>r[k]))
    ].map((r)=>r.map(csvq).join(",")).join("\n");
}
const exportCSV = (g)=>download(`baral-banshabrikshya-${stamp()}.csv`, csvText(g), "text/csv;charset=utf-8");
function jsonText(people) {
    return JSON.stringify(people.map((p)=>Object.fromEntries(PF.map((k)=>[
                k,
                p[k] ?? null
            ]))), null, 1);
}
const exportJSON = (people)=>download(`baral-banshabrikshya-${stamp()}.json`, jsonText(people), "application/json");
const XLSX_URL = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
let xlsxPromise = null;
function loadXLSX() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window;
    if (w.XLSX) return Promise.resolve(w.XLSX);
    if (!xlsxPromise) {
        xlsxPromise = new Promise((res, rej)=>{
            const s = document.createElement("script");
            s.src = XLSX_URL;
            s.onload = ()=>res(w.XLSX);
            s.onerror = ()=>{
                xlsxPromise = null;
                rej(new Error("Excel library लोड भएन (इन्टरनेट जाँच्नुहोस्)।"));
            };
            document.head.appendChild(s);
        });
    }
    return xlsxPromise;
}
async function exportXLSX(g) {
    const XLSX = await loadXLSX();
    const cols = SHEET_COLS;
    const ws = XLSX.utils.json_to_sheet(sheetRows(g), {
        header: cols
    });
    const rng = XLSX.utils.decode_range(ws["!ref"]);
    for(let r = 1; r <= rng.e.r; r++)[
        "birth_bs",
        "death_bs",
        "phone"
    ].forEach((k)=>{
        const c = ws[XLSX.utils.encode_cell({
            r,
            c: cols.indexOf(k)
        })];
        if (c) {
            c.t = "s";
            c.z = "@";
        }
    });
    ws["!cols"] = cols.map((k)=>({
            wch: k === "id" ? 14 : k === "notes" || k === "address" ? 28 : 16
        }));
    const help = XLSX.utils.aoa_to_sheet([
        [
            "निर्देशन"
        ],
        [
            "१. वंशावली शीटमा सम्पादन गर्नुहोस्। पहिलो पङ्क्ति (शीर्षक) नबदल्नुहोस्।"
        ],
        [
            "२. id भएको पङ्क्तिको विवरण बदलिन्छ; id खाली पङ्क्ति नयाँ व्यक्ति हुन्छ। id नबदल्नुहोस्।"
        ],
        [
            "३. father / mother / spouse मा नाम लेख्नुहोस्। एकभन्दा बढी पति/पत्नी भए ; ले छुट्याउनुहोस् (जस्तै: सीता; गीता)। पहिलो नाम मुख्य जोडी हो।"
        ],
        [
            "४. एउटै नाम दोहोरिएको व्यक्तिलाई जोड्न नामको सट्टा उसको id लेख्नुहोस्।"
        ],
        [
            "५. gender: M (पुरुष), F (महिला), O (अन्य)। is_living: हो / होइन।"
        ],
        [
            "६. मिति BS मा, जस्तै 2045-05-12। कक्षको ढाँचा Text राख्नुहोस्, नत्र Excel ले मिति बदल्न सक्छ।"
        ],
        [
            "७. फाइलमा नभएका व्यक्ति हटाइँदैनन्। हटाउन साइटबाट हटाउने अनुरोध गर्नुहोस्।"
        ],
        [
            "८. आयात गर्नुअघि JSON ब्याकअप लिनुहोस्।"
        ]
    ]);
    help["!cols"] = [
        {
            wch: 110
        }
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "वंशावली");
    XLSX.utils.book_append_sheet(wb, help, "निर्देश");
    XLSX.writeFile(wb, `baral-banshabrikshya-${stamp()}.xlsx`);
}
async function loadPhotos(people, can, size = 96) {
    const out = {};
    const once = async (url, png)=>{
        const ctl = new AbortController();
        const t = setTimeout(()=>ctl.abort(), 10000);
        try {
            const res = await fetch(url, {
                signal: ctl.signal,
                mode: "cors"
            });
            if (!res.ok) return "";
            return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$decode$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blobToSquare"])(await res.blob(), size, {
                png
            });
        } catch (e) {
            console.warn("चित्र लोड भएन:", url, e);
            return "";
        } finally{
            clearTimeout(t);
        }
    };
    // a photo the browser already cached from a plain <img> may lack CORS headers and fail here: the second try bypasses that cache,
    // so a member who has a photo is printed with it and not with the default figure
    const fetchSquare = async (url, png = false)=>await once(url, png) || await once(url + (url.includes("?") ? "&" : "?") + "cb=" + Date.now().toString(36), png);
    const todo = people.filter((p)=>p.photo_url && can(p.id) && !p.name_only);
    const one = async (p)=>{
        const d = await fetchSquare(p.photo_url);
        if (d) out[p.id] = d;
    };
    for(let i = 0; i < todo.length; i += 8)await Promise.all(todo.slice(i, i + 8).map(one));
    // The chart shows the site default avatar (admin-uploaded, often SVG) for everyone without a photo, and the male one
    // when gender is unknown. Kept as transparent PNG: the card colour behind it is drawn by the exporter.
    const site = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$avatars$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSiteAvatars"])();
    for (const k of [
        "M",
        "F"
    ]){
        if (site[k] && people.some((p)=>!out[p.id] && avKey(p) === k)) {
            const d = await fetchSquare(site[k], true);
            if (d) out["__" + k] = d;
        }
    }
    return out;
}
const avKey = (p)=>p.gender === "F" ? "F" : "M";
const siteSymbols = (photos)=>[
        "M",
        "F"
    ].filter((k)=>photos["__" + k]).map((k)=>`<symbol id="site${k}" viewBox="0 0 96 96"><image href="${photos["__" + k]}" x="0" y="0" width="96" height="96"/></symbol>`).join("");
const symbol = (id)=>(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$spriteInner$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRITE_INNER"].match(new RegExp(`<symbol id="${id}"[\\s\\S]*?</symbol>`)) || [
        ""
    ])[0];
function svgText(layout, can, nm, photos = {}, stamp) {
    const { lines, cards, W, H } = layout;
    const F = 'font-family="Noto Sans Devanagari,sans-serif"';
    const cut = (s)=>xmlEsc(s.length > 20 ? s.slice(0, 19) + "…" : s);
    const defaultFace = (p, i, cx, cy, fill)=>{
        const k = avKey(p);
        const clip = `<clipPath id="df${i}"><circle cx="${cx}" cy="${cy}" r="19"/></clipPath>`;
        const ring = `<circle cx="${cx}" cy="${cy}" r="19" fill="none" stroke="${fill}" stroke-width="2"/>`;
        if (!can(p.id)) return `<circle cx="${cx}" cy="${cy}" r="19" fill="${fill}"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="16" ${F}>🔒</text>`;
        if (photos["__" + k]) return `<circle cx="${cx}" cy="${cy}" r="19" fill="${fill}"/>` + clip + `<g clip-path="url(#df${i})"><use href="#site${k}" x="${cx - 19}" y="${cy - 19}" width="38" height="38"/></g>` + ring;
        return `<circle cx="${cx}" cy="${cy}" r="19" fill="#EAF2F3"/>` + clip + `<g clip-path="url(#df${i})"><use href="#av${k}" x="${cx - 19}" y="${cy - 19}" width="38" height="${k === "F" ? 52 : 54}"/></g>` + ring;
    };
    const defs = `<defs>${symbol("avM")}${symbol("avF")}${siteSymbols(photos)}</defs>`;
    const body = lines.map((l)=>`<path d="${l.d}" fill="none" stroke="#8A9A9C" stroke-width="1.5"${l.m ? ' stroke-dasharray="5 4"' : ""}/>`).join("") + cards.map(({ p, x, y, d }, i)=>{
        const fill = p.gender === "M" ? "#4A78A8" : p.gender === "F" ? "#C0587A" : "#7A8C8F";
        const cx = x + 30, cy = y + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CH"] / 2 + 2;
        const face = photos[p.id] ? `<clipPath id="ph${i}"><circle cx="${cx}" cy="${cy}" r="19"/></clipPath>` + `<image href="${photos[p.id]}" x="${cx - 19}" y="${cy - 19}" width="38" height="38" preserveAspectRatio="xMidYMid slice" clip-path="url(#ph${i})"/>` + `<circle cx="${cx}" cy="${cy}" r="19" fill="none" stroke="${fill}" stroke-width="2"/>` : defaultFace(p, i, cx, cy, fill);
        return `<rect x="${x}" y="${y}" width="${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CW"]}" height="${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CH"]}" rx="10" fill="#fff" stroke="#C5D0CC"/>` + `<rect x="${x}" y="${y}" width="${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CW"]}" height="5" rx="2" fill="${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GEN"][d % __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GEN"].length]}"/>` + face + `<text x="${x + 58}" y="${y + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CH"] / 2}" font-size="14" font-weight="600" fill="#1B2A2F" ${F}>${cut(nm(p))}</text>` + `<text x="${x + 58}" y="${y + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CH"] / 2 + 18}" font-size="12" fill="#5C6C70" ${F}>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs) || "?"}${p.is_living ? "" : " – " + ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.death_bs) || "?")}</text>`;
    }).join("");
    const foot = stamp ? footerSvg(stamp, W + 40, H, F) : {
        h: 0,
        svg: ""
    };
    const TH = H + 40 + foot.h;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 ${W + 40} ${TH}" width="${W + 40}" height="${TH}">${stamp ? `<metadata>${xmlEsc(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"] + " | " + stamp.line + " | " + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"])}</metadata>` : ""}<rect x="-20" y="-20" width="${W + 40}" height="${TH}" fill="#fff"/>${defs}${body}${foot.svg}</svg>`;
}
function footerHeight(stamp, w) {
    return footerSvg(stamp, w, 0, "").h;
}
function footerSvg(stamp, w, H, F) {
    const per = Math.max(40, Math.floor(w / 6.4));
    const ls = [
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wrapChars"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"], per),
        stamp.line
    ];
    const y0 = H + 38;
    const svg = `<line x1="-20" y1="${H + 20}" x2="${w - 20}" y2="${H + 20}" stroke="#C5D0CC"/>` + ls.map((l, i)=>`<text x="0" y="${y0 + i * 16}" font-size="11" fill="#47565A" ${F}>${xmlEsc(l)}</text>`).join("");
    return {
        h: 24 + ls.length * 16,
        svg
    };
}
const svgBlob = (svg)=>new Blob([
        svg
    ], {
        type: "image/svg+xml"
    });
function jpgBlob(svg, W, H, extraH = 0) {
    const w = W + 40;
    const h = H + 40 + extraH;
    const sc = Math.min(2, 8000 / Math.max(w, h));
    return new Promise((res, rej)=>{
        const img = new Image();
        img.onload = ()=>{
            const cv = document.createElement("canvas");
            cv.width = Math.round(w * sc);
            cv.height = Math.round(h * sc);
            const c = cv.getContext("2d");
            if (!c) return rej(new Error("canvas"));
            c.fillStyle = "#fff";
            c.fillRect(0, 0, cv.width, cv.height);
            c.scale(sc, sc);
            c.drawImage(img, 0, 0, w, h);
            cv.toBlob((b)=>b ? res(b) : rej(new Error("blob")), "image/jpeg", 0.92);
        };
        img.onerror = ()=>rej(new Error("JPG बनाउन सकिएन; SVG प्रयोग गर्नुहोस् न ल।"));
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
}
async function pdfBlob(svg, W, H) {
    const sc = Math.min(3400 / Math.max(W, H), 4);
    const cw = Math.round(W * sc);
    const ch = Math.round(H * sc);
    const jpeg = await new Promise((res, rej)=>{
        const img = new Image();
        img.onload = ()=>{
            const cv = document.createElement("canvas");
            cv.width = cw;
            cv.height = ch;
            const c = cv.getContext("2d");
            if (!c) return rej(new Error("canvas"));
            c.fillStyle = "#fff";
            c.fillRect(0, 0, cw, ch);
            c.drawImage(img, 0, 0, cw, ch);
            cv.toBlob((b)=>b ? b.arrayBuffer().then((a)=>res(new Uint8Array(a)), rej) : rej(new Error("blob")), "image/jpeg", 0.93);
        };
        img.onerror = ()=>rej(new Error("PDF बनाउन सकिएन; SVG प्रयोग गर्नुहोस्।"));
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
    // page in PDF points: the long side is A4's (842 / 595) when the drawing is portrait/landscape
    const long = Math.abs(H / W - Math.SQRT2) < 0.03 || Math.abs(W / H - Math.SQRT2) < 0.03 ? 841.89 : 842;
    const pw = W >= H ? long : long * W / H;
    const ph = W >= H ? long * H / W : long;
    const enc = new TextEncoder();
    const parts = [];
    const offs = [];
    let len = 0;
    const push = (b)=>{
        const u = typeof b === "string" ? enc.encode(b) : b;
        parts.push(u);
        len += u.length;
    };
    const obj = (n, body)=>{
        offs[n] = len;
        push(`${n} 0 obj\n`);
        if (typeof body === "string") push(body);
        else body();
        push("\nendobj\n");
    };
    const content = `q ${pw.toFixed(2)} 0 0 ${ph.toFixed(2)} 0 0 cm /Im0 Do Q`;
    push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw.toFixed(2)} ${ph.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    obj(4, ()=>{
        push(`<< /Type /XObject /Subtype /Image /Width ${cw} /Height ${ch} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
        push(jpeg);
        push("\nendstream");
    });
    obj(5, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    const xref = len;
    push(`xref\n0 6\n0000000000 65535 f \n${[
        1,
        2,
        3,
        4,
        5
    ].map((n)=>String(offs[n]).padStart(10, "0") + " 00000 n \n").join("")}`);
    push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, {
        type: "application/pdf"
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/face.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Which picture a person gets in a drawn chart: their own photo, else the site's default avatar (the newest SVG the admin
// uploaded), else nothing (the chart then draws the first letter). `photos` holds data URLs for self-contained downloads
// (see loadPhotos: person ids and "__M" / "__F"); without it the public URLs are used, fine for screens and print windows.
__turbopack_context__.s([
    "faceSrc",
    ()=>faceSrc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$avatars$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/avatars.ts [app-client] (ecmascript)");
;
function faceSrc(p, o) {
    if (!p.is_locked) {
        const own = o.photos?.[p.id] || (o.photos ? undefined : p.photo_url || undefined);
        if (own) return own;
    }
    return o.photos?.["__" + (p.gender === "F" ? "F" : "M")] || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$avatars$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["siteAvatarFor"])(p, o.avatars);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/fan.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fanSvg",
    ()=>fanSvg
]);
// "पुर्खा-चक्र": the ancestor fan chart. The person sits in the middle of a half-circle; each ring outward is one generation
// further up (parents, grandparents … five generations, 2+4+8+16+32 places). The father's side is the left half (green),
// the mother's side the right half (rose). A place with nobody recorded stays an empty, dashed segment.
// With a `stamp` it is a finished poster (title, legend, usage notice, signature) ready to print or save as JPG.
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$face$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/face.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/notice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
;
const FONT = 'font-family="Noto Serif Devanagari, Tiro Devanagari Hindi, serif"';
const esc = (s)=>s.replace(/[&<>"']/g, (c)=>({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
const cut = (s, n)=>Array.from(s).length > n ? Array.from(s).slice(0, n - 1).join("") + "…" : s;
const R0 = 64;
const RING = [
    94,
    104,
    116,
    126,
    126
];
const FATHER = [
    "#7f9a5a",
    "#93ad63",
    "#a9c07a",
    "#c0d29a",
    "#d6e2b8"
];
const MOTHER = [
    "#c98099",
    "#d696ab",
    "#e2afbf",
    "#ecc7d2",
    "#f5dfe5"
];
const LABEL = [
    "१ पुस्ता माथि",
    "२ पुस्ता माथि",
    "३ पुस्ता माथि",
    "४ पुस्ता माथि",
    "५ पुस्ता माथि"
];
const xmlEsc = esc;
function fanSvg(g, me, o = {}) {
    const gens = Math.max(1, Math.min(o.gens ?? 5, 5));
    const nm = (p)=>o.nm ? o.nm(p) : p.name;
    const radii = [
        R0
    ];
    for(let k = 0; k < gens; k++)radii.push(radii[k] + RING[k]);
    const ROUT = radii[gens];
    const PAD = 44;
    const TOPH = 120;
    const cx = ROUT + PAD;
    const cy = TOPH + ROUT;
    const width = 2 * (ROUT + PAD);
    const lines = o.stamp ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wrapChars"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"], Math.floor(width / 7.4)) : [];
    const footH = o.stamp ? 40 + (lines.length + 1) * 17 : 0;
    const height = cy + 200 + footH;
    const pt = (r, phi)=>`${(cx + r * Math.cos(phi)).toFixed(1)} ${(cy - r * Math.sin(phi)).toFixed(1)}`;
    const sector = (r1, r2, p1, p2)=>`M${pt(r1, p1)} L${pt(r2, p1)} A${r2} ${r2} 0 0 1 ${pt(r2, p2)} L${pt(r1, p2)} A${r1} ${r1} 0 0 0 ${pt(r1, p1)}Z`;
    // who stands in place i of generation k (1-based): the bits of i, most significant first, say father (0) or mother (1)
    const ancestor = (k, i)=>{
        let p = me;
        for(let b = k - 1; b >= 0 && p; b--){
            const id = i >> b & 1 ? p.mother_id : p.father_id;
            p = id ? g.byId[id] : undefined;
        }
        return p;
    };
    let known = 0;
    let empty = 0;
    let segs = "";
    let texts = "";
    for(let k = 1; k <= gens; k++){
        const n = 2 ** k;
        const r1 = radii[k - 1];
        const r2 = radii[k];
        for(let i = 0; i < n; i++){
            const p1 = Math.PI - i / n * Math.PI;
            const p2 = Math.PI - (i + 1) / n * Math.PI;
            const paternal = i < n / 2;
            const a = ancestor(k, i);
            if (a) {
                known++;
                segs += `<path data-tip="${esc(a.id)}" d="${sector(r1, r2, p1, p2)}" fill="${(paternal ? FATHER : MOTHER)[k - 1]}" stroke="#fffdf8" stroke-width="2.2" stroke-linejoin="round"/>`;
                const mid = (p1 + p2) / 2;
                const rm = (r1 + r2) / 2;
                let rot = -mid * 180 / Math.PI;
                if (mid > Math.PI / 2) rot += 180;
                const gone = a.is_living === false;
                const fs = k === 1 ? 15 : k === 2 ? 14 : k === 3 ? 13 : k === 4 ? 12 : 10.5;
                const maxc = k === 1 ? 11 : k === 2 ? 14 : 13;
                const span = (()=>{
                    const b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(a.birth_bs);
                    const d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(a.death_bs);
                    return b && d ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(b)}–${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(d)}` : b ? `${gone ? "" : "जन्म "}${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(b)}` : d ? `मृ. ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(d)}` : "";
                })();
                texts += `<g transform="translate(${pt(rm, mid)}) rotate(${rot.toFixed(1)})" text-anchor="middle" fill="#2b2a20" pointer-events="none" ${FONT}>` + `<text y="${k <= 3 && span ? -2 : 4}" font-size="${fs}" font-weight="700">${esc((gone && k <= 3 ? "स्व. " : "") + cut(nm(a), maxc))}</text>` + (k <= 3 && span ? `<text y="${fs + 1}" font-size="${(fs * 0.78).toFixed(1)}" fill="#5b4a2a">${esc(span)}</text>` : "") + `</g>`;
            } else {
                empty++;
                segs += `<path d="${sector(r1, r2, p1, p2)}" fill="#f6efdc" fill-opacity=".55" stroke="#d9c9a0" stroke-width="1" stroke-dasharray="3 4" stroke-linejoin="round"/>`;
            }
        }
    }
    // centre: the person
    const meSrc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$face$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["faceSrc"])(me, o);
    const ini = esc(Array.from(nm(me).trim())[0] || "•");
    const centre = `<circle cx="${cx}" cy="${cy}" r="${R0 + 6}" fill="#fffdf8" stroke="#d98a1e" stroke-width="3.4"/>` + (meSrc ? `<clipPath id="fcm"><circle cx="${cx}" cy="${cy}" r="${R0 - 6}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${R0 - 6}" fill="${me.gender === "F" ? "#f4e3e8" : "#e6ecdf"}"/><image href="${esc(meSrc)}" x="${cx - R0 + 6}" y="${cy - R0 + 6}" width="${2 * (R0 - 6)}" height="${2 * (R0 - 6)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#fcm)"/>` : `<circle cx="${cx}" cy="${cy}" r="${R0 - 6}" fill="${me.gender === "F" ? "#a4506a" : "#44563a"}"/>` + `<text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="40" font-weight="700" fill="#fff" ${FONT}>${ini}</text>`);
    // generation labels along the baseline, and the person's name under the centre
    let base = `<line x1="${cx - ROUT - 6}" y1="${cy}" x2="${cx + ROUT + 6}" y2="${cy}" stroke="#b58a42" stroke-width="1.2" opacity=".55"/>`;
    for(let k = 1; k <= gens; k++){
        const rm = (radii[k - 1] + radii[k]) / 2;
        base += `<text x="${cx + rm}" y="${cy + 22}" text-anchor="middle" font-size="12.5" fill="#7d5a1e" ${FONT}>${LABEL[k - 1]}</text>`;
        base += `<text x="${cx - rm}" y="${cy + 22}" text-anchor="middle" font-size="12.5" fill="#7d5a1e" ${FONT}>${LABEL[k - 1]}</text>`;
    }
    base += `<text x="${cx}" y="${cy + 108}" text-anchor="middle" font-size="26" font-weight="700" fill="#2b2a20" ${FONT}>${esc(cut(nm(me), 26))}</text>`;
    base += `<text x="${cx}" y="${cy + 134}" text-anchor="middle" font-size="14" fill="#7d5a1e" ${FONT}>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(known)} पुर्खा दर्ता · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(empty)} ठाउँ खाली</text>`;
    // legend
    const ly = cy + 160;
    const legend = `<rect x="${cx - 250}" y="${ly}" width="22" height="14" rx="4" fill="${FATHER[1]}"/><text x="${cx - 222}" y="${ly + 12}" font-size="13" fill="#2b2a20" ${FONT}> बायाँ — बुबाको पक्ष</text>` + `<rect x="${cx + 40}" y="${ly}" width="22" height="14" rx="4" fill="${MOTHER[1]}"/><text x="${cx + 68}" y="${ly + 12}" font-size="13" fill="#2b2a20" ${FONT}> दायाँ — आमाको पक्ष</text>`;
    // title
    const title = `<text x="${cx}" y="58" text-anchor="middle" font-size="34" font-weight="700" fill="#3b4b2c" ${FONT}>${esc(cut(nm(me), 24))} का पुर्खा</text>` + `<path d="M${cx - 90} 74 h180" stroke="#b58a42" stroke-width="1.4"/><path d="M${cx} 68 l5 6 l-5 6 l-5 -6z" fill="#b58a42"/>` + `<text x="${cx}" y="102" text-anchor="middle" font-size="15" fill="#7d5a1e" ${FONT}>पुर्खा-चक्र · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(gens)} पुस्तासम्म</text>`;
    // frame + wash
    const frame = `<rect width="${width}" height="${height}" fill="url(#fpaper)"/><rect width="${width}" height="${height}" fill="url(#fw1)"/><rect width="${width}" height="${height}" fill="url(#fw2)"/>` + `<rect x="10" y="10" width="${width - 20}" height="${height - 20}" rx="22" fill="none" stroke="#b58a42" stroke-width="2" opacity=".85"/>` + `<rect x="19" y="19" width="${width - 38}" height="${height - 38}" rx="16" fill="none" stroke="#b58a42" stroke-width=".8" opacity=".5"/>`;
    let foot = "";
    if (o.stamp) {
        const y0 = cy + 204;
        foot = `<line x1="40" y1="${y0 - 14}" x2="${width - 40}" y2="${y0 - 14}" stroke="#c9a45c"/>` + [
            ...lines,
            o.stamp.line
        ].map((l, i)=>`<text x="44" y="${y0 + i * 17}" font-size="12" fill="#5b4a2a" ${FONT}>${xmlEsc(l)}</text>`).join("");
    }
    const defs = `<defs><linearGradient id="fpaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf9ef"/><stop offset="1" stop-color="#f3ead3"/></linearGradient>` + `<radialGradient id="fw1" cx="0%" cy="0%" r="70%"><stop offset="0" stop-color="#9db878" stop-opacity=".3"/><stop offset="1" stop-color="#9db878" stop-opacity="0"/></radialGradient>` + `<radialGradient id="fw2" cx="100%" cy="0%" r="70%"><stop offset="0" stop-color="#e3a3b4" stop-opacity=".28"/><stop offset="1" stop-color="#e3a3b4" stop-opacity="0"/></radialGradient></defs>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(nm(me))} को पुर्खा-चक्र">` + (o.stamp ? `<metadata>${xmlEsc(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"] + " | " + o.stamp.line)}</metadata>` : "") + defs + frame + title + segs + texts + centre + base + legend + foot + `</svg>`;
    return {
        svg,
        width,
        height,
        known,
        empty
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/generation.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Generation numbers. The super admin marks some people as "generation N" (anchors); everyone else follows from the links:
// a child is one generation after a parent, a spouse shares the partner's generation. People no anchor reaches get no number here
// (callers fall back to the old "depth from the chart root").
__turbopack_context__.s([
    "generationMap",
    ()=>generationMap,
    "gnum",
    ()=>gnum
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
function generationMap(people, anchors) {
    const out = {};
    if (!anchors.length) return out;
    const byId = Object.fromEntries(people.map((p)=>[
            p.id,
            p
        ]));
    const kids = {};
    people.forEach((p)=>[
            p.father_id,
            p.mother_id
        ].forEach((a)=>{
            if (a && byId[a]) (kids[a] ||= []).push(p.id);
        }));
    const q = [];
    [
        ...anchors
    ].sort((a, b)=>a.gen - b.gen || a.id.localeCompare(b.id)).forEach((a)=>{
        if (byId[a.id] && out[a.id] === undefined) {
            out[a.id] = a.gen;
            q.push(a.id);
        }
    });
    const put = (id, gen)=>{
        if (id && byId[id] && out[id] === undefined) {
            out[id] = gen;
            q.push(id);
        }
    };
    for(let i = 0; i < q.length; i++){
        const p = byId[q[i]];
        const g = out[p.id];
        put(p.father_id, g - 1);
        put(p.mother_id, g - 1);
        (kids[p.id] || []).forEach((c)=>put(c, g + 1));
        [
            p.spouse_id,
            ...p.more_spouse_ids || []
        ].forEach((s)=>put(s, g));
    }
    return out;
}
const gnum = (n)=>n >= 1 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(n) : "पूर्व " + (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(1 - n);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/geo.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NEPAL_H",
    ()=>NEPAL_H,
    "NEPAL_W",
    ()=>NEPAL_W,
    "districtAt",
    ()=>districtAt,
    "nearestCountry",
    ()=>nearestCountry,
    "nearestLocals",
    ()=>nearestLocals,
    "projX",
    ()=>projX,
    "projY",
    ()=>projY,
    "unprojX",
    ()=>unprojX,
    "unprojY",
    ()=>unprojY
]);
// Small map maths for the place picker: the same projection the Nepal charts use, which district a point lies in, and which local levels /
// countries are nearest to a point (GPS or a tap on the map). No network — everything here runs on the data shipped with the app.
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$nepalGeo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/nepalGeo.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/places.ts [app-client] (ecmascript)");
;
;
const SC = 84, KX = 0.88, LON0 = 80, LAT1 = 30.5;
const projX = (lon)=>(lon - LON0) * KX * SC;
const projY = (lat)=>(LAT1 - lat) * SC;
const unprojX = (x)=>x / (KX * SC) + LON0;
const unprojY = (y)=>LAT1 - y / SC;
const NEPAL_W = Math.round(projX(88.3));
const NEPAL_H = Math.round(projY(26.3));
let POLYS = null;
function polys() {
    if (POLYS) return POLYS;
    POLYS = Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$nepalGeo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DISTRICT_PATH"]).map(([name, d])=>({
            name,
            rings: d.split("M").filter(Boolean).map((r)=>r.replace("Z", "").split("L").map((pt)=>pt.trim().split(" ").map(Number)))
        }));
    return POLYS;
}
const inRing = (x, y, r)=>{
    let c = false;
    for(let i = 0, j = r.length - 1; i < r.length; j = i++){
        const [xi, yi] = r[i], [xj, yj] = r[j];
        if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
};
function districtAt(lat, lon) {
    const x = projX(lon), y = projY(lat);
    for (const p of polys())if (p.rings.some((r)=>inRing(x, y, r))) return p.name;
    return null;
}
const dist2 = (la1, lo1, la2, lo2)=>{
    const k = Math.cos((la1 + la2) / 2 * Math.PI / 180);
    return (la1 - la2) ** 2 + ((lo1 - lo2) * k) ** 2;
};
function nearestLocals(lat, lon, n = 3, district) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PLACES"].filter((p)=>p.level === "city" && p.pt && (!district || p.parent === district)).map((p)=>[
            p,
            dist2(lat, lon, p.pt.lat, p.pt.lon)
        ]).sort((a, b)=>a[1] - b[1]).slice(0, n).map(([p])=>p);
}
function nearestCountry(lat, lon) {
    const c = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PLACES"].filter((p)=>p.level === "country").map((p)=>[
            p,
            dist2(lat, lon, p.lat, p.lon)
        ]).sort((a, b)=>a[1] - b[1])[0];
    return c ? c[0] : null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/gotra.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// The shared gotra / ved / pravar facts belong to the बराल line only. Someone born into another family (e.g. a daughter-in-law
// born Niraula) has her own birth family's gotra, so those facts must not be shown or written for her.
__turbopack_context__.s([
    "birthSurname",
    ()=>birthSurname,
    "isBaralByBirth",
    ()=>isBaralByBirth,
    "lastWord",
    ()=>lastWord
]);
function lastWord(name) {
    const raw = String(name || "");
    const hadPlaceholder = /<[^>]*>/.test(raw); // "<प्रकाश छोरो> निरौला": the word after it is the surname
    const w = raw.replace(/\([^)]*\)/g, " ").replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean);
    return w.length > 1 || hadPlaceholder && w.length === 1 ? w[w.length - 1] : "";
}
function birthSurname(g, p) {
    if (p.gender === "F") {
        const f = p.father_id ? g.byId[p.father_id] : undefined;
        return f ? lastWord(f.name) : "";
    }
    return lastWord(p.name);
}
const isBaralByBirth = (g, p)=>birthSurname(g, p) === "बराल";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/graph.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Family graph queries over the people list (ported from the original app.js).
__turbopack_context__.s([
    "ORDER",
    ()=>ORDER,
    "ROLE_L",
    ()=>ROLE_L,
    "computeAccess",
    ()=>computeAccess,
    "createGraph",
    ()=>createGraph,
    "hasClaim",
    ()=>hasClaim,
    "hasPos",
    ()=>hasPos,
    "makePerms",
    ()=>makePerms,
    "myPos",
    ()=>myPos,
    "myRoles",
    ()=>myRoles,
    "premiumGrand",
    ()=>premiumGrand
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$generation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/generation.ts [app-client] (ecmascript)");
;
const ROLE_L = {
    general: "सामान्य सदस्य",
    premium: "बंशज सदस्य",
    moderator: "मोडरेटर",
    admin: "एडमिन"
};
const ORDER = [
    "admin",
    "moderator",
    "premium",
    "general"
];
function createGraph(people, gen = []) {
    const genMap = Array.isArray(gen) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$generation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generationMap"])(people, gen) : gen;
    const byId = Object.fromEntries(people.map((p)=>[
            p.id,
            p
        ]));
    const hasParents = (p)=>!!(p.father_id || p.mother_id);
    const spouseIds = (p)=>[
            p.spouse_id,
            ...p.more_spouse_ids || []
        ].filter((id)=>!!id && !!byId[id]);
    const spousesOf = spouseIds;
    const byBirth = (a, b)=>(a.birth_bs || "9999").localeCompare(b.birth_bs || "9999") || String(a.created_at).localeCompare(String(b.created_at));
    /** Children of p; when p and their single spouse are mutual single spouses, the spouse's children too. */ const kidsOf = (p)=>{
        const sp = spousesOf(p);
        const s = sp.length === 1 ? byId[sp[0]] : null;
        const both = !!s && spousesOf(s).length === 1 && spousesOf(s)[0] === p.id;
        return people.filter((c)=>c.father_id === p.id || c.mother_id === p.id || both && s && (c.father_id === s.id || c.mother_id === s.id));
    };
    const addrOf = (p)=>p.address || (spousesOf(p).length === 1 ? byId[spousesOf(p)[0]]?.address : "") || p.birth_place || "";
    const isMarriedIn = (p)=>{
        const s = p.spouse_id ? byId[p.spouse_id] : undefined;
        if (!s || p.more_spouse_ids?.length) return false;
        return !!(hasParents(s) || s.more_spouse_ids?.length || s.id < p.id);
    };
    const sibsOf = (x)=>people.filter((y)=>y.id !== x.id && (x.father_id && y.father_id === x.father_id || x.mother_id && y.mother_id === x.mother_id));
    /** Everyone connected to ids by ancestry/descent (with spouses). */ const branchOf = (ids)=>{
        const S = new Set();
        const addSp = (p)=>spousesOf(p).forEach((s)=>S.add(s));
        const up = (id)=>{
            const p = id ? byId[id] : undefined;
            if (!p || S.has(p.id)) return;
            S.add(p.id);
            addSp(p);
            up(p.father_id);
            up(p.mother_id);
        };
        const down = (id)=>people.filter((c)=>c.father_id === id || c.mother_id === id).forEach((c)=>{
                if (!S.has(c.id)) {
                    S.add(c.id);
                    addSp(c);
                    down(c.id);
                }
            });
        ids.forEach((id)=>{
            up(id);
            down(id);
            const p = byId[id];
            if (p) spousesOf(p).forEach(down);
        });
        return S;
    };
    /** id, their spouses and all descendants (with spouses). */ const downSet = (id, S = new Set())=>{
        const p = byId[id];
        if (!p || S.has(id)) return S;
        S.add(id);
        spousesOf(p).forEach((x)=>S.add(x));
        people.filter((c)=>c.father_id === id || c.mother_id === id).forEach((c)=>downSet(c.id, S));
        return S;
    };
    /** Ancestors of id with generation distance (id itself = 0). */ const ancUp = (id)=>{
        const M = {
            [id]: 0
        };
        const q = [
            id
        ];
        while(q.length){
            const x = q.shift();
            const p = byId[x];
            [
                p?.father_id,
                p?.mother_id
            ].forEach((a)=>{
                if (a && byId[a] && M[a] === undefined) {
                    M[a] = M[x] + 1;
                    q.push(a);
                }
            });
        }
        return M;
    };
    /** Married if: has a spouse, has children, has a marriage date, or carries married/maiden name (the form's "विवाहित हो" tick). */ const isMarriedP = (p)=>spouseIds(p).length > 0 || !!(p.marriage_bs || p.married_name || p.maiden_name) || people.some((c)=>c.father_id === p.id || c.mother_id === p.id);
    return {
        people,
        byId,
        isMarriedP,
        hasParents,
        spousesOf,
        byBirth,
        kidsOf,
        addrOf,
        isMarriedIn,
        sibsOf,
        branchOf,
        /** generation number set by the admin's anchors (undefined when no anchor reaches this person) */ genOf: (id)=>genMap[id],
        genMap,
        downSet,
        ancUp
    };
}
function myRoles(me) {
    const r = new Set(me?.roles || []);
    if (me?.role === "admin") ORDER.forEach((x)=>r.add(x));
    else if (me?.role === "member" && !r.size) r.add("general");
    return ORDER.filter((x)=>r.has(x));
}
const hasPos = (u)=>!!(u?.position_person_id || u?.position_parent_id || u?.position_grand_id);
const hasClaim = (u)=>!!(u?.claim_father || u?.claim_grand);
const myPos = (me)=>me?.position_person_id || me?.position_parent_id || me?.position_grand_id || null;
function premiumGrand(g, me) {
    const { byId } = g;
    const m = me.position_person_id ? byId[me.position_person_id] : undefined;
    const pa = me.position_parent_id ? byId[me.position_parent_id] : undefined;
    const gr = me.position_grand_id ? byId[me.position_grand_id] : undefined;
    const f = m ? m.father_id ? byId[m.father_id] : undefined : pa ? pa.gender === "F" ? pa.spouse_id ? byId[pa.spouse_id] : undefined : pa : undefined;
    return gr || (f?.father_id ? byId[f.father_id] : undefined) || f || null;
}
function computeAccess(g, me, act) {
    let acc = null;
    let edits = null;
    if (!me) return {
        acc,
        edits
    };
    if (g.people.some((p)=>p.is_locked)) acc = new Set(g.people.filter((p)=>!p.is_locked).map((p)=>p.id));
    if (act === "premium") {
        // anything visible may be changed; inside the own branch (below the grandfather) it applies at once, elsewhere it needs approval
        edits = new Set(g.people.filter((p)=>!p.is_locked).map((p)=>p.id));
    } else if (act === "general") {
        // own record and immediate family; always needs approval
        const own = me.position_person_id ? g.byId[me.position_person_id] : undefined;
        edits = new Set();
        if (own) {
            edits.add(own.id);
            g.spousesOf(own).forEach((s)=>edits.add(s));
            [
                own.father_id,
                own.mother_id
            ].forEach((x)=>x && edits.add(x));
            g.kidsOf(own).forEach((c)=>edits.add(c.id));
        }
    }
    return {
        acc,
        edits
    };
}
function makePerms(act, access) {
    const isAdm = act === "admin";
    const isStaff = act === "admin" || act === "moderator";
    const can = (id)=>!access.acc || access.acc.has(id);
    return {
        act,
        isAdm,
        isStaff,
        seesAll: act !== "general",
        can,
        canEdit: (id)=>isStaff || (act === "premium" || act === "general") && !!access.edits && access.edits.has(id),
        nm: (p)=>can(p.id) ? p.name : "••••••"
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/hidden.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "लुकाइएको सदस्य": an admin can hide a person. The server never sends them to anyone but an admin acting as admin, and
// anything that leaves the screen (printed charts, life-sheets, wall posters, PDF/Excel for people) is built from
// printable(): hidden people are dropped, and every link to them (parent, spouse) is cut, so they appear nowhere.
__turbopack_context__.s([
    "isHidden",
    ()=>isHidden,
    "printable",
    ()=>printable
]);
const isHidden = (p)=>!!p?.hidden;
function printable(people) {
    const hid = new Set(people.filter((p)=>p.hidden).map((p)=>p.id));
    if (!hid.size) return people;
    return people.filter((p)=>!hid.has(p.id)).map((p)=>{
        const touched = p.father_id && hid.has(p.father_id) || p.mother_id && hid.has(p.mother_id) || p.spouse_id && hid.has(p.spouse_id) || p.more_spouse_ids?.some((i)=>hid.has(i));
        if (!touched) return p;
        return {
            ...p,
            father_id: p.father_id && hid.has(p.father_id) ? null : p.father_id,
            mother_id: p.mother_id && hid.has(p.mother_id) ? null : p.mother_id,
            spouse_id: p.spouse_id && hid.has(p.spouse_id) ? null : p.spouse_id,
            more_spouse_ids: p.more_spouse_ids ? p.more_spouse_ids.filter((i)=>!hid.has(i)) : p.more_spouse_ids
        };
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/highlights.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "जीवन-विवरण": short facts written for the life summary (hobby, art & music, publications, social roles, honours...).
// Stored as people.highlights; the server cleans it (clean_highlights) and the AI summary / biography reads it.
__turbopack_context__.s([
    "HL_KINDS",
    ()=>HL_KINDS,
    "HL_MAX",
    ()=>HL_MAX,
    "cleanHighlights",
    ()=>cleanHighlights,
    "hlKey",
    ()=>hlKey,
    "hlLabel",
    ()=>hlLabel,
    "hlPrompt",
    ()=>hlPrompt
]);
const HL_KINDS = [
    {
        k: "hobby",
        l: "रुचि / शौक",
        ph: "जस्तै: बगैँचा लगाउने, यात्रा"
    },
    {
        k: "art",
        l: "कला / संगीत",
        ph: "जस्तै: गायक, तबला वादक"
    },
    {
        k: "pub",
        l: "प्रकाशन / लेख",
        ph: "जस्तै: \"नेपाली लोकगीत\" शोधपत्र, पुस्तक"
    },
    {
        k: "social",
        l: "सामाजिक भूमिका",
        ph: "जस्तै: टोल विकास समितिका अध्यक्ष"
    },
    {
        k: "award",
        l: "सम्मान / पुरस्कार",
        ph: "जस्तै: उत्कृष्ट शिक्षक सम्मान"
    },
    {
        k: "contrib",
        l: "योगदान",
        ph: "जस्तै: गाउँमा पुस्तकालय स्थापना"
    },
    {
        k: "other",
        l: "अन्य",
        ph: "अरू उल्लेखनीय कुरा"
    }
];
const HL_MAX = HL_KINDS.length; // each kind (section) is filled once
const hlLabel = (k)=>HL_KINDS.find((x)=>x.k === k)?.l || "अन्य";
function cleanHighlights(l) {
    return (l || []).map((h)=>({
            k: HL_KINDS.some((x)=>x.k === h.k) ? h.k : "other",
            t: (h.t || "").trim().slice(0, 200),
            ...(h.d || "").trim() ? {
                d: (h.d || "").trim().slice(0, 600)
            } : {},
            .../^https?:\/\//i.test((h.u || "").trim()) ? {
                u: (h.u || "").trim().slice(0, 300)
            } : {}
        })).filter((h)=>h.t).slice(0, HL_MAX);
}
const hlKey = (l)=>JSON.stringify(cleanHighlights(l));
function hlPrompt(l) {
    const by = {};
    cleanHighlights(l).forEach((h)=>(by[h.k] ||= []).push(h.d ? `${h.t} — ${h.d}` : h.t));
    return HL_KINDS.filter((x)=>by[x.k]).map((x)=>`${x.l}: ${by[x.k].join("; ")}`).join("\n");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/householdPoster.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "एकाघर वंशवृक्ष" — one household drawn as a real tree, royal style (cream paper, gold frames, ♥ seal on each couple).
// Rows: grandparents → parents → the person, brothers and sisters → their children and the brothers' children (nephews, nieces).
// Every branch leaves from the ♥ seal of the couple (never from one card) and joins its children with one bus line.
// Daughters of the house are drawn alone (no husband, no children); the person's own spouse and children always are.
__turbopack_context__.s([
    "householdPosterSvg",
    ()=>householdPosterSvg,
    "posterRel",
    ()=>posterRel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
const CW = 150; // slot of one person (frame 116 wide)
const FW = 116, FH = 136;
const CH = 190; // frame + name band + kinship word
const GAPC = 64; // between the two people of a couple (the seal sits here)
const SP = 56; // between units
const PITCH = 300;
const GOLD = "#b8892f", GOLD2 = "#e6cf8f", INK = "#2f3b25", PAPER = "#fbf5e6", LINE = "#c9a24a", SELF = "#c4552f", BRONZE = "#8a6d3b";
const F = 'font-family="Noto Sans Devanagari, sans-serif"';
const esc = (s)=>s.replace(/[&<>"']/g, (c)=>({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
const cut = (s, n)=>Array.from(s).length > n ? Array.from(s).slice(0, n - 1).join("") + "…" : s;
const isSlot = (x)=>"slot" in x;
const unitW = (n)=>n * CW + (n - 1) * GAPC;
const cx = (u, i)=>u.x + i * (CW + GAPC) + CW / 2;
const anchor = (u)=>u.x + u.w / 2;
function posterRel(g, id, selfLabel = "म") {
    const me = g.byId[id];
    const R = {};
    if (!me) return R;
    const F = (p)=>p.gender === "F";
    R[me.id] = selfLabel;
    const at = (i)=>i ? g.byId[i] : undefined;
    const father = at(me.father_id), mother = at(me.mother_id);
    if (father) R[father.id] = "बुबा";
    if (mother) R[mother.id] = "आमा";
    const gp = father ?? mother;
    [
        at(gp?.father_id),
        at(gp?.mother_id)
    ].forEach((x)=>x && (R[x.id] = F(x) ? "हजुरआमा" : "हजुरबुबा"));
    g.spousesOf(me).forEach((s)=>g.byId[s] && (R[s] = F(g.byId[s]) ? "श्रीमती" : "श्रीमान"));
    g.sibsOf(me).forEach((x)=>{
        const older = me.birth_bs && x.birth_bs ? x.birth_bs < me.birth_bs : null;
        R[x.id] = F(x) ? older === null ? "दिदीबहिनी" : older ? "दिदी" : "बहिनी" : older === null ? "दाजुभाइ" : older ? "दाजु" : "भाइ";
        g.spousesOf(x).forEach((s)=>g.byId[s] && !R[s] && (R[s] = "जीवनसाथी"));
        g.kidsOf(x).forEach((k)=>R[k.id] = F(k) ? "भतिजी" : "भतिजो");
    });
    g.kidsOf(me).forEach((k)=>R[k.id] = F(k) ? "छोरी" : "छोरा");
    return R;
}
const fitTitle = (t)=>Math.max(34, Math.min(52, Math.floor(560 / Math.max(1, Array.from(t).length * 0.6))));
function householdPosterSvg(g, meId, o) {
    const me = g.byId[meId];
    const photos = o.photos || {};
    const rel = o.rel ?? posterRel(g, meId);
    const at = (i)=>i ? g.byId[i] : undefined;
    const spousesOf = (p)=>g.spousesOf(p).map((i)=>g.byId[i]).filter(Boolean);
    const empty = ()=>({
            svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" width="10" height="10"/>`,
            w: 10,
            h: 10,
            width: 10,
            height: 10,
            count: 0,
            ids: []
        });
    if (!me) return empty();
    // ---- who goes in which row ----
    const sl = !!o.slots;
    const slot = (k, label, off = false)=>({
            slot: k,
            label,
            off
        });
    const father = at(me.father_id), mother = at(me.mother_id);
    const par = father ?? mother;
    const gpU = par ? [
        at(par.father_id) ?? (sl ? slot("gf", "हजुरबुबा") : null),
        at(par.mother_id) ?? (sl ? slot("gm", "हजुरआमा") : null)
    ].filter((x)=>!!x) : sl ? [
        slot("gf", "हजुरबुबा", true),
        slot("gm", "हजुरआमा", true)
    ] : [];
    const parU = [
        father ?? (sl ? slot("father", "बुबा") : null),
        mother ?? (sl ? slot("mother", "आमा") : null)
    ].filter((x)=>!!x);
    const unitOf = (p, sps, kids, extra = [])=>{
        const left = p.gender === "F" && sps.length > 0;
        return {
            people: left ? [
                sps[0],
                p,
                ...sps.slice(1)
            ] : [
                p,
                ...sps,
                ...extra
            ],
            blood: left ? 1 : 0,
            kids,
            x: 0,
            w: 0
        };
    };
    const sibs = g.sibsOf(me).slice().sort(g.byBirth);
    const kidsOf = (p)=>g.kidsOf(p).slice().sort(g.byBirth);
    const row3 = [
        me,
        ...sibs
    ].sort(g.byBirth).map((p)=>{
        if (p.id === me.id) {
            const sps = spousesOf(p);
            const k = kidsOf(p);
            return unitOf(p, sps, k.length || !sl ? k : [
                slot("kid", "छोराछोरी")
            ], !sps.length && sl && p.is_living !== false ? [
                slot("spouse", "पति/पत्नी")
            ] : []);
        }
        return p.gender === "F" ? unitOf(p, [], []) : unitOf(p, spousesOf(p), kidsOf(p));
    });
    if (sl) row3.push({
        people: [
            slot("sib", "दाजुभाइ-बहिनी", !par)
        ],
        blood: 0,
        kids: [],
        x: 0,
        w: 0
    });
    const row1 = gpU.length ? {
        people: gpU,
        blood: -1,
        kids: [],
        x: 0,
        w: 0
    } : null;
    const bi = par ? parU.findIndex((x)=>!isSlot(x) && x.id === par.id) : 0;
    const row2 = parU.length ? {
        people: parU,
        blood: Math.max(0, bi),
        kids: [],
        x: 0,
        w: 0
    } : null;
    [
        row1,
        row2
    ].forEach((u)=>u && (u.w = unitW(u.people.length), u.blood = Math.max(0, u.blood)));
    // ---- horizontal layout: row 3 centred on 0, children under their parent, pushed apart when they would touch ----
    let x0 = 0;
    row3.forEach((u)=>{
        u.w = unitW(u.people.length);
        u.x = x0;
        x0 += u.w + SP;
    });
    const span3 = x0 - SP;
    row3.forEach((u)=>u.x -= span3 / 2);
    const kidGroups = row3.filter((u)=>u.kids.length).map((u)=>({
            u,
            x: 0,
            w: unitW(u.kids.length)
        }));
    let edge = -Infinity;
    kidGroups.forEach((k)=>{
        k.x = Math.max(anchor(k.u) - k.w / 2, edge === -Infinity ? -Infinity : edge + SP);
        edge = k.x + k.w;
    });
    // keep the bus above them centred on the parent: shift groups left together when the last one was pushed right
    const over = kidGroups.length ? kidGroups.reduce((a, k)=>a + (k.x + k.w / 2 - anchor(k.u)), 0) / kidGroups.length : 0;
    kidGroups.forEach((k)=>k.x -= over);
    // the blood-line of row 3 lands under the parents; they sit above the middle of the row
    const mid3 = (Math.min(...row3.map((u)=>cx(u, u.blood))) + Math.max(...row3.map((u)=>cx(u, u.blood)))) / 2;
    [
        row1,
        row2
    ].forEach((u)=>u && (u.x = mid3 - u.w / 2));
    // the grandparents sit above the person that carries the line (the father), so the line down is straight
    if (row1 && row2) row1.x = cx(row2, row2.blood) - row1.w / 2;
    if (row1 && row2 && row1.people.length === 1) row1.x = cx(row2, row2.blood) - CW / 2;
    const lo = Math.min(...[
        row1,
        row2,
        ...row3
    ].filter((u)=>!!u).map((u)=>u.x), ...kidGroups.map((k)=>k.x));
    const hi = Math.max(...[
        row1,
        row2,
        ...row3
    ].filter((u)=>!!u).map((u)=>u.x + u.w), ...kidGroups.map((k)=>k.x + k.w));
    const W = hi - lo;
    // ---- rows ----
    const y1 = 0, y2 = row1 ? PITCH : 0, y3 = row2 ? y2 + PITCH : row1 ? PITCH : 0, y4 = y3 + PITCH;
    const ids = [];
    let body = "";
    const line = (d)=>`<path d="${d}" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const heart = (x, y)=>`<g transform="translate(${x} ${y})"><circle r="17" fill="${PAPER}" stroke="${GOLD}" stroke-width="3"/><path d="M0 8 C-14 -2 -8 -13 0 -6 C8 -13 14 -2 0 8Z" fill="#b5483a"/></g>`;
    const slotCard = (sk, x, y)=>{
        const fx = x + (CW - FW) / 2, mx = x + CW / 2;
        const c = sk.off ? "#b9b2a0" : GOLD;
        return `<g data-slot="${sk.off ? "x-" : ""}${sk.slot}" style="cursor:pointer"><rect x="${fx}" y="${y}" width="${FW}" height="${FH}" rx="10" fill="${sk.off ? "#f3efe3" : "#fffaf0"}" stroke="${c}" stroke-width="3.5" stroke-dasharray="9 7"/>` + `<circle cx="${mx}" cy="${y + 52}" r="23" fill="none" stroke="${c}" stroke-width="3"/><path d="M${mx - 11} ${y + 52}H${mx + 11}M${mx} ${y + 41}V${y + 63}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` + `<text x="${mx}" y="${y + 102}" text-anchor="middle" ${F} font-size="15" font-weight="700" fill="${sk.off ? "#a79f8a" : "#7a5a1c"}">${sk.off ? "टुटेको हाँगा" : "थप्नुहोस्"}</text>` + `<text x="${mx}" y="${y + FH + 30}" text-anchor="middle" ${F} font-size="15" font-weight="700" fill="${sk.off ? "#a79f8a" : "#7a5a1c"}">${esc(cut(sk.label, 16))}</text></g>`;
    };
    const card = (it, x, y)=>{
        if (isSlot(it)) return slotCard(it, x, y);
        const p = it;
        ids.push(p.id);
        const self = p.id === me.id;
        const col = self ? SELF : p.is_living === false ? BRONZE : GOLD;
        const fx = x + (CW - FW) / 2, mx = x + CW / 2;
        const ph = photos[p.id];
        const face = ph ? `<clipPath id="c${ids.length}"><rect x="${fx}" y="${y}" width="${FW}" height="${FH}" rx="10"/></clipPath><image href="${ph}" x="${fx}" y="${y}" width="${FW}" height="${FH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#c${ids.length})"/>` : `<circle cx="${mx}" cy="${y + 52}" r="22" fill="${col}" fill-opacity=".45"/><path d="M${mx - 44} ${y + FH - 4} Q${mx} ${y + 62} ${mx + 44} ${y + FH - 4}Z" fill="${col}" fill-opacity=".45"/>`;
        const name = o.nm(p);
        const by = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs), dy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.death_bs);
        const r = [
            rel[p.id],
            by ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(by)}${p.is_living === false ? `–${dy ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(dy) : "…"}` : ""}` : p.is_living === false ? "दिवंगत" : ""
        ].filter(Boolean).join(" · ");
        return `<rect x="${fx - 6}" y="${y - 6}" width="${FW + 12}" height="${FH + 12}" rx="14" fill="none" stroke="${GOLD2}" stroke-width="2"/>` + `<rect x="${fx}" y="${y}" width="${FW}" height="${FH}" rx="10" fill="#f3ead2" filter="url(#sh)"/>${face}<rect x="${fx}" y="${y}" width="${FW}" height="${FH}" rx="10" fill="none" stroke="${col}" stroke-width="${self ? 6 : 5}"/>` + `<rect x="${fx - 4}" y="${y + FH - 10}" width="${FW + 8}" height="30" rx="7" fill="${INK}"/>` + `<text x="${mx}" y="${y + FH + 11}" text-anchor="middle" ${F} font-size="${Array.from(name).length > 11 ? 14.5 : 17}" font-weight="700" fill="#fbf1d2">${esc(cut(name, 15))}</text>` + (r ? `<text x="${mx}" y="${y + FH + 42}" text-anchor="middle" ${F} font-size="14" fill="#7a5a1c">${esc(cut(r, 20))}</text>` : "");
    };
    const drawUnit = (u, y)=>{
        u.people.forEach((p, i)=>body += card(p, u.x + i * (CW + GAPC), y));
        for(let i = 1; i < u.people.length; i++){
            const hx = u.x + i * (CW + GAPC) - GAPC / 2;
            body += line(`M${hx - GAPC / 2 + 24} ${y + 68}H${hx + GAPC / 2 - 24}`) + heart(hx, y + 68);
        }
    };
    /** where a branch leaves the unit: from the ♥ seal for a couple, under the name for one person */ const out = (u, y)=>u.people.length > 1 ? {
            x: u.x + CW + GAPC / 2,
            y: y + 68 + 17
        } : {
            x: u.x + CW / 2,
            y: y + CH
        };
    /** one bus from a parent point down to children at `ty` */ const bus = (from, xs, ty, by)=>{
        const lo2 = Math.min(from.x, ...xs), hi2 = Math.max(from.x, ...xs);
        let d = `M${from.x} ${from.y}V${by}`;
        if (hi2 > lo2) d += `M${lo2} ${by}H${hi2}`;
        xs.forEach((x)=>d += `M${x} ${by}V${ty}`);
        return line(d);
    };
    if (row1) drawUnit(row1, y1);
    if (row2) drawUnit(row2, y2);
    row3.forEach((u)=>drawUnit(u, y3));
    kidGroups.forEach((k)=>k.u.kids.forEach((p, i)=>body += card(p, k.x + i * (CW + GAPC), y4)));
    const real = (u)=>!!u && u.people.some((x)=>!isSlot(x));
    if (row1 && row2 && par) body += bus(out(row1, y1), [
        cx(row2, row2.blood)
    ], y2 - 8, y1 + CH + 55);
    if (row2 && real(row2)) body += bus(out(row2, y2), row3.map((u)=>cx(u, u.blood)), y3 - 8, y2 + CH + 55);
    kidGroups.forEach((k)=>real(k.u) && (body += bus(out(k.u, y3), k.u.kids.map((_, i)=>k.x + i * (CW + GAPC) + CW / 2), y4 - 8, y3 + CH + 55)));
    const hasKids = kidGroups.length > 0;
    const bodyH = (hasKids ? y4 : y3) + CH + 20;
    // ---- the page ----
    if (o.screen) {
        const m = 30;
        const Wd = Math.round(W + m * 2), Hd = Math.round(bodyH + m * 2);
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Wd} ${Hd}" width="${Wd}" height="${Hd}"><defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#8a6d3b" flood-opacity=".28"/></filter></defs><rect width="${Wd}" height="${Hd}" rx="18" fill="${PAPER}"/><rect x="8" y="8" width="${Wd - 16}" height="${Hd - 16}" rx="14" fill="none" stroke="${GOLD2}" stroke-width="3"/><g transform="translate(${m - lo} ${m + 8})">${body}</g></svg>`;
        return {
            svg,
            w: Wd,
            h: Hd,
            width: Wd,
            height: Hd,
            count: ids.length,
            ids
        };
    }
    const PW = 1240;
    const top = 270;
    const sc = Math.min(1.1, (PW - 220) / Math.max(W, 1));
    const H = Math.max(1754, Math.round(top + bodyH * sc + 170));
    const oy = top + Math.max(0, (H - top - 170 - bodyH * sc) / 2.5);
    const ox = PW / 2 - (lo + hi) / 2 * sc;
    const title = o.title || "वंशवृक्ष";
    const orn = [
        [
            60,
            60,
            1,
            1
        ],
        [
            PW - 60,
            60,
            -1,
            1
        ],
        [
            60,
            H - 60,
            1,
            -1
        ],
        [
            PW - 60,
            H - 60,
            -1,
            -1
        ]
    ].map(([x, y, a, b])=>`<path d="M${x} ${y + b * 70}Q${x} ${y} ${x + a * 70} ${y}" fill="none" stroke="${GOLD}" stroke-width="4"/><circle cx="${x + a * 14}" cy="${y + b * 14}" r="6" fill="${GOLD}"/>`).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PW} ${H}" width="${PW}" height="${H}">
<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#8a6d3b" flood-opacity=".28"/></filter></defs>
<rect width="${PW}" height="${H}" fill="${PAPER}"/>
<rect x="22" y="22" width="${PW - 44}" height="${H - 44}" rx="22" fill="none" stroke="${GOLD}" stroke-width="5"/><rect x="40" y="40" width="${PW - 80}" height="${H - 80}" rx="14" fill="none" stroke="${GOLD2}" stroke-width="2"/>${orn}
<rect x="${PW / 2 - 330}" y="90" width="660" height="92" rx="16" fill="${INK}"/>
<text x="${PW / 2}" y="${90 + 46 + fitTitle(title) * 0.35}" text-anchor="middle" ${F} font-size="${fitTitle(title)}" font-weight="800" fill="#f6e2a4">${esc(title)}</text>
<text x="${PW / 2}" y="222" text-anchor="middle" ${F} font-size="20" fill="#7a5a1c">हजुरबुबा-हजुरआमादेखि भतिजा-भतिजीसम्म · एकाघर</text>
<g transform="translate(${ox.toFixed(1)} ${oy.toFixed(1)}) scale(${sc.toFixed(4)})">${body}</g>
${o.stamp ? `<text x="${PW / 2}" y="${H - 62}" text-anchor="middle" ${F} font-size="15" fill="#9a8a62">${esc(o.stamp.line)}</text>` : ""}
</svg>`;
    return {
        svg,
        w: PW,
        h: H,
        width: PW,
        height: H,
        count: ids.length,
        ids
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/importer.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Import: converts spreadsheet/JSON rows into import_people payloads and a before/after preview.
// Ported from the original app.js (importRows / previewImport).
__turbopack_context__.s([
    "IMPORT_LABELS",
    ()=>IMPORT_LABELS,
    "diffImport",
    ()=>diffImport,
    "parseImportRows",
    ()=>parseImportRows,
    "readImportFile",
    ()=>readImportFile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/exporters.ts [app-client] (ecmascript)");
;
;
const GMAP = {
    m: "M",
    male: "M",
    "पुरुष": "M",
    "छोरा": "M",
    f: "F",
    female: "F",
    "महिला": "F",
    "छोरी": "F",
    o: "O",
    "अन्य": "O"
};
const NO = [
    "false",
    "0",
    "no",
    "n",
    "होइन",
    "मृत",
    "dead"
];
const UUIDRE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function parseImportRows(g, raw) {
    let dateWarn = 0;
    const cell = (v)=>{
        if (v instanceof Date) {
            dateWarn++;
            return `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, "0")}-${String(v.getDate()).padStart(2, "0")}`;
        }
        return String(v ?? "").trim();
    };
    const rows = (raw || []).map((r)=>{
        const o = {};
        Object.keys(r).forEach((k)=>o[k.trim().toLowerCase()] = r[k]);
        return o;
    }).filter((o)=>Object.values(o).some((v)=>cell(v)));
    if (!rows.length) throw new Error("फाइलमा कुनै पङ्क्ति भेटिएन");
    rows.forEach((o, i)=>{
        o._row = i + 2;
        o._id = cell(o.id) || "new" + (i + 1);
        if (!cell(o.name)) throw new Error(`पङ्क्ति ${o._row}: नाम खाली छ`);
    });
    const ids = new Set(rows.map((o)=>o._id));
    if (ids.size !== rows.length) throw new Error("id दोहोरिएको छ");
    const cand = {};
    rows.forEach((o)=>(cand[cell(o.name)] ||= []).push(o._id));
    g.people.filter((p)=>!ids.has(p.id)).forEach((p)=>(cand[p.name] ||= []).push(p.id));
    const ref = (v, o, what)=>{
        const s = cell(v);
        if (!s) return "";
        if (ids.has(s) || UUIDRE.test(s)) return s;
        const m = cand[s];
        if (!m) throw new Error(`पङ्क्ति ${o._row}: ${what} "${s}" भेटिएन`);
        if (m.length > 1) throw new Error(`पङ्क्ति ${o._row}: ${what} "${s}" नाम दोहोरिएको छ — नामको सट्टा id लेख्नुहोस्`);
        return m[0];
    };
    const out = rows.map((o)=>{
        const sps = [
            ...cell(o.spouse || o.spouse_id).split(/\s*[;|；]\s*/),
            ...Array.isArray(o.more_spouse_ids) ? o.more_spouse_ids.map(String) : []
        ].filter(Boolean).map((s)=>ref(s, o, "पति/पत्नी"));
        const gv = cell(o.gender);
        return {
            id: o._id,
            name: cell(o.name),
            gender: GMAP[gv.toLowerCase()] || ([
                "M",
                "F",
                "O"
            ].includes(gv) ? gv : ""),
            father_id: ref(o.father || o.father_id, o, "बुबा"),
            mother_id: ref(o.mother || o.mother_id, o, "आमा"),
            spouse_id: sps[0] || "",
            more_spouse_ids: sps.slice(1),
            is_living: !NO.includes(cell(o.is_living).toLowerCase()),
            birth_bs: cell(o.birth_bs),
            death_bs: cell(o.death_bs),
            phone: cell(o.phone),
            address: cell(o.address),
            notes: cell(o.notes),
            death_place: cell(o.death_place),
            education: cell(o.education),
            occupation: cell(o.occupation),
            marriage_bs: cell(o.marriage_bs)
        };
    });
    return {
        rows: out,
        dateWarn
    };
}
async function readImportFile(f) {
    const n = f.name.toLowerCase();
    if (n.endsWith(".json")) {
        const raw = JSON.parse(await f.text());
        return Array.isArray(raw) ? raw : raw.people;
    }
    const XLSX = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadXLSX"])();
    const csv = n.endsWith(".csv");
    const wb = XLSX.read(csv ? (await f.text()).replace(/^﻿/, "") : await f.arrayBuffer(), {
        type: csv ? "string" : "array",
        cellDates: !csv,
        raw: csv
    });
    return XLSX.utils.sheet_to_json(wb.Sheets["वंशावली"] || wb.Sheets[wb.SheetNames[0]], {
        defval: "",
        raw: true
    });
}
const IMPORT_LABELS = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL"],
    father: "बुबा",
    mother: "आमा",
    spouse: "पति/पत्नी"
};
const KEYS = [
    "name",
    "gender",
    "father",
    "mother",
    "spouse",
    "is_living",
    "birth_bs",
    "death_bs",
    "phone",
    "address",
    "notes",
    "death_place",
    "education",
    "occupation",
    "marriage_bs"
];
const G_NE = {
    M: "पुरुष",
    F: "महिला",
    O: "अन्य"
};
function diffImport(g, out) {
    const { byId, spousesOf } = g;
    const nameOf = (id)=>id ? byId[id]?.name || out.find((o)=>o.id === id)?.name || "?" : "";
    const viewImp = (o)=>({
            name: o.name || "",
            gender: G_NE[o.gender] || "",
            father: nameOf(o.father_id),
            mother: nameOf(o.mother_id),
            spouse: [
                o.spouse_id,
                ...o.more_spouse_ids || []
            ].filter(Boolean).map(nameOf).join("; "),
            is_living: o.is_living === false ? "होइन" : "हो",
            birth_bs: o.birth_bs || "",
            death_bs: o.death_bs || "",
            phone: o.phone || "",
            address: o.address || "",
            notes: o.notes || "",
            death_place: o.death_place || "",
            education: o.education || "",
            occupation: o.occupation || "",
            marriage_bs: o.marriage_bs || ""
        });
    const viewOld = (p)=>({
            name: p.name || "",
            gender: G_NE[p.gender || ""] || "",
            father: nameOf(p.father_id),
            mother: nameOf(p.mother_id),
            spouse: spousesOf(p).map(nameOf).join("; "),
            is_living: p.is_living === false ? "होइन" : "हो",
            birth_bs: p.birth_bs || "",
            death_bs: p.death_bs || "",
            phone: p.phone || "",
            address: p.address || "",
            notes: p.notes || "",
            death_place: p.death_place || "",
            education: p.education || "",
            occupation: p.occupation || "",
            marriage_bs: p.marriage_bs || ""
        });
    const add = [];
    const chg = [];
    let same = 0;
    let cleared = 0;
    out.forEach((o)=>{
        const p = byId[o.id];
        const nv = viewImp(o);
        if (!p) {
            add.push(nv);
            return;
        }
        const ov = viewOld(p);
        const ch = KEYS.filter((k)=>ov[k] !== nv[k]).map((k)=>({
                k,
                a: ov[k],
                b: nv[k]
            }));
        if (!ch.length) {
            same++;
            return;
        }
        cleared += ch.filter((c)=>c.a && !c.b).length;
        chg.push({
            n: ov.name,
            ch
        });
    });
    return {
        add,
        chg,
        same,
        cleared
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/intro.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Content of the "बंश परिचय" tab. Every claim carries a confidence tag so readers can tell
// what a written source supports from what is family tradition or still unverified.
/** src: the family's own paper/vamsha-vriksha; web: an outside genealogy source says so; tradition: family tradition, no independent source found; open: unverified */ __turbopack_context__.s([
    "BASIS",
    ()=>BASIS,
    "BROTHERS",
    ()=>BROTHERS,
    "DOCS",
    ()=>DOCS,
    "FIXES",
    ()=>FIXES,
    "GOTRA_SURNAMES",
    ()=>GOTRA_SURNAMES,
    "IDENTITY",
    ()=>IDENTITY,
    "LADDER",
    ()=>LADDER,
    "ROUTE",
    ()=>ROUTE,
    "SOURCES",
    ()=>SOURCES,
    "SPREAD",
    ()=>SPREAD,
    "STAGES",
    ()=>STAGES
]);
const BASIS = {
    paper: {
        l: "हस्तलिखित स्रोत",
        t: "परिवारको आफ्नै लिखित कागजमा देखिएको"
    },
    web: {
        l: "बाहिरी स्रोत",
        t: "कम्तीमा एउटा वंशावली स्रोतले उस्तै भनेको"
    },
    tradition: {
        l: "परम्परा",
        t: "पारिवारिक मान्यता भएको तर स्वतन्त्र प्रमाण नभेटिएको"
    },
    open: {
        l: "पुष्टि बाँकी",
        t: "जानकारीको पुष्टि बाँकी, फरक स्रोत अनुसार फरक-फरक जानकारी भेटिएको"
    }
};
const GOTRA_SURNAMES = [
    "बराल",
    "नेपाल",
    "खनाल",
    "सुतार कार्की",
    "आपागाईं",
    "पण्डित",
    "बरालईली",
    "खत्री",
    "बर्देवा",
    "राटाटीगुली"
];
const IDENTITY = [
    {
        k: "गोत्र",
        v: "घृतकौशिक (कौशिक/विश्वामित्र परम्परा)",
        b: "web",
        note: "बराल, नेपाल, खनाल, सुतार कार्की आपागाईं, पण्डित, बरालईली, खत्री, बर्देवा र राटाटीगुली सबैको एउटै गोत्र भनिएको छ।"
    },
    {
        k: "वेद",
        v: "शुक्ल यजुर्वेद (वाजसनेयी) माध्यान्दिन",
        b: "tradition"
    },
    {
        k: "प्रवर",
        v: "विश्वामित्र, देवरात, औदल (परम्परागत)",
        b: "open",
        note: "प्रवरको नाम स्रोतअनुसार फरक पर्न सक्छ।"
    },
    {
        k: "सूत्र",
        v: "कात्यायन (शुक्ल यजुर्वेदको सामान्य सूत्र)",
        b: "open",
        note: "पुरानो लेखमा आपस्तम्ब भनिएको थियो, तर आपस्तम्ब कृष्ण यजुर्वेदको सूत्र भएको हुनाले यकिन गर्न बाँकी।"
    },
    {
        k: "थरको स्रोत",
        v: "अछामको ‘बारला’ गाउँ (बिर्ता); बारलाबाट बराल बनेको भनिन्छ",
        b: "web",
        note: "थरको नामकरणको कथा पारिवारिक/वंशावली स्रोतमा आधारित"
    },
    {
        k: "लिखित वंशवृक्ष",
        v: "वि.सं. २०३४, काशी — पं. शिवराज शर्मा",
        b: "paper",
        note: "श्लोकको 'वेदाग्निशून्यद्वय' अंक दायाँबाट बायाँ पढ्दा २०३४ हुन्छ।"
    }
];
const LADDER = [
    {
        n: "अनुक्रम दुवे",
        sub: "चौधौँ शताब्दीका आदिपुर्खा (कागजअनुसार)"
    },
    {
        n: "भट्ट (नाम थाहा नभएका) ×३",
        sub: "३ भट्ट पुस्ताको नाम थाहा नभएको"
    },
    {
        n: "लाल भट्ट"
    },
    {
        n: "अलाल भट्ट"
    },
    {
        n: "अबिर भट्ट"
    },
    {
        n: "वीर भट्ट"
    },
    {
        n: "जयतु बराल",
        sub: "यहाँबाट बराल बंशको सुरुवात भएको, खनाल र नेपालको पुस्ता यहींबाट छुट्टिएको"
    },
    {
        n: "काशीनाथ बराल"
    },
    {
        n: "मुसु बराल"
    },
    {
        n: "हाँसु बराल",
        sub: "यहाँबाट सम्पुर्ण शाखाको बिस्तार भएको"
    }
];
const STAGES = [
    {
        t: "१",
        era: "कागजको फेद · चौधौँ शताब्दी",
        h: "द्विवेदी (दुवे) उपाधि र शास्त्रीय पृष्ठभूमि",
        p: "संस्कृतको 'द्वि' (दुई) र 'वेद' मिलेर बनेको 'द्विवेदी' शब्दको अपभ्रंश रूप 'दुवे' हो, जसले दुई वेदको गहिरो अध्ययन र अध्यापन गर्ने विद्वान् ब्राह्मणलाई बुझाउँछ। वंशावली अभिलेखअनुसार घृतकौशिक गोत्रीय आदिपुर्खाहरू भारतको कन्नौज क्षेत्रबाट कुमाउँ–गढवाल हुँदै पश्चिम नेपालको कर्णाली (जुम्ला–सिञ्जा) क्षेत्र प्रवेश गर्दा यही शास्त्रीय विद्वत्ता, वेद–पुराणको ज्ञान र धार्मिक परम्पराका कारण 'दुवे' कहलिएका थिए, जुन पछि दरबारी सम्मानस्वरूप 'भट्ट' पदवी र मध्यकालमा बिर्ता प्राप्तिका चरण हुँदै बराल थरको विकाससँग जोडियो।",
        b: "tradition"
    },
    {
        t: "२",
        era: "काण्डका पुस्ता",
        h: "भट्ट पदवीको उत्पत्ति",
        p: "संस्कृत र वैदिक परम्परामा 'भट्ट' शब्दले महाविद्वान्, शास्त्रज्ञ वा पूज्य गुरु भन्ने सम्मानसूचक अर्थ दिन्छ, जुन वेद, पुराण र धर्मशास्त्रको गहिरो ज्ञान तथा शास्त्रार्थमा दखल राख्ने विद्वान् ब्राह्मणहरूलाई राजगुरु वा राजकीय सम्मानस्वरूप प्रदान गरिन्थ्यो। कन्नौज र कुमाउँ हुँदै जुम्ला (खस राज्य/सिञ्जा) प्रवेश गर्ने पुर्खाहरूको शास्त्रीय विद्वत्ता र दरबारी मर्यादालाई चिनाउन वि.सं. २०३४ को बराल वंशवृक्षमा यो पदवी प्रयोग गरिएको छ र पछि बिर्ता प्राप्तिका ऐतिहासिक चरण हुँदै यो क्रम थरको विकाससँग जोडिएको छ।",
        b: "paper"
    },
    {
        t: "३",
        era: "बाहिरी वंशावलीको धारा",
        h: "पण्डित वंश र चार दाजुभाइ",
        p: "उपलब्ध वंशावली परम्पराअनुसार पर्वत पण्डित, तेह्रौँ शताब्दीका भास्कर पण्डित र जयविद्याधर पण्डितको क्रम उल्लेख गरिएको पाइन्छ तथा मध्यकालीन खस/बाइसे–चौबीसे कालको बिर्ता परम्परासँग जोडेर चार दाजुभाइले अलग-अलग गाउँ बिर्ता पाई भिन्न थर चलेको कथन छ; यद्यपि यो विवरण बाह्य ऐतिहासिक प्रमाणबाट स्वतन्त्र रूपमा पुष्टि भइसकेको छैन र कागजको धारासँग यसको मिलान हुन अझै बाँकी छ।",
        b: "web"
    },
    {
        t: "४",
        era: "बारला, अछाम",
        h: "बराल थर",
        p: "वंशावलीगत कथनअनुसार जयविद्याधर पण्डितका चार छोरामध्ये जयधर पण्डितले अछामको बारला गाउँ बिर्ता पाएपछि उहाँका सन्ततिबाट बराल थर सुरु भएको मानिन्छ, जबकि कागजको अभिलेखमा जयतु, काशीनाथ, मुसु र हाँसु बरालबाट शाखा फैलिएको देखाइएको छ; तथापि यी दुई तहबीचको सीधा वंशावलीगत मिलान र बाह्य ऐतिहासिक प्रमाणबाट स्वतन्त्र पुष्टि हुन अझै बाँकी छ।",
        b: "web"
    }
];
const BROTHERS = [
    {
        name: "सर्वज्ञधर पण्डित",
        sur: "नेपाल",
        place: "नेपा (दुल्लु, दैलेख)",
        note: "वि.सं. १३२७ को खस राजाको ताम्रपत्रमा उल्लेख गरिएको छ भन्ने अपुष्ट जानकारी"
    },
    {
        name: "यशोधर पण्डित",
        sur: "सुतार कार्की",
        place: "सुतारकोट (दैलेख)",
        note: "सामान्य रूपमा 'कार्की' शब्दलाई प्राचीन/मध्यकालीन प्रशासनिक वा करसम्बन्धी पदवीसँग जोडिन्छ, यद्यपि यशोधरले सुतारकोटको बिर्ता र कार्की पदवी पाएको भन्ने कथनलाई पुष्टि गर्ने स्वतन्त्र अभिलेख वा शिलालेख यहाँ प्रमाणित रूपमा उपलब्ध छैन।"
    },
    {
        name: "जयधर पण्डित",
        sur: "बराल",
        place: "बारला (अछाम)",
        note: "हाम्रो वंशवृक्षमा 'जयभद्र' पनि लेखिएको देखिन्छ तर 'जयधर पण्डित' र 'जयभद्र' एकै ब्यक्ति हुन् या होईन भन्ने कुराको जानकारी छैन"
    },
    {
        name: "गुणरत्नाकर पण्डित",
        sur: "खनाल",
        place: "खान (गुल्मी)",
        note: "कतै लेखमा 'अछामको खना' भनिएको छ; तर वंशावली स्रोत अनुसार गुल्मीको खान भन्ने बुझिन्छ।"
    }
];
const SPREAD = [
    {
        h: "गण्डकी: कास्की र लमजुङ",
        p: "पश्चिमबाट पूर्वतर्फको बसाइँसराइ क्रममा कास्की र लमजुङ बराल समुदायका प्रमुख पुर्ख्यौली केन्द्रका रूपमा स्थापित भएका छन्, जहाँ पुण्याकर बराल, रवि शर्मा बराल र हरि बरालका सन्ततिका साथै लमजुङ दरबार (गाउँशहर) को मूल पुरोहित र कालिका मन्दिरको पुजारी परम्पराले विशिष्ट ऐतिहासिक पहिचान कायम राखेको छ। उपलब्ध अभिलेख तथा दस्तावेजअनुसार कास्कीका मासबार, बैदाम (कुलाडिलसहित), सिमलचौर र आर्वा लगायत पुम्दी–भुम्दी (देवपानीस्थित कुलदेवता मन्दिरमा गैँडु पूर्णिमाका अवसरमा हुने कुलपूजा), तप्राङ र लिप्यानी क्षेत्रका साथै लमजुङका गाउँशहर तथा बेँसीशहरसम्म बसोबास र आन्तरिक बसाइँसराइको निरन्तरता देखिन्छ।",
        places: [
            "आर्वा",
            "मासबार",
            "बैदाम",
            "पुम्दी",
            "तप्राङ",
            "कुलाडिल",
            "सिमलचौर",
            "लिप्यानी",
            "लमजुङ सहर"
        ]
    },
    {
        h: "सुनकोशी करिडोर",
        p: "मध्यकाल तथा शाहकालमा पश्चिम (कास्की, लमजुङ र गोरखा) बाट पूर्वतर्फ बसाइँ सर्ने क्रममा बिदुर बराल हरु सुनकोशी किनारको ग्वालिंटार र घोक्सिला क्षेत्रमा आएर बसोबास गर्न थाल्नुभएको हो। घोक्सिला र ग्वालिंटारका बरालहरूको गोत्र पनि कास्की-लमजुङका बरालहरूसँगै मिल्दोजुल्दो घृतकौशिक गोत्र नै हो। यिनीहरूका कुलपूजा र परम्पराहरू पनि एउटै मूल धारासँग जोडिएका छन्। घोक्सिला र ग्वालिंटारलाई मुख्य थलो बनाएका बराल परिवारका पछिल्ला पुस्ताहरू सिन्धुलीकै अन्य भेग (जस्तै फिक्कल, खुर्कोट आदि), रामेछाप, उदयपुर, तराईका जिल्लाहरू (सर्लाही, महोत्तरी, धनुषा, झापा, मोरङ) तथा काठमाडौँ उपत्यकामा छरिएर रहेका छन्।",
        places: [
            "सिन्धुली",
            "ओखलढुङ्गा (पुनाटार)",
            "माधवपुर"
        ]
    },
    {
        h: "पूर्वी नेपाल",
        p: "पूर्वी नेपालका ताप्लेजुङ, पाँचथर, इलाम, तेह्रथुम र धनकुटा जिल्लाहरूमा बराल परिवारको बसोबास विस्तार भएको देखिन्छ। पुरानो सन्दर्भमा आउने पूर्व ५ नम्बर र मैवाखोला साँघु अर्थात ताप्लेजुङको मैवाखोला गाउँपालिका–३ स्थित साँघु क्षेत्रसँगै पाँचथर, इलाम, तेह्रथुम र धनकुटाका पहाडी गाउँबस्तीहरूमा क्रमशः बसोबास फैलिएको पाइन्छ। कृषि, पशुपालन, सामाजिक जीवन र स्थानीय जीविकोपार्जनसँगै यी पाँचै जिल्लामा पारिवारिक शाखाहरू सुदृढ र स्थापित हुँदै गएका छन्।",
        places: [
            "ताप्लेजुङ (मैवाखोला साँघु)",
            "इलाम",
            "पाँचथर",
            "तेह्रथुम"
        ]
    },
    {
        h: "तराई र भारत",
        p: "वि.सं. २००० को दशकपछि रोजगारी र खेतीका लागि तराईसँगै दार्जिलिङ, सिक्किम, आसाम र सिलाङसम्म बसाइँ सर्ने क्रम चलेको देखिन्छ। बाराको कलैया र पर्साको वीरगञ्ज आसपासको बगही क्षेत्रमा बसोबास गर्ने बराल परिवार मुख्यतया सिन्धुलीको घोक्सिला र ग्वालिंटार तथा कास्की, लमजुङ र तनहुँबाट तराई झरेका हुन्। औलो नियन्त्रण र खेतीयोग्य जमिनको विस्तारपछि पहाडबाट तराईतर्फको यो बसोबास क्रमशः फराकिलो बनेको पाइन्छ। ",
        places: [
            "वीरगञ्ज",
            "सिराहा",
            "बगही",
            "स",
            "दार्जिलिङ",
            "सिक्किम",
            "आसाम",
            "सिलाङ"
        ]
    }
];
const DOCS = [
    {
        id: "paper-tree",
        title: "कुरुले बराल — हस्तलिखित वंशावली",
        desc: "स्व. अग्निप्रसाद बरालद्वारा हस्तलिखित कुरुलेका बरालहरुको वंशबृक्ष",
        src: "/vansh/generation-tree-paper.jpg",
        w: 1500,
        h: 2000
    },
    {
        id: "origin-old",
        title: "पुरानो मूल उत्पत्ति लेख (हस्तलिखित)",
        desc: "स्क्यान गरिएको फाइल आएपछि यहाँ राखिनेछ।"
    },
    {
        id: "kurule",
        title: "हस्तलिखित पुस्ता-वृक्ष (पाना)",
        desc: "अन्य हस्तलिखित अभिलेख यहाँ राखिनेछ।"
    }
];
const SOURCES = [
    {
        t: "वि.सं. २०३४ मा काशीमा बसेर पं. शिवराज शर्माले हातले बनाएको कुलद्रुम (वंशवृक्ष)",
        u: "/vansh/baral-tree-root.jpg"
    },
    {
        t: "स्व. अग्निप्रसाद बरालद्वारा संकलन गरिएको पर्शुराम बरालका सन्तानको लिखित वंशाबृक्ष",
        u: "/vansh/generation-tree-paper.jpg"
    },
    {
        t: "बराल वंश प्रतिष्ठान",
        u: "https://www.facebook.com/BaralFoundation/"
    },
    {
        t: "सरोज बराल द्वारा खोज तथा संकलन गरिएको ईतिहास तथा पछिल्ला पुस्ता हरुको विवरण",
        u: "https://vanshavali.sarojbaral.com.np/"
    }
];
const FIXES = [
    "सूत्रलाई निश्चित मानिनुपर्ने भए पनि यकिन गर्न बाँकी रहेकोले आपस्तम्बबाट कात्यायनमा फरक उल्लेख गरिएको छ।",
    "खानलाई निश्चित रूपमै खनालको भित्री ठाउँ मान्ने सट्टा गल्फीको खानको रूपमा स्रोतअनुसार खुला रूपमा राखिएको छ।",
    "बराल, नेपाल, खनाल र सुतारकार्की को उत्पतिका कुरा बाहिरी वंशावलीमा आधारित छन्; हस्तलिखित वंशवृक्षले जयतु, काशीनाथ, मुसु र हाँसु बरालका पुस्ता मानेको छ।"
];
const ROUTE = [
    {
        name: "बारला",
        sub: "अछाम · थरको उत्पत्ति",
        x: 7
    },
    {
        name: "कास्की · लमजुङ",
        sub: "आर्वा, पुम्दी, मासबार",
        x: 30
    },
    {
        name: "सिन्धुली · ओखलढुङ्गा",
        sub: "सुनकोशी करिडोर",
        x: 54
    },
    {
        name: "ताप्लेजुङ · इलाम",
        sub: "मैवाखोला साँघु",
        x: 77
    },
    {
        name: "तराई · भारत",
        sub: "सिलाङ, आसामसम्म",
        x: 94
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/kinship.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Nepali kinship engine.
//
// From one anchor person (the signed-in user, or any person) it finds the shortest path to everybody else with a
// Dijkstra/BFS over four kinds of steps and turns that path into the right Nepali term:
//   f = बुबा (to father)   m = आमा (to mother)   s = छोरा (to son)   d = छोरी (to daughter)
//   h = पति (to husband)   w = पत्नी (to wife)
// Long paths are collapsed first ("फुपूको छोरीको पति" → दिदी/बहिनी by age → भिनाजु/ज्वाइँ), so a term is always one
// short word, never a description. Terms that cannot be named exactly are left out (null) instead of guessed.
__turbopack_context__.s([
    "ANCHOR_RELATIONS",
    ()=>ANCHOR_RELATIONS,
    "VIRTUAL_ME",
    ()=>VIRTUAL_ME,
    "baseKinship",
    ()=>baseKinship,
    "baseTerm",
    ()=>baseTerm,
    "kinChain",
    ()=>kinChain,
    "kinFor",
    ()=>kinFor,
    "kinFrom",
    ()=>kinFrom,
    "kinImpact",
    ()=>kinImpact,
    "kinshipBetween",
    ()=>kinshipBetween,
    "olderThan",
    ()=>olderThan,
    "ordinalOf",
    ()=>ordinalOf,
    "ordinalWord",
    ()=>ordinalWord,
    "pathBetween",
    ()=>pathBetween,
    "pathWords",
    ()=>pathWords,
    "setKinRules",
    ()=>setKinRules,
    "stepWord",
    ()=>stepWord,
    "termForPath",
    ()=>termForPath,
    "unresolvedCohorts",
    ()=>unresolvedCohorts,
    "withAnchor",
    ()=>withAnchor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
const VIRTUAL_ME = "__me__";
const ANCHOR_RELATIONS = [
    "son",
    "daughter",
    "father",
    "mother",
    "husband",
    "wife",
    "brother",
    "sister"
];
// ---------------------------------------------------------------- helpers
const isM = (p)=>p?.gender === "M";
const isF = (p)=>p?.gender === "F";
/** Pick a term by the person's gender; unknown gender gets `o` (default "m/f"). */ const by = (p, m, f, o = `${m}/${f}`)=>isM(p) ? m : isF(p) ? f : o;
/** Parses a BS date into [year, month, day]; 0 = unknown part. */ function dateParts(d) {
    if (!d) return null;
    const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(String(d)).split("-").map((x)=>parseInt(x, 10) || 0);
    return q[0] > 0 ? [
        q[0],
        q[1] || 0,
        q[2] || 0
    ] : null;
}
const fullDate = (d)=>{
    const q = dateParts(d);
    return !!q && q[1] > 0 && q[2] > 0;
};
function olderThan(a, b) {
    const x = dateParts(a?.birth_bs);
    const y = dateParts(b?.birth_bs);
    if (!x || !y) return null;
    for(let i = 0; i < 3; i++){
        if (i > 0 && (!x[i] || !y[i])) return null;
        if (x[i] !== y[i]) return x[i] < y[i];
    }
    return null;
}
/**
 * Builds the working graph. A child with only one parent recorded gets the other parent filled in when that parent
 * has exactly one spouse (the app's data convention), so "सौतेनी" is judged on complete parent data.
 */ function buildNet(people) {
    const byId = {};
    people.forEach((p)=>byId[p.id] = p);
    const spouses = {};
    const link = (a, b)=>{
        if (!byId[a] || !byId[b] || a === b) return;
        const l = spouses[a] ||= [];
        if (!l.includes(b)) l.push(b);
    };
    people.forEach((p)=>{
        [
            p.spouse_id,
            ...p.more_spouse_ids || []
        ].forEach((s)=>{
            if (s) {
                link(p.id, s);
                link(s, p.id);
            }
        });
    });
    const only = (id)=>spouses[id]?.length === 1 ? byId[spouses[id][0]] : undefined;
    const norm = people.map((p)=>{
        let { father_id, mother_id } = p;
        if (father_id && !mother_id) {
            const s = only(father_id);
            if (s && isF(s)) mother_id = s.id;
        } else if (mother_id && !father_id) {
            const s = only(mother_id);
            if (s && isM(s)) father_id = s.id;
        }
        return father_id === p.father_id && mother_id === p.mother_id ? p : {
            ...p,
            father_id,
            mother_id
        };
    });
    const nb = {};
    norm.forEach((p)=>nb[p.id] = p);
    const kids = {};
    norm.forEach((c)=>{
        [
            c.father_id,
            c.mother_id
        ].forEach((par)=>{
            if (par && nb[par]) (kids[par] ||= []).push(c);
        });
    });
    return {
        people: norm,
        byId: nb,
        kids,
        spouses
    };
}
/** Shortest paths from `start`. Spouse steps cost a little more, so blood routes win ties. */ function search(net, start) {
    const best = {
        [start]: {
            cost: 0,
            path: "",
            nodes: [
                start
            ]
        }
    };
    const done = new Set();
    const open = [
        start
    ];
    while(open.length){
        let bi = 0;
        for(let i = 1; i < open.length; i++)if (best[open[i]].cost < best[open[bi]].cost) bi = i;
        const x = open.splice(bi, 1)[0];
        if (done.has(x)) continue;
        done.add(x);
        const p = net.byId[x];
        const cur = best[x];
        const go = (id, step, w)=>{
            if (!id || !net.byId[id] || done.has(id)) return;
            const cost = cur.cost + w;
            const old = best[id];
            if (!old || cost < old.cost - 1e-9) {
                best[id] = {
                    cost,
                    path: cur.path + step,
                    nodes: [
                        ...cur.nodes,
                        id
                    ]
                };
                open.push(id);
            }
        };
        go(p.father_id, "f", 1);
        go(p.mother_id, "m", 1);
        (net.kids[x] || []).forEach((c)=>go(c.id, isF(c) ? "d" : "s", 1));
        (net.spouses[x] || []).forEach((s)=>go(s, isF(net.byId[s]) ? "w" : "h", 1.1));
    }
    const out = {};
    Object.keys(best).forEach((id)=>out[id] = {
            path: best[id].path,
            nodes: best[id].nodes
        });
    return out;
}
// ---------------------------------------------------------------- terms
/** Sibling-like person at my generation (sibling or cousin) → दाजु / भाइ / दिदी / बहिनी by age. */ function siblingTerm(me, t) {
    const o = olderThan(t, me);
    return isM(t) ? o === true ? "दाजु" : o === false ? "भाइ" : "दाजु/भाइ" : isF(t) ? o === true ? "दिदी" : o === false ? "बहिनी" : "दिदी/बहिनी" : "दाजुभाइ/दिदीबहिनी";
}
/** Share exactly one parent (the other parent known on both sides and different). */ function isHalf(a, b) {
    const sf = !!a.father_id && a.father_id === b.father_id;
    const sm = !!a.mother_id && a.mother_id === b.mother_id;
    if (sf && sm) return false;
    if (sf) return !!a.mother_id && !!b.mother_id && a.mother_id !== b.mother_id;
    if (sm) return !!a.father_id && !!b.father_id && a.father_id !== b.father_id;
    return false;
}
/** Father's / mother's sibling, judged against my parent `par` (cousins of my parent collapse to the same terms). */ function uncleTerm(first, t, par) {
    const o = olderThan(t, par);
    if (first === "f") return isM(t) ? o === true ? "ठूलोबुबा" : o === false ? "काका" : "ठूलोबुबा/काका" : isF(t) ? o === true ? "ठूलीफुपू" : o === false ? "सानीफुपू" : "फुपू" : "काका/फुपू";
    return isM(t) ? "मामा" : isF(t) ? o === true ? "ठूलीआमा" : o === false ? "सानिमा" : "ठूलीआमा/सानिमा" : "मामा/मौसी";
}
/** My sibling-like person's spouse: older sister's husband = भिनाजु, younger = ज्वाइँ; older brother's wife = भाउजू, younger = बुहारी. */ function sibSpouseTerm(me, r) {
    const o = olderThan(r, me);
    if (isF(r)) return o === true ? "भिनाजु" : o === false ? "ज्वाइँ" : "भिनाजु/ज्वाइँ";
    if (isM(r)) return o === true ? "भाउजू" : o === false ? "बुहारी" : "भाउजू/बुहारी";
    return null;
}
/** Spouse of a blood relative `r` who is `u` generations up and `k` down. nodes[0] = me. */ function spouseOfBlood(u, k, s, nodes, t, sc) {
    const me = nodes[0];
    const r = nodes[nodes.length - 2];
    const first = s[0];
    if (u === 0 && k === 0) return by(t, "पति", "पत्नी", "जीवनसाथी");
    if (k === 0) {
        if (u === 1) {
            // my parent's other spouse: step-parent only when my own parent on that side is known and is someone else
            if (isF(t)) {
                return sc(nodes[1]) > 1 && me.mother_id && me.mother_id !== t.id ? "सौतेनी आमा" : "आमा";
            }
            return sc(nodes[1]) > 1 && me.father_id && me.father_id !== t.id ? "सौतेनो बुबा" : "बुबा";
        }
        if (u === 2) return by(t, "हजुरबुबा", "हजुरआमा");
        return "पुर्खा";
    }
    if (u === 0) {
        if (k === 1) return isM(r) ? "बुहारी" : isF(r) ? "ज्वाइँ" : "बुहारी/ज्वाइँ";
        if (k === 2) return isM(r) ? "नातिने बुहारी" : isF(r) ? "नातिने ज्वाइँ" : null;
        return null;
    }
    const d = u - k;
    if (d === 0) return sibSpouseTerm(me, r);
    if (d === 1) {
        const par = nodes[1];
        if (first === "f") return isM(r) ? olderThan(r, par) === true ? "ठूलीआमा" : olderThan(r, par) === false ? "काकी" : "ठूलीआमा/काकी" : isF(r) ? "फुपाजु" : null;
        return isM(r) ? "माइजू" : isF(r) ? olderThan(r, par) === true ? "ठूलोबा" : "सानाबा" : null;
    }
    if (d === -1) {
        // a brother's (or any clan brother's) child → बुहारी/ज्वाइँ; a sister's / other line's child → भान्जे बुहारी/भान्जे ज्वाइँ
        const sib = nodes[nodes.length - 3];
        const brotherLine = isM(sib) && (u === 1 || first === "f" && isM(nodes[u + 1]));
        return brotherLine ? isM(r) ? "बुहारी" : isF(r) ? "ज्वाइँ" : null : isM(r) ? "भान्जे बुहारी" : isF(r) ? "भान्जे ज्वाइँ" : null;
    }
    if (d >= 2) return by(t, "हजुरबुबा", "हजुरआमा");
    return isM(r) ? "नातिने बुहारी" : isF(r) ? "नातिने ज्वाइँ" : null;
}
const ownSpouseCount = (p)=>(p.spouse_id ? 1 : 0) + (p.more_spouse_ids?.length || 0);
/** Pure blood path: u steps up, then k steps down. */ function bloodTerm(u, k, s, nodes, t) {
    const me = nodes[0];
    if (u === 0 && k === 0) return "तपाईं";
    if (k === 0) {
        if (u === 1) return s === "f" ? "बुबा" : "आमा";
        if (u === 2) return by(t, "हजुरबुबा", "हजुरआमा");
        return "पुर्खा";
    }
    if (u === 0) {
        if (k === 1) return by(t, "छोरा", "छोरी", "सन्तान");
        if (k === 2) return by(t, "नाति", "नातिनी");
        return "वंशज";
    }
    const d = u - k;
    if (d === 0) {
        const base = siblingTerm(me, t);
        if (u === 1 && isHalf(me, t)) return (isF(t) ? "सौतेनी " : "सौतेनो ") + base;
        return base;
    }
    if (d === 1) return uncleTerm(s[0], t, nodes[1]);
    if (d === -1) {
        // child of a sibling-like person: a brother's (or father's brother's son's) children = भतिजा/भतिजी, any other line = भान्जा/भान्जी
        const sib = nodes[nodes.length - 2];
        const brotherLine = isM(sib) && (u === 1 || s[0] === "f" && isM(nodes[u + 1]));
        return brotherLine ? by(t, "भतिजा", "भतिजी") : by(t, "भान्जा", "भान्जी");
    }
    if (d >= 2) return by(t, "हजुरबुबा", "हजुरआमा");
    return by(t, "नाति", "नातिनी");
}
const PARENT_IN_LAW = {
    "बुबा": "ससुरा",
    "आमा": "सासू",
    "सौतेनो बुबा": "सौतेनो ससुरा",
    "सौतेनी आमा": "सौतेनी सासू"
};
/**
 * A wife's word for a relative of her husband. `path`/`nodes` start at the husband, so his own term is found first and
 * only the few words a wife says differently are replaced.
 */ function husbandSideTerm(path, nodes, sc) {
    const H = nodes[0];
    const t = nodes[nodes.length - 1];
    // husband's children from another wife
    if (path === "s" || path === "d") return by(t, "सौतेनो छोरा", "सौतेनी छोरी", "सौतेनो सन्तान");
    // same generation in his clan, whichever branch: his elder brother is always जेठाजु, younger always देवर
    let m = /^([fm]+)([sd]+)$/.exec(path);
    if (m && m[1].length === m[2].length) {
        const o = olderThan(t, H);
        return isM(t) ? o === true ? "जेठाजु" : o === false ? "देवर" : "जेठाजु/देवर" : isF(t) ? o === true ? "आमाजु" : o === false ? "नन्द" : "आमाजु/नन्द" : null;
    }
    m = /^([fm]+)([sd]+)([hw])$/.exec(path);
    if (m && m[1].length === m[2].length) {
        const r = nodes[nodes.length - 2];
        if (isM(r)) {
            const o = olderThan(r, H);
            return o === true ? "जेठानी" : o === false ? "देउरानी" : "जेठानी/देउरानी";
        }
    }
    const T = termForPath(path, nodes, sc);
    return T && (PARENT_IN_LAW[T] ?? T);
}
function termForPath(path, nodes, sc = ownSpouseCount) {
    const t = nodes[nodes.length - 1];
    const me = nodes[0];
    if (!path) return "तपाईं";
    let m = /^([fm]*)([sd]*)$/.exec(path);
    if (m) return bloodTerm(m[1].length, m[2].length, path, nodes, t);
    m = /^([fm]*)([sd]*)([hw])$/.exec(path);
    if (m) return spouseOfBlood(m[1].length, m[2].length, path.slice(0, -1), nodes, t, sc);
    if (path === "hw" || path === "wh") return isF(me) && isF(t) ? "सौता" : null;
    // a married woman: her husband's house is her own house, so his relatives carry the husband's own words
    // (only ससुरा, सासू, जेठाजु, देवर, आमाजु, नन्द, जेठानी, देउरानी are named from her side)
    if (isF(me) && path[0] === "h" && path.length > 1) return husbandSideTerm(path.slice(1), nodes.slice(1), sc);
    // spouse's relatives
    m = /^[hw]([fm]*)([sd]*)$/.exec(path);
    if (m) {
        const u = m[1].length;
        const k = m[2].length;
        const spouse = nodes[1];
        const meMale = !isF(me);
        if (k === 0 && u === 1) return by(t, "ससुरा", "सासू");
        if (k === 0 && u === 2) return by(t, "हजुरबुबा", "हजुरआमा");
        if (u === 1 && k === 1) {
            if (meMale) return by(t, "साला", "साली");
            return isM(t) ? olderThan(t, spouse) === true ? "जेठाजु" : olderThan(t, spouse) === false ? "देवर" : "जेठाजु/देवर" : "नन्द";
        }
        if (u === 0 && k === 1) return by(t, "सौतेनो छोरा", "सौतेनी छोरी", "सौतेनो सन्तान");
        if (u === 0 && k === 2) return by(t, "नाति", "नातिनी");
        if (u === 1 && k === 2) {
            if (meMale) return by(t, "भान्जा", "भान्जी");
            return isM(nodes[nodes.length - 2]) ? by(t, "भतिजा", "भतिजी") : by(t, "भान्जा", "भान्जी");
        }
        return null;
    }
    // spouse's sibling's spouse
    m = /^[hw]([fm]*)([sd]*)([hw])$/.exec(path);
    if (m && m[1].length === 1 && m[2].length === 1) {
        const sib = nodes[nodes.length - 2];
        const spouse = nodes[1];
        if (!isF(me)) return isF(sib) && isM(t) ? "साढु" : null;
        if (isM(sib)) return olderThan(sib, spouse) === true ? "जेठानी" : olderThan(sib, spouse) === false ? "देउरानी" : "जेठानी/देउरानी";
        return null;
    }
    return null;
}
function withAnchor(people, me) {
    const byId = {};
    people.forEach((p)=>byId[p.id] = p);
    const ca = me.custom_anchor;
    const target = ca?.target_id ? byId[ca.target_id] : undefined;
    const rel = ca?.relation_type;
    // a real place in the tree beats a "म X को Y हुँ" stand-in: the stand-in has no birth date, so every elder/younger word would be a guess
    if (me.position_person_id && byId[me.position_person_id]) return {
        people,
        anchorId: me.position_person_id
    };
    if (target && rel && ANCHOR_RELATIONS.includes(rel)) return virtual(people, target, rel);
    const par = me.position_parent_id ? byId[me.position_parent_id] : undefined;
    if (par) return virtual(people, par, "child");
    return {
        people,
        anchorId: null
    };
}
function virtual(people, t, rel) {
    const gender = {
        son: "M",
        daughter: "F",
        father: "M",
        mother: "F",
        husband: "M",
        wife: "F",
        brother: "M",
        sister: "F",
        child: null
    }[rel];
    const v = {
        id: VIRTUAL_ME,
        name: "तपाईं",
        gender,
        father_id: null,
        mother_id: null,
        spouse_id: null,
        more_spouse_ids: [],
        is_living: true,
        birth_bs: null,
        created_at: "9999"
    };
    let list = people;
    if (rel === "son" || rel === "daughter" || rel === "child") {
        if (isF(t)) v.mother_id = t.id;
        else v.father_id = t.id;
    } else if (rel === "brother" || rel === "sister") {
        v.father_id = t.father_id;
        v.mother_id = t.mother_id;
    } else if (rel === "husband" || rel === "wife") {
        v.spouse_id = t.id;
        list = people.map((p)=>p.id === t.id ? {
                ...p,
                more_spouse_ids: [
                    ...p.more_spouse_ids || [],
                    VIRTUAL_ME
                ]
            } : p);
    } else {
        // father / mother of the target
        list = people.map((p)=>p.id === t.id ? rel === "father" ? {
                ...p,
                father_id: VIRTUAL_ME
            } : {
                ...p,
                mother_id: VIRTUAL_ME
            } : p);
    }
    return {
        people: [
            ...list,
            v
        ],
        anchorId: VIRTUAL_ME
    };
}
// ---------------------------------------------------------------- public API
const CORE = [
    /^[fmsdhw]$/,
    /^[fm][sd]$/,
    /^[fm][sd][hw]$/,
    /^[fm][sd][sd]$/,
    /^f[fm]s$/,
    /^f[fm]sw$/,
    /^[hw][fm][sd]$/
];
/**
 * Which side of the family a path runs through.
 *  - via mother's parents → (मावली)
 *  - a man: via his wife (her parents' house is his ससुराली) → (ससुराली)
 *  - a married woman: her own parents' house → (माईति); her husband's house is her own house (no label), except his
 *    mother's side (मावली). A woman never has a ससुराली.
 */ function sideOf(path, c) {
    if (/^m[fm]/.test(path)) return " (मावली)";
    if (c.woman && path[0] === "h") {
        const rest = path.slice(1);
        if (/^m[fm]/.test(rest)) return " (मावली)";
        return "";
    }
    if (!c.woman && /^[hw]/.test(path) && path.length > 1 && !/^[hw][sd]/.test(path)) return " (ससुराली)";
    if (c.married && path.length > 1 && path[0] === "f") return " (माईति)";
    return "";
}
// uncle/aunt words that get a birth-order prefix: माइलो काका, कान्छो मामा, जेठी फुपू
const ORDERED = new Set([
    "काका",
    "मामा",
    "फुपू"
]);
let RULES = {
    byPath: {},
    byPair: {}
};
const indexRules = (rules)=>{
    const r = {
        byPath: {},
        byPair: {}
    };
    rules.forEach((x)=>x.path ? r.byPath[x.path] = x.term : x.from && x.to && (r.byPair[x.from + ">" + x.to] = x.term));
    return r;
};
function setKinRules(rules) {
    RULES = indexRules(rules);
}
function run(net, anchorId, rules = RULES) {
    const sc = (p)=>net.spouses[p.id]?.length || 0;
    const R = {};
    const paths = {};
    const C = new Set();
    const found = search(net, anchorId);
    const anchor = net.byId[anchorId];
    const ctx = {
        woman: isF(anchor),
        married: isF(anchor) && (net.spouses[anchorId]?.length || 0) > 0
    };
    const base = {};
    Object.keys(found).forEach((id)=>{
        if (id === VIRTUAL_ME) return;
        const { path, nodes } = found[id];
        paths[id] = path;
        const term = termForPath(path, nodes.map((n)=>net.byId[n]), sc);
        const pr = path ? rules.byPath[path] : undefined;
        if (pr) base[id] = pr;
        else if (term) base[id] = term;
        if (CORE.some((r)=>r.test(path)) || path === "") C.add(id);
    });
    // the same word on different sides (हजुरबुबा, बहिनी …) → tell the sides apart
    const sides = {};
    Object.keys(base).forEach((id)=>(sides[base[id]] ||= new Set()).add(sideOf(paths[id], ctx)));
    Object.keys(base).forEach((id)=>{
        let t = base[id];
        if (ORDERED.has(t)) {
            const w = ordinalIn(net, net.byId[id]);
            if (w && !(t === "काका" && w.startsWith("जेठ"))) t = `${w} ${t}`;
        }
        const sd = sideOf(paths[id], ctx);
        R[id] = sd && sides[base[id]].size > 1 ? t + sd : t;
    });
    // one pair, one word: wins over everything else
    Object.keys(found).forEach((id)=>{
        const x = rules.byPair[anchorId + ">" + id];
        if (x) R[id] = x;
    });
    return {
        R,
        paths,
        C,
        anchorId
    };
}
function kinFor(people, me) {
    if (!me) return {
        R: {},
        paths: {},
        C: new Set(),
        anchorId: null
    };
    const { people: list, anchorId } = withAnchor(people, me);
    if (!anchorId) return {
        R: {},
        paths: {},
        C: new Set(),
        anchorId: null
    };
    return run(buildNet(list), anchorId);
}
function kinFrom(people, personId) {
    const net = buildNet(people);
    if (!net.byId[personId]) return {
        R: {},
        paths: {},
        C: new Set(),
        anchorId: null
    };
    return run(net, personId);
}
function kinshipBetween(g, fromId, toId) {
    return kinFrom(g.people, fromId).R[toId] ?? null;
}
// ---------------------------------------------------------------- ordinals (जेठो, माइलो … कान्छो)
const MIDDLE = [
    "माइलो",
    "साइलो",
    "काइँलो",
    "राइलो",
    "ठाइलो",
    "झाइँलो",
    "अन्तरे",
    "जन्तरे",
    "पानी मन्तरे"
];
const MAX_COHORT = MIDDLE.length + 2;
const feminine = (w)=>/लो$/.test(w) ? w.replace(/लो$/, "ली") : w;
function ordinalWord(rank, total, female) {
    if (total < 2 || total > MAX_COHORT || rank < 1 || rank > total) return null;
    if (rank === 1) return female ? "जेठी" : "जेठो";
    if (rank === total) return female ? "कान्छी" : "कान्छो";
    const w = MIDDLE[rank - 2];
    return female ? feminine(w) : w;
}
function cohortIn(net, p) {
    if (p.gender !== "M" && p.gender !== "F") return null;
    const key = p.father_id ? "father_id" : p.mother_id ? "mother_id" : null;
    if (!key) return null;
    const members = net.people.filter((x)=>x.gender === p.gender && x[key] === p[key]);
    if (members.length < 2) return null;
    let problem = null;
    if (members.length > MAX_COHORT) problem = "धेरै सन्तान";
    else if (members.some((x)=>!fullDate(x.birth_bs))) problem = "तारिख अधुरो";
    else if (new Set(members.map((x)=>parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(x.birth_bs).split("-").join(""), 10))).size !== members.length) problem = "तारिख दोहोरिएको";
    if (!problem) members.sort((a, b)=>olderThan(a, b) ? -1 : 1);
    return {
        members,
        problem
    };
}
function ordinalIn(net, p) {
    const c = cohortIn(net, p);
    if (!c || c.problem) return null;
    return ordinalWord(c.members.findIndex((x)=>x.id === p.id) + 1, c.members.length, p.gender === "F");
}
function ordinalOf(g, id) {
    const net = buildNet(g.people);
    const p = net.byId[id];
    return p ? ordinalIn(net, p) : null;
}
function unresolvedCohorts(g) {
    const net = buildNet(g.people);
    const seen = new Set();
    const out = [];
    net.people.forEach((p)=>{
        const c = cohortIn(net, p);
        if (!c?.problem) return;
        const key = String(p.father_id || p.mother_id) + p.gender;
        if (seen.has(key)) return;
        seen.add(key);
        out.push({
            parent: net.byId[p.father_id || p.mother_id],
            gender: p.gender,
            members: c.members,
            problem: c.problem
        });
    });
    return out;
}
const STEP_WORD = {
    f: "बुबा",
    m: "आमा",
    s: "छोरा",
    d: "छोरी",
    h: "पति",
    w: "पत्नी"
};
const stepWord = (s)=>STEP_WORD[s];
function kinChain(people, me, targetId) {
    if (!me) return null;
    const { people: list, anchorId } = withAnchor(people, me);
    if (!anchorId) return null;
    const net = buildNet(list);
    const r = search(net, anchorId)[targetId];
    if (!r) return null;
    const steps = r.path.split("");
    const chain = r.nodes.map((id, i)=>({
            person: net.byId[id],
            step: i === 0 ? "" : steps[i - 1]
        }));
    const sc = (p)=>net.spouses[p.id]?.length || 0;
    const term = r.path === "" ? "तपाईं" : termForPath(r.path, r.nodes.map((n)=>net.byId[n]), sc);
    return {
        chain,
        term
    };
}
// ---------------------------------------------------------------- search helpers
const ORD_PREFIX = /^(जेठो|जेठी|माइलो|माइली|साइलो|साइली|काइँलो|काइँली|राइलो|राइली|ठाइलो|ठाइली|झाइँलो|झाइँली|अन्तरे|जन्तरे|पानी मन्तरे|कान्छो|कान्छी)\s+/;
function baseTerm(term) {
    return term.replace(/\s*\((मावली|ससुराली|माईति)\)\s*$/, "").replace(ORD_PREFIX, "").trim();
}
function kinImpact(people, path, term) {
    const net = buildNet(people);
    const none = {
        byPath: {},
        byPair: {}
    };
    let pairs = 0;
    const viewers = new Set();
    const samples = [];
    Object.keys(net.byId).forEach((a)=>{
        const k = run(net, a, none);
        Object.keys(k.paths).forEach((t)=>{
            if (k.paths[t] !== path || t === a) return;
            const cur = RULES.byPair[a + ">" + t] ?? k.R[t] ?? null;
            if (cur === term) return;
            pairs++;
            viewers.add(a);
            if (samples.length < 4) samples.push({
                from: net.byId[a].name,
                to: net.byId[t].name,
                old: cur
            });
        });
    });
    return {
        pairs,
        viewers: viewers.size,
        samples
    };
}
function pathBetween(people, fromId, toId) {
    const net = buildNet(people);
    if (!net.byId[fromId]) return null;
    return run(net, fromId, {
        byPath: {},
        byPair: {}
    }).paths[toId] ?? null;
}
function baseKinship(people, fromId, toId) {
    const net = buildNet(people);
    if (!net.byId[fromId]) return null;
    return run(net, fromId, {
        byPath: {},
        byPair: {}
    }).R[toId] ?? null;
}
const pathWords = (path)=>path.split("").map((s)=>STEP_WORD[s]).join(" → ");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/layout.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Family-chart layout: turns the people list into positioned cards and connector lines.
// Ported from the original app.js (build / measure / rowOf / place / draw).
__turbopack_context__.s([
    "CH",
    ()=>CH,
    "CW",
    ()=>CW,
    "DEFAULT_DIMS",
    ()=>DEFAULT_DIMS,
    "GAP",
    ()=>GAP,
    "GEN",
    ()=>GEN,
    "HG",
    ()=>HG,
    "POSTER_DIMS",
    ()=>POSTER_DIMS,
    "SCREEN_DIMS",
    ()=>SCREEN_DIMS,
    "VG",
    ()=>VG,
    "compactCollapsed",
    ()=>compactCollapsed,
    "computeLayout",
    ()=>computeLayout,
    "householdOf",
    ()=>householdOf,
    "initialCollapsed",
    ()=>initialCollapsed,
    "marriedAway",
    ()=>marriedAway,
    "myBranchCollapsed",
    ()=>myBranchCollapsed,
    "openUp",
    ()=>openUp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
const CW = 176;
const CH = 72;
const GAP = 16;
const HG = 26;
const VG = 64;
const GEN = [
    "#E4572E",
    "#F3A712",
    "#29A19C",
    "#3A7CA5",
    "#7B5EA7",
    "#D1477A",
    "#5B8C5A",
    "#C17C3B"
];
const STK = 22; // indent of a hanging column
const SG = 26; // gap between hanging cards
const DEFAULT_DIMS = {
    cw: CW,
    ch: CH,
    gap: GAP,
    hg: HG,
    vg: VG
};
const SCREEN_DIMS = {
    ...DEFAULT_DIMS,
    curve: true
};
const POSTER_DIMS = {
    cw: 158,
    ch: 60,
    gap: 24,
    hg: 14,
    vg: 46,
    heart: true
};
let D = DEFAULT_DIMS;
let HEARTS = [];
// women who married into the Baral line: they belong to their husband's tree, not to their birth family's
let AWAY = new Set();
// household view: when set, only these people are drawn (everyone else, such as uncles, aunts and cousins, is left out)
let SHOW = null;
function buildNode(g, p, seen, d) {
    const { byId, spousesOf, kidsOf, byBirth } = g;
    seen.add(p.id);
    const sps = spousesOf(p).map((id)=>byId[id]).filter((s, i, a)=>!seen.has(s.id) && a.indexOf(s) === i);
    sps.forEach((s)=>seen.add(s.id));
    const uniq = (a)=>[
            ...new Map(a.map((k)=>[
                    k.id,
                    k
                ])).values()
        ].sort(byBirth);
    const groups = sps.length >= 2 ? [
        ...sps.map((s)=>({
                from: s.id,
                ks: uniq(kidsOf(s))
            })),
        {
            from: null,
            ks: uniq(kidsOf(p))
        }
    ] : [
        {
            from: null,
            ks: uniq([
                ...kidsOf(p),
                ...sps[0] ? kidsOf(sps[0]) : []
            ])
        }
    ];
    const all = [];
    groups.forEach((gr)=>gr.ks.forEach((k)=>{
            if (!seen.has(k.id) && !AWAY.has(k.id) && (!SHOW || SHOW.has(k.id))) {
                const c = buildNode(g, k, seen, d + 1);
                c.from = gr.from;
                all.push(c);
            }
        }));
    return {
        p,
        sps,
        d,
        w: (sps.length + 1) * D.cw + sps.length * D.gap,
        all,
        vis: [],
        ct: 0,
        tw: 0,
        ax: 0
    };
}
function measure(n, collapsed) {
    n.vis = collapsed.has(n.p.id) ? [] : n.all;
    n.vis.forEach((c)=>{
        c.hang = false;
        measure(c, collapsed);
    });
    n.ct = n.vis.reduce((a, c)=>a + c.tw, 0) + D.hg * Math.max(0, n.vis.length - 1);
    n.tw = Math.max(n.w, n.ct);
    const canHang = (c)=>c.sps.length <= 1 && (c.vis.length === 0 || !!c.stk);
    n.stk = !!D.stack && n.sps.length <= 1 && n.vis.length > 0 && n.vis.every(canHang) && (n.vis.length >= D.stack || !!D.deep);
    if (n.stk) {
        n.vis.forEach((c)=>{
            c.hang = true;
            if (c.stk) stkSize(c); // its own row order changed, so its hanging width too
        });
        stkSize(n);
    }
}
function stkSize(n) {
    const pi = rowOf(n).indexOf(n.p);
    n.ct = pi * (D.cw + D.gap) + STK * 2 + Math.max(...n.vis.map((c)=>c.tw));
    n.tw = Math.max(n.w, n.ct);
}
function rowOf(n) {
    const { p, sps } = n;
    if (!sps.length) return [
        p
    ];
    if (sps.length === 1) {
        const s = sps[0];
        // a married daughter is drawn after her husband, except in a hanging column where the spine must reach her
        return p.gender === "F" && s.gender !== "F" && !n.hang ? [
            s,
            p
        ] : [
            p,
            s
        ];
    }
    return [
        sps[0],
        p,
        ...sps.slice(1)
    ];
}
function place(n, x, y, cards, lines, units) {
    const row = rowOf(n);
    const ux = n.stk ? x : x + (n.tw - n.w) / 2;
    const px = ux + n.w / 2;
    const cx = {};
    row.forEach((q, i)=>{
        const qx = ux + i * (D.cw + D.gap);
        cards.push({
            p: q,
            x: qx,
            y,
            d: n.d
        });
        cx[q.id] = qx + D.cw / 2;
    });
    const pi = row.indexOf(n.p);
    n.sps.forEach((s)=>{
        const si = row.indexOf(s);
        if (Math.abs(si - pi) === 1) {
            const a = Math.min(si, pi);
            lines.push({
                d: `M${ux + a * (D.cw + D.gap) + D.cw} ${y + D.ch / 2}H${ux + (a + 1) * (D.cw + D.gap)}`,
                c: n.p.id
            });
            if (D.heart && n.sps.length === 1) HEARTS.push({
                x: ux + a * (D.cw + D.gap) + D.cw + D.gap / 2,
                y: y + D.ch / 2
            });
        } else {
            lines.push({
                d: `M${cx[n.p.id]} ${y + D.ch}V${y + D.ch + 12}H${cx[s.id]}V${y + D.ch}`,
                c: n.p.id,
                m: 1
            });
        }
    });
    n.ax = cx[n.p.id];
    if (n.all.length) units.push({
        key: n.p.id,
        px,
        y,
        n: n.all.length,
        open: n.vis.length > 0
    });
    if (n.stk) {
        // hanging column: a spine under the parent card, one short branch per child (children may hang their own children)
        const sx = ux + pi * (D.cw + D.gap) + STK;
        let cy = y + D.ch + 14;
        let lastY = cy;
        n.vis.forEach((c)=>{
            lastY = cy;
            const bottom = place(c, sx + STK, cy, cards, lines, units);
            lines.push({
                d: `M${sx} ${cy + D.ch / 2}H${sx + STK}`,
                c: c.p.id
            });
            cy = bottom + SG;
        });
        lines.push({
            d: `M${sx} ${y + D.ch}V${lastY + D.ch / 2}`,
            c: n.p.id
        });
        return cy - SG;
    }
    let cur = x + (n.tw - n.ct) / 2;
    // several spouses: each spouse's children hang from their own bracket line at its own height, so one spouse's
    // children never look joined to another spouse (the brackets overlap sideways when families are wide)
    const multi = n.sps.length >= 2;
    const groups = n.sps.length + (n.vis.some((c)=>!c.from) ? 1 : 0);
    const step = multi && groups > 1 ? Math.min(10, (D.vg - 20) / (groups - 1)) : 0;
    n.vis.forEach((c)=>{
        const fx = multi && c.from && cx[c.from] != null ? cx[c.from] : px;
        place(c, cur, y + D.ch + D.vg, cards, lines, units);
        const y0 = D.heart && n.sps.length === 1 && fx === px ? y + D.ch / 2 : y + D.ch; // poster: the child bracket hangs from the heart
        const gi = multi ? c.from ? n.sps.findIndex((s)=>s.id === c.from) : n.sps.length : 0;
        const by = multi ? y + D.ch + 10 + gi * step : y + D.ch + D.vg / 2;
        const yt = y + D.ch + D.vg;
        lines.push({
            d: D.curve ? `M${fx} ${y0}C${fx} ${y0 + (yt - y0) * 0.58},${c.ax} ${yt - (yt - y0) * 0.58},${c.ax} ${yt}` : `M${fx} ${y0}V${by}H${c.ax}V${yt}`,
            c: c.p.id
        });
        cur += c.tw + D.hg;
    });
    return y + D.ch;
}
function marriedAway(g) {
    const out = new Set();
    // only parents who are part of THIS chart count: in the Paudel tree a daughter's Baral husband has parents, but they are
    // not on the chart, so she must hang under her own parents there (not float beside him on the top row)
    const parentsHere = (p)=>!!(p.father_id && g.byId[p.father_id] || p.mother_id && g.byId[p.mother_id]);
    g.people.forEach((p)=>{
        if (p.gender !== "F" || !parentsHere(p) || !p.spouse_id || p.more_spouse_ids?.length) return;
        const h = g.byId[p.spouse_id];
        if (!h || h.gender === "F" || !parentsHere(h) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["surnameOf"])(h.name) !== "बराल") return;
        const fa = p.father_id ? g.byId[p.father_id] : undefined;
        if (fa && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["surnameOf"])(fa.name) === "बराल") return; // a Baral daughter stays in the Baral tree
        out.add(p.id);
    });
    return out;
}
function buildTrees(g) {
    const seen = new Set();
    const { people, hasParents, isMarriedIn, byBirth } = g;
    AWAY = marriedAway(g);
    const trees = people.filter((p)=>!hasParents(p) && !isMarriedIn(p) && (!SHOW || SHOW.has(p.id))).sort(byBirth).map((p)=>buildNode(g, p, seen, 0));
    // Anyone not reached from a root (a link the roots above could not follow): start from their topmost known ancestor,
    // never from a descendant. Re-checked one by one, so nobody is drawn a second time and no branch is cut off from its elders.
    const top = (p)=>{
        const path = new Set([
            p.id
        ]);
        let cur = p;
        for(;;){
            const up = [
                cur.father_id,
                cur.mother_id
            ].map((i)=>i ? g.byId[i] : undefined).find((q)=>!!q && !path.has(q.id) && !AWAY.has(q.id));
            if (!up) return cur;
            path.add(up.id);
            cur = up;
        }
    };
    people.forEach((p)=>{
        if (seen.has(p.id) || SHOW && !SHOW.has(p.id)) return;
        const t = top(p);
        trees.push(buildNode(g, seen.has(t.id) || SHOW && !SHOW.has(t.id) ? p : t, seen, 0));
    });
    AWAY = new Set();
    return trees;
}
function initialCollapsed(g) {
    const c = new Set();
    const f = (n)=>{
        if (n.d >= 3 && n.all.length) c.add(n.p.id);
        n.all.forEach(f);
    };
    buildTrees(g).forEach(f);
    return c;
}
function householdOf(g, id) {
    const S = new Set();
    const addSp = (p)=>g.spousesOf(p).forEach((x)=>S.add(x));
    const up = (i)=>{
        const p = i ? g.byId[i] : undefined;
        if (!p || S.has(p.id)) return;
        S.add(p.id);
        addSp(p);
        up(p.father_id);
        up(p.mother_id);
    };
    const down = (p)=>{
        S.add(p.id);
        addSp(p);
        g.kidsOf(p).forEach((c)=>!S.has(c.id) && down(c));
    };
    const me = g.byId[id];
    if (!me) return S;
    up(id);
    g.sibsOf(me).forEach((s)=>{
        S.add(s.id);
        addSp(s);
    });
    [
        me,
        ...g.sibsOf(me)
    ].forEach(down);
    return S;
}
function computeLayout(g, collapsed, dims = DEFAULT_DIMS, show = null) {
    D = dims;
    SHOW = show;
    HEARTS = [];
    const cards = [];
    const lines = [];
    const units = [];
    const trees = buildTrees(g);
    let x = 0;
    trees.forEach((t)=>{
        measure(t, collapsed);
        place(t, x, 0, cards, lines, units);
        x += t.tw + D.hg * 3;
    });
    const W = Math.max(x - D.hg * 3, D.cw);
    const H = Math.max(D.ch, ...cards.map((c)=>c.y + D.ch)) + 34;
    const out = {
        cards,
        lines,
        units,
        trees,
        W,
        H,
        cardPos: Object.fromEntries(cards.map((c)=>[
                c.p.id,
                c
            ])),
        hearts: HEARTS,
        dims
    };
    D = DEFAULT_DIMS;
    SHOW = null;
    return out;
}
function myBranchCollapsed(g, id) {
    return openUp(g, compactCollapsed({
        trees: buildTrees(g)
    }, g.branchOf([
        id
    ])), id);
}
function compactCollapsed(layout, keep) {
    const c = new Set();
    const f = (n)=>{
        const mine = !!keep && (keep.has(n.p.id) || n.sps.some((s)=>keep.has(s.id)));
        if (!mine && (keep || n.d >= 1) && n.all.length) c.add(n.p.id);
        n.all.forEach(f);
    };
    layout.trees.forEach(f);
    return c;
}
function openUp(g, collapsed, id, seen = new Set()) {
    const next = new Set(collapsed);
    const walk = (i)=>{
        const p = i ? g.byId[i] : undefined;
        if (!p || seen.has(p.id)) return;
        seen.add(p.id);
        next.delete(p.id);
        walk(p.father_id);
        walk(p.mother_id);
        walk(p.spouse_id);
    };
    walk(id);
    return next;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/lifesheet.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// The printable "वंश परिचय पत्र": an artistic A4 sheet with photo, facts and biography, and (page 2) the family tree painted as a wall mural.
// It opens in a new window; the person prints it or saves it as a PDF from the browser's print dialog.
__turbopack_context__.s([
    "lifeSheetHtml",
    ()=>lifeSheetHtml,
    "openLifeSheet",
    ()=>openLifeSheet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$intro$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/intro.ts [app-client] (ecmascript)");
;
const esc = (s)=>s.replace(/[&<>"']/g, (c)=>({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
const COMMON_KEYS = [
    "गोत्र",
    "वेद",
    "प्रवर"
];
function lifeSheetHtml(s) {
    const common = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$intro$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IDENTITY"].filter((x)=>COMMON_KEYS.includes(x.k)).map((x)=>`<li><b>${esc(x.k)}</b> ${esc(x.v)} <i>${esc(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$intro$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BASIS"][x.b].l)}</i></li>`).join("");
    const bio = s.bio.split(/\n{2,}/).map((p)=>`<p>${esc(p.trim())}</p>`).join("");
    const face = s.photoUrl ? `<img src="${esc(s.photoUrl)}" alt="" />` : `<span class="ini">${esc(s.initial)}</span>`;
    return `<!doctype html><html lang="ne"><head><meta charset="utf-8"><title>${esc(s.name)} — वंश परिचय पत्र</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
@page { size: A4; margin: 0 }
* { box-sizing: border-box }
html { background: #d9d3c2 }
body { margin: 0; font-family: "Noto Serif Devanagari", "Tiro Devanagari Hindi", Georgia, serif; color: #2b2a20; -webkit-print-color-adjust: exact; print-color-adjust: exact }
.bar { position: sticky; top: 0; z-index: 5; display: flex; gap: .8rem; align-items: center; justify-content: center; padding: .6rem; background: #313d24; color: #efe9d9; font-size: 14px }
.bar button { padding: .45rem 1.1rem; border: 0; border-radius: 8px; background: #d9b36a; color: #2b2a20; font: inherit; font-weight: 700; cursor: pointer }
.sheet { width: 210mm; min-height: 297mm; margin: 12px auto; padding: 11mm; background: #f7f1e3; position: relative; box-shadow: 0 6px 30px rgba(0,0,0,.25) }
.frame { min-height: calc(297mm - 22mm); border: 1.6px solid #b58a42; outline: 1px solid #b58a42; outline-offset: -6px; padding: 10mm 11mm 8mm; position: relative; display: flex; flex-direction: column }
.corner { position: absolute; width: 14mm; height: 14mm; border: 2px solid #b58a42 }
.c1 { top: 3mm; left: 3mm; border-right: 0; border-bottom: 0 } .c2 { top: 3mm; right: 3mm; border-left: 0; border-bottom: 0 }
.c3 { bottom: 3mm; left: 3mm; border-right: 0; border-top: 0 } .c4 { bottom: 3mm; right: 3mm; border-left: 0; border-top: 0 }
.kicker { text-align: center; color: #7d5a1e; font-size: 12.5px; letter-spacing: .04em }
.rule { display: flex; align-items: center; gap: 8px; margin: 6px auto 10px; width: 60%; color: #b58a42 }
.rule::before, .rule::after { content: ""; flex: 1; border-top: 1.4px solid #b58a42 }
.rule i { width: 8px; height: 8px; background: #b58a42; transform: rotate(45deg) }
h1 { margin: 0; text-align: center; font-size: 30px; line-height: 1.3; color: #313d24; font-weight: 800 }
.line { text-align: center; margin: 4px 0 12px; font-size: 12.5px; color: #6b6a5c }
.top { display: grid; grid-template-columns: 38mm 1fr; gap: 8mm; align-items: center; margin-bottom: 8mm }
.ph { width: 38mm; height: 38mm; border-radius: 50%; overflow: hidden; border: 3px solid #d9b36a; background: #313d24; display: grid; place-items: center; box-shadow: 0 0 0 5px #f7f1e3, 0 0 0 6.4px #b58a42 }
.ph img { width: 100%; height: 100%; object-fit: cover }
.ini { font-size: 54px; font-weight: 800; color: #d9b36a }
dl { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 3px 12px; font-size: 13px }
dt { color: #7d5a1e; font-weight: 700 } dd { margin: 0 }
h2 { margin: 0 0 4px; font-size: 15px; color: #313d24; display: flex; align-items: center; gap: 8px }
h2::after { content: ""; flex: 1; border-top: 1px solid rgba(181,138,66,.6) }
.bio p { margin: 0 0 7px; font-size: 13.3px; line-height: 1.85; text-align: justify; text-indent: 1.2em }
.bio small { display: block; color: #7d5a1e; font-size: 10.5px; margin-top: 2px }
.chart { margin-top: 7mm; break-inside: avoid }
.chart svg { display: block; width: 100%; height: auto; max-height: 100mm }
.frame2 { padding: 5mm 6mm 4mm }
.mural { flex: 1; display: grid; place-items: center; min-height: 0 }
.mural svg { display: block; width: 100%; height: auto; max-height: 246mm; border-radius: 3mm }
.foot { margin-top: auto; padding-top: 6mm }
.common { margin: 0; padding: 0; list-style: none; font-size: 11.5px; line-height: 1.7; color: #47463a }
.common i { color: #7d5a1e; font-style: normal; font-size: 10px; margin-left: 4px }
.stamp { margin-top: 5px; display: flex; justify-content: space-between; color: #6b6a5c; font-size: 10.5px }
@media print { html { background: none } .bar { display: none } .sheet { margin: 0; box-shadow: none; width: 210mm; height: 297mm; min-height: 0; overflow: hidden; page-break-after: always } .sheet:last-of-type { page-break-after: auto } }
</style></head><body>
<div class="bar"><span>A4 पाना तयार छ</span><button onclick="window.print()">प्रिन्ट / PDF सेभ गर्नुहोस्</button></div>
<div class="sheet"><div class="frame"><i class="corner c1"></i><i class="corner c2"></i><i class="corner c3"></i><i class="corner c4"></i>
<div class="kicker">बराल वंशावली · वंश परिचय पत्र</div><div class="rule"><i></i></div>
<h1>${esc(s.name)}</h1>
${s.line.length > 1 ? `<div class="line">${esc(s.line.join(" → "))}</div>` : `<div class="line">&nbsp;</div>`}
<div class="top"><div class="ph">${face}</div><dl>${s.facts.map((f)=>`<dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd>`).join("")}</dl></div>
${bio ? `<div class="bio"><h2>जीवनी</h2>${bio}${s.bioAi ? "<small>यो जीवनी रेकर्डमा भएका तथ्यबाट लेखेको हो।</small>" : ""}</div>` : ""}
${s.mural ? "" : `<div class="chart"><h2>हजुरबुबादेखिको वंशवृक्ष</h2>${s.chart}</div>`}
<div class="foot">${s.baral ? `<h2>साझा वंश-जानकारी</h2><ul class="common">${common}</ul>` : ""}<div class="stamp"><span>vanshavali.sarojbaral.com.np</span><span>${esc(s.today)}</span></div></div>
</div></div>
${s.mural ? `<div class="sheet"><div class="frame frame2"><i class="corner c1"></i><i class="corner c2"></i><i class="corner c3"></i><i class="corner c4"></i><div class="mural">${s.mural}</div><div class="stamp"><span>${esc(s.name)} · वंशवृक्ष</span><span>${esc(s.today)}</span></div></div></div>` : ""}
</body></html>`;
}
function openLifeSheet(html, pre) {
    const w = pre ?? window.open("", "_blank");
    if (!w) return false;
    w.document.open();
    w.document.write(html);
    w.document.close();
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/lineage.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "हजुरबुबादेखिको वंशवृक्ष": an SVG of one person's close lineage — grandparents (both sides), parents,
// the person with siblings and spouse(s), and their children. Used on the profile page, the life-sheet print and the home hero.
__turbopack_context__.s([
    "lineageSvg",
    ()=>lineageSvg
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
const U = 176; // column width
const CW = 152; // card width
const CH = 108; // card height
const ROW = 156; // row pitch
const FONT = 'font-family="Noto Serif Devanagari, Tiro Devanagari Hindi, serif"';
const esc = (s)=>s.replace(/[&<>"']/g, (c)=>({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
const cut = (s, n)=>Array.from(s).length > n ? Array.from(s).slice(0, n - 1).join("") + "…" : s;
const lifeSpan = (p)=>{
    const b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs);
    const d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.death_bs);
    if (b && d) return `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(b)} – ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(d)}`;
    if (b) return p.is_living === false ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(b)} – ` : `जन्म ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(b)}`;
    if (d) return `मृ. ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(d)}`;
    return "";
};
function lineageSvg(g, p, o = {}) {
    const { byId } = g;
    const label = (n)=>o.noLabels ? "" : n;
    const nodes = [];
    const at = (id)=>id ? byId[id] : undefined;
    const byGender = (m, f, x)=>x.gender === "F" ? f : m;
    const father = at(p.father_id);
    const mother = at(p.mother_id);
    const maternal = o.maternal !== false;
    // ---- row 2: siblings + the person + spouses (centred on 0)
    const sibsAll = g.sibsOf(p).filter((s)=>s.id !== p.id).sort(g.byBirth);
    const sibs = o.maxSibs === undefined ? sibsAll : sibsAll.slice(0, o.maxSibs);
    const all = [
        ...sibs,
        p
    ].sort(g.byBirth);
    const spouses = g.spousesOf(p).map((id)=>byId[id]).filter(Boolean);
    const items = [];
    all.forEach((x)=>{
        if (x.id === p.id) {
            items.push({
                p: x,
                label: o.selfLabel || "",
                focus: true
            });
            spouses.forEach((s)=>items.push({
                    p: s,
                    label: byGender("पति", "पत्नी", s),
                    spouseOf: true
                }));
        } else items.push({
            p: x,
            label: byGender("दाजु/भाइ", "दिदी/बहिनी", x)
        });
    });
    const w2 = items.length * U;
    items.forEach((it, i)=>nodes.push({
            p: it.p,
            cx: -w2 / 2 + U / 2 + i * U,
            row: 2,
            label: label(it.label),
            focus: it.focus
        }));
    const me = nodes.find((n)=>n.focus);
    const mySpouses = nodes.filter((n, i)=>n.row === 2 && items[i].spouseOf);
    // ---- row 1: parents, spread so that their own parents fit above
    const twoPar = !!(father && mother);
    const gpN = (par)=>par ? [
            at(par.father_id),
            at(par.mother_id)
        ].filter(Boolean).length : 0;
    const left = gpN(father);
    const right = maternal ? gpN(mother) : 0;
    // parents sit just far enough apart that both grandparent pairs fit above them
    const gap = twoPar ? Math.max(U, (left + right) / 2 * U + (left && right ? 0.5 * U : 0)) : 0;
    const fx = twoPar ? -gap / 2 : 0;
    const mx = twoPar ? gap / 2 : 0;
    if (father) nodes.push({
        p: father,
        cx: fx,
        row: 1,
        label: label("बुबा")
    });
    if (mother) nodes.push({
        p: mother,
        cx: mx,
        row: 1,
        label: label("आमा")
    });
    // ---- row 0: grandparents (pairs around each parent)
    const pair = (par, cx, tags)=>{
        if (!par) return;
        const gf = at(par.father_id);
        const gm = at(par.mother_id);
        if (gf && gm) {
            nodes.push({
                p: gf,
                cx: cx - U / 2,
                row: 0,
                label: label(tags[0])
            });
            nodes.push({
                p: gm,
                cx: cx + U / 2,
                row: 0,
                label: label(tags[1])
            });
        } else if (gf) nodes.push({
            p: gf,
            cx,
            row: 0,
            label: label(tags[0])
        });
        else if (gm) nodes.push({
            p: gm,
            cx,
            row: 0,
            label: label(tags[1])
        });
    };
    pair(father, fx, [
        "हजुरबुबा",
        "हजुरआमा"
    ]);
    if (maternal) pair(mother, mx, [
        "आमाका पिता",
        "आमाकी आमा"
    ]);
    // ---- row 3: children
    const kidsAll = o.kids === false ? [] : g.kidsOf(p).slice().sort(g.byBirth);
    const kids = o.maxKids === undefined ? kidsAll : kidsAll.slice(0, o.maxKids);
    if (kids.length) {
        const mid = mySpouses.length ? (me.cx + mySpouses[mySpouses.length - 1].cx) / 2 : me.cx;
        kids.forEach((k, i)=>nodes.push({
                p: k,
                cx: mid - kids.length * U / 2 + U / 2 + i * U,
                row: 3,
                label: label(byGender("छोरा", "छोरी", k))
            }));
    }
    const rows = new Set(nodes.map((n)=>n.row));
    const topRow = Math.min(...rows);
    const botRow = Math.max(...rows);
    const minX = Math.min(...nodes.map((n)=>n.cx - CW / 2)) - 24;
    const maxX = Math.max(...nodes.map((n)=>n.cx + CW / 2)) + 24;
    const width = Math.max(maxX - minX, 360);
    const shift = -minX + (width - (maxX - minX)) / 2;
    const height = (botRow - topRow) * ROW + CH + 48;
    const X = (n)=>n.cx + shift;
    const Y = (row)=>24 + (row - topRow) * ROW;
    const nodeOf = (id)=>nodes.find((n)=>n.p.id === id);
    const nm = (x)=>o.nm ? o.nm(x) : x.name;
    // ---- connectors (drawn first, under the cards)
    let lines = "";
    const stroke = 'fill="none" stroke="#b58a42" stroke-width="1.6" stroke-linecap="round"';
    const drop = (fromX, fromRow, toX, toRow)=>{
        const y1 = Y(fromRow) + CH;
        const y2 = Y(toRow);
        const my = y1 + (y2 - y1) / 2;
        lines += `<path d="M${fromX} ${y1} V${my} H${toX} V${y2}" ${stroke}/>`;
    };
    const couple = (a, b)=>{
        const y = Y(a.row) + CH / 2;
        const x1 = Math.min(X(a), X(b)) + CW / 2;
        const x2 = Math.max(X(a), X(b)) - CW / 2;
        lines += `<path d="M${x1} ${y} H${x2}" ${stroke} stroke-dasharray="0"/>`;
        lines += `<path d="M${(x1 + x2) / 2} ${y + 5} c-7 -6 -7 -13 0 -13 c7 0 7 7 0 13z" fill="#b58a42" transform="translate(0 2)"/>`;
    };
    const fn = father && nodeOf(father.id);
    const mn = mother && nodeOf(mother.id);
    // grandparents -> each parent
    [
        fn,
        mn
    ].forEach((pn)=>{
        if (!pn) return;
        const gs = [
            at(pn.p.father_id),
            at(pn.p.mother_id)
        ].map((x)=>x && nodeOf(x.id)).filter(Boolean);
        if (!gs.length) return;
        if (gs.length === 2) couple(gs[0], gs[1]);
        drop(gs.reduce((s, n)=>s + X(n), 0) / gs.length, 0, X(pn), 1);
    });
    if (fn && mn) couple(fn, mn);
    // parents -> siblings (and the person)
    const parentX = fn && mn ? (X(fn) + X(mn)) / 2 : fn ? X(fn) : mn ? X(mn) : null;
    if (parentX !== null) nodes.filter((n)=>n.row === 2 && !items[nodes.indexOf(n)]?.spouseOf).forEach((n)=>drop(parentX, 1, X(n), 2));
    mySpouses.forEach((s)=>couple(me, s));
    // the person (+ spouse) -> children
    if (kids.length) {
        const mid = mySpouses.length ? (X(me) + X(mySpouses[mySpouses.length - 1])) / 2 : X(me);
        nodes.filter((n)=>n.row === 3).forEach((n)=>drop(mid, 2, X(n), 3));
    }
    // ---- cards
    let cards = "";
    let defs = "";
    nodes.forEach((n, i)=>{
        const x = X(n) - CW / 2;
        const y = Y(n.row);
        const p = n.p;
        const name = cut(nm(p), 15);
        const fill = n.focus ? "#313d24" : "#fffdf8";
        const ink = n.focus ? "#ffffff" : "#2b2a20";
        const sub = n.focus ? "#d9b36a" : "#7d5a1e";
        const accent = p.gender === "F" ? "#a4506a" : p.gender === "M" ? "#44563a" : "#6b6a5c";
        const cx = x + CW / 2;
        const cy = y + 34;
        let face;
        if (p.photo_url && !p.is_locked) {
            defs += `<clipPath id="ln${i}"><circle cx="${cx}" cy="${cy}" r="24"/></clipPath>`;
            face = `<image href="${esc(p.photo_url)}" x="${cx - 24}" y="${cy - 24}" width="48" height="48" preserveAspectRatio="xMidYMid slice" clip-path="url(#ln${i})"/><circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="#d9b36a" stroke-width="2"/>`;
        } else {
            const ini = esc(Array.from(nm(p).trim())[0] || "•");
            face = `<circle cx="${cx}" cy="${cy}" r="24" fill="${accent}" stroke="#d9b36a" stroke-width="2"/><text x="${cx}" y="${cy + 8}" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" ${FONT}>${ini}</text>`;
        }
        const gone = p.is_living === false ? "स्व. " : "";
        cards += `<g><rect x="${x}" y="${y}" width="${CW}" height="${CH}" rx="14" fill="${fill}" stroke="${n.focus ? "#d9b36a" : "#b58a42"}" stroke-width="${n.focus ? 2.4 : 1.2}"/>` + face + `<text x="${cx}" y="${y + 77}" text-anchor="middle" font-size="14" font-weight="700" fill="${ink}" ${FONT}>${esc(gone + name)}</text>` + (n.label ? `<text x="${cx}" y="${y + 94}" text-anchor="middle" font-size="11" fill="${sub}" ${FONT}>${esc(n.label)}${lifeSpan(p) ? " · " + esc(lifeSpan(p)) : ""}</text>` : lifeSpan(p) ? `<text x="${cx}" y="${y + 94}" text-anchor="middle" font-size="11" fill="${sub}" ${FONT}>${esc(lifeSpan(p))}</text>` : "") + `</g>`;
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(nm(p))} को वंशवृक्ष"><defs>${defs}</defs>${lines}${cards}</svg>`;
    return {
        svg,
        width,
        height,
        moreSibs: sibsAll.length - sibs.length,
        moreKids: kidsAll.length - kids.length
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/localLevels.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Nepal's local levels (नगरपालिका / गाउँपालिका) — name, type (म महानगर · उ उप-महानगर · न नगर · गा गाउँ), district, centre point.
// Source: the MIT-licensed npm package `nepal-geojson` (high-resolution layer scraped from sthaniya.gov.np); centre = centroid of the largest polygon.
// About 746 of the 753 local levels; a few split / merged ones may be missing — the admin can add any missing place by hand.
__turbopack_context__.s([
    "LOCAL_LEVELS",
    ()=>LOCAL_LEVELS
]);
const LOCAL_LEVELS = [
    [
        "बान्निगढी जयगढ गाउँपालिका",
        "गा",
        "अछाम",
        29.189,
        81.298
    ],
    [
        "चौरपाटी गाउँपालिका",
        "गा",
        "अछाम",
        29.182,
        81.127
    ],
    [
        "ढकारी गाउँपालिका",
        "गा",
        "अछाम",
        28.976,
        81.228
    ],
    [
        "कमलबजार नगरपालिका",
        "न",
        "अछाम",
        29.06,
        81.338
    ],
    [
        "मंगलसेन नगरपालिका",
        "न",
        "अछाम",
        29.102,
        81.225
    ],
    [
        "मेल्लेख गाउँपालिका",
        "गा",
        "अछाम",
        29.263,
        81.319
    ],
    [
        "पन्चदेवल विनायक नगरपालिका",
        "न",
        "अछाम",
        29.108,
        81.452
    ],
    [
        "रामारोशन गाउँपालिका",
        "गा",
        "अछाम",
        29.204,
        81.42
    ],
    [
        "साँफेबगर नगरपालिका",
        "न",
        "अछाम",
        29.269,
        81.206
    ],
    [
        "तुर्माखाँद गाउँपालिका",
        "गा",
        "अछाम",
        28.907,
        81.429
    ],
    [
        "भूमिकास्थान नगरपालिका",
        "न",
        "अर्घाखाँची",
        27.987,
        83.037
    ],
    [
        "छत्रदेव गाउँपालिका",
        "गा",
        "अर्घाखाँची",
        27.995,
        83.226
    ],
    [
        "मालारानी गाउँपालिका",
        "गा",
        "अर्घाखाँची",
        28.065,
        83.091
    ],
    [
        "पाणिनी गाउँपालिका",
        "गा",
        "अर्घाखाँची",
        27.887,
        83.245
    ],
    [
        "सन्धिखर्क नगरपालिका",
        "न",
        "अर्घाखाँची",
        27.974,
        83.138
    ],
    [
        "शितगंगा नगरपालिका",
        "न",
        "अर्घाखाँची",
        27.841,
        83.014
    ],
    [
        "वडिगाड गाउँपालिका",
        "गा",
        "बागलुङ",
        28.271,
        83.241
    ],
    [
        "बागलुङ नगरपालिका",
        "न",
        "बागलुङ",
        28.246,
        83.596
    ],
    [
        "वरेङ गाउँपालिका",
        "गा",
        "बागलुङ",
        28.15,
        83.472
    ],
    [
        "ढोरपाटन नगरपालिका",
        "न",
        "बागलुङ",
        28.394,
        83.14
    ],
    [
        "गल्कोट नगरपालिका",
        "न",
        "बागलुङ",
        28.233,
        83.39
    ],
    [
        "जैमूनी नगरपालिका",
        "न",
        "बागलुङ",
        28.158,
        83.581
    ],
    [
        "काठेखोला गाउँपालिका",
        "गा",
        "बागलुङ",
        28.262,
        83.512
    ],
    [
        "निसीखोला गाउँपालिका",
        "गा",
        "बागलुङ",
        28.383,
        83.021
    ],
    [
        "तमानखोला गाउँपालिका",
        "गा",
        "बागलुङ",
        28.437,
        83.223
    ],
    [
        "ताराखोला गाउँपालिका",
        "गा",
        "बागलुङ",
        28.312,
        83.402
    ],
    [
        "दशरथचन्द नगरपालिका",
        "न",
        "बैतडी",
        29.535,
        80.431
    ],
    [
        "डीलासैनी गाउँपालिका",
        "गा",
        "बैतडी",
        29.665,
        80.648
    ],
    [
        "दोगडाकेदार गाउँपालिका",
        "गा",
        "बैतडी",
        29.597,
        80.528
    ],
    [
        "मेलौली नगरपालिका",
        "न",
        "बैतडी",
        29.429,
        80.42
    ],
    [
        "पञ्चेश्वर गाउँपालिका",
        "गा",
        "बैतडी",
        29.447,
        80.319
    ],
    [
        "पाटन नगरपालिका",
        "न",
        "बैतडी",
        29.445,
        80.578
    ],
    [
        "पुर्चौडी नगरपालिका",
        "न",
        "बैतडी",
        29.599,
        80.7
    ],
    [
        "शिवनाथ गाउँपालिका",
        "गा",
        "बैतडी",
        29.371,
        80.335
    ],
    [
        "सिगास गाउँपालिका",
        "गा",
        "बैतडी",
        29.451,
        80.781
    ],
    [
        "सुर्नया गाउँपालिका",
        "गा",
        "बैतडी",
        29.526,
        80.606
    ],
    [
        "वित्थडचिर गाउँपालिका",
        "गा",
        "बझाङ",
        29.517,
        80.833
    ],
    [
        "बुंगल नगरपालिका",
        "न",
        "बझाङ",
        29.66,
        80.93
    ],
    [
        "छबिसपाथिभेरा गाउँपालिका",
        "गा",
        "बझाङ",
        29.559,
        81.057
    ],
    [
        "दुर्गाथली गाउँपालिका",
        "गा",
        "बझाङ",
        29.528,
        81.004
    ],
    [
        "जयपृथ्वी नगरपालिका",
        "न",
        "बझाङ",
        29.54,
        81.192
    ],
    [
        "साइपाल गाउँपालिका",
        "गा",
        "बझाङ",
        29.868,
        81.298
    ],
    [
        "केदारस्युँ गाउँपालिका",
        "गा",
        "बझाङ",
        29.513,
        80.932
    ],
    [
        "खप्तडछान्ना गाउँपालिका",
        "गा",
        "बझाङ",
        29.455,
        81.196
    ],
    [
        "मष्टा गाउँपालिका",
        "गा",
        "बझाङ",
        29.545,
        81.29
    ],
    [
        "सूर्मा गाउँपालिका",
        "गा",
        "बझाङ",
        29.678,
        81.125
    ],
    [
        "तलकोट गाउँपालिका",
        "गा",
        "बझाङ",
        29.66,
        81.295
    ],
    [
        "थलारा गाउँपालिका",
        "गा",
        "बझाङ",
        29.45,
        81.007
    ],
    [
        "बडीमालिका नगरपालिका",
        "न",
        "बाजुरा",
        29.433,
        81.496
    ],
    [
        "बुढीगंगा गाउँपालिका",
        "न",
        "बाजुरा",
        29.362,
        81.319
    ],
    [
        "बुढीनन्दा नगरपालिका",
        "न",
        "बाजुरा",
        29.529,
        81.617
    ],
    [
        "खप्तड छेडेदह गाउँपालिका",
        "गा",
        "बाजुरा",
        29.407,
        81.297
    ],
    [
        "गौमुल गाउँपालिका",
        "गा",
        "बाजुरा",
        29.559,
        81.449
    ],
    [
        "हिमाली गाउँपालिका",
        "गा",
        "बाजुरा",
        29.752,
        81.658
    ],
    [
        "जगन्‍नाथ गाउँपालिका",
        "गा",
        "बाजुरा",
        29.392,
        81.661
    ],
    [
        "स्वामीकार्तिक खापर गाउँपालिका",
        "गा",
        "बाजुरा",
        29.437,
        81.756
    ],
    [
        "त्रिवेणी गाउँपालिका",
        "न",
        "बाजुरा",
        29.329,
        81.42
    ],
    [
        "बैजनाथ गाउँपालिका",
        "गा",
        "बाँके",
        28.239,
        81.639
    ],
    [
        "डुडुवा गाउँपालिका",
        "गा",
        "बाँके",
        28.031,
        81.705
    ],
    [
        "जानकी गाउँपालिका",
        "गा",
        "बाँके",
        28.091,
        81.603
    ],
    [
        "खजुरा गाउँपालिका",
        "गा",
        "बाँके",
        28.127,
        81.558
    ],
    [
        "कोहलपुर नगरपालिका",
        "न",
        "बाँके",
        28.216,
        81.719
    ],
    [
        "नरैनापुर गाउँपालिका",
        "गा",
        "बाँके",
        27.928,
        81.862
    ],
    [
        "नेपालगंज उपमहानगरपालिका",
        "उ",
        "बाँके",
        28.06,
        81.646
    ],
    [
        "राप्तीसोनारी गाउँपालिका",
        "गा",
        "बाँके",
        28.073,
        81.923
    ],
    [
        "आदर्श कोटवाल गाउँपालिका",
        "गा",
        "बारा",
        26.945,
        85.142
    ],
    [
        "बारागढीगाउँपालिका",
        "गा",
        "बारा",
        26.997,
        85.136
    ],
    [
        "विश्रामपुर गाउँपालिका",
        "गा",
        "बारा",
        26.988,
        84.908
    ],
    [
        "देवताल गाउँपालिका",
        "गा",
        "बारा",
        26.944,
        85.005
    ],
    [
        "जीतपुरसिमरा उपमहानगरपालिका",
        "उ",
        "बारा",
        27.201,
        85.008
    ],
    [
        "कलैया उपमहानगरपालिका",
        "उ",
        "बारा",
        27.029,
        85.009
    ],
    [
        "करैयामाई गाउँपालिका",
        "गा",
        "बारा",
        27.037,
        85.096
    ],
    [
        "कोल्हवी नगरपालिका",
        "न",
        "बारा",
        27.104,
        85.146
    ],
    [
        "महागढीमाई नगरपालिका",
        "न",
        "बारा",
        26.983,
        85.058
    ],
    [
        "निजगढ नगरपालिका",
        "न",
        "बारा",
        27.234,
        85.137
    ],
    [
        "पचरौता नगरपालिका",
        "न",
        "बारा",
        26.896,
        85.075
    ],
    [
        "परवानीपुर गाउँपालिका",
        "गा",
        "बारा",
        27.056,
        84.931
    ],
    [
        "फेटा गाउँपालिका",
        "गा",
        "बारा",
        27,
        84.943
    ],
    [
        "प्रसौनी गाउँपालिका",
        "गा",
        "बारा",
        27.047,
        84.953
    ],
    [
        "सिम्रौनगढ नगरपालिका",
        "न",
        "बारा",
        26.896,
        85.136
    ],
    [
        "सुवर्ण गाउँपालिका",
        "गा",
        "बारा",
        26.919,
        85.039
    ],
    [
        "गुलरियानगरपालिका",
        "न",
        "बर्दिया",
        28.211,
        81.346
    ],
    [
        "मधुवननगरपालिका",
        "न",
        "बर्दिया",
        28.34,
        81.259
    ],
    [
        "राजापुरनगरपालिका",
        "न",
        "बर्दिया",
        28.421,
        81.138
    ],
    [
        "ठाकुरबाबानगरपालिका",
        "न",
        "बर्दिया",
        28.442,
        81.296
    ],
    [
        "गेरुवागाउँपालिका",
        "गा",
        "बर्दिया",
        28.502,
        81.203
    ],
    [
        "बारबर्दियानगरपालिका",
        "न",
        "बर्दिया",
        28.323,
        81.384
    ],
    [
        "बढैयातालगाउँपालिका",
        "गा",
        "बर्दिया",
        28.171,
        81.481
    ],
    [
        "बाँसगढीनगरपालिका",
        "न",
        "बर्दिया",
        28.26,
        81.528
    ],
    [
        "भक्तपुर नगरपालिका",
        "न",
        "भक्तपुर",
        27.675,
        85.43
    ],
    [
        "चाँगुनारायण नगरपालिका",
        "न",
        "भक्तपुर",
        27.696,
        85.463
    ],
    [
        "मध्यपुर थिमी नगरपालिका",
        "न",
        "भक्तपुर",
        27.683,
        85.382
    ],
    [
        "सूर्यविनायक नगरपालिका",
        "न",
        "भक्तपुर",
        27.649,
        85.425
    ],
    [
        "आमचोक गाउँपालिका",
        "गा",
        "भोजपुर",
        26.965,
        87.021
    ],
    [
        "अरुण गाउँपालिका",
        "गा",
        "भोजपुर",
        27.19,
        87.197
    ],
    [
        "भोजपुर नगरपालिका",
        "न",
        "भोजपुर",
        27.202,
        87.058
    ],
    [
        "हतुवागढी गाउँपालिका",
        "गा",
        "भोजपुर",
        27.004,
        87.129
    ],
    [
        "पौवादुङमा गाउँपालिका",
        "गा",
        "भोजपुर",
        27.125,
        87.145
    ],
    [
        "रामप्रसाद राई गाउँपालिका",
        "गा",
        "भोजपुर",
        27.085,
        87.021
    ],
    [
        "साल्पासिलिछो गाउँपालिका",
        "गा",
        "भोजपुर",
        27.399,
        87.003
    ],
    [
        "षडानन्द नगरपालिका",
        "न",
        "भोजपुर",
        27.33,
        87.109
    ],
    [
        "टेम्केमैयुङ गाउँपालिका",
        "गा",
        "भोजपुर",
        27.211,
        86.966
    ],
    [
        "भरतपुर महानगरपालिका",
        "म",
        "चितवन",
        27.653,
        84.384
    ],
    [
        "इच्छाकामना गाउँपालिका",
        "गा",
        "चितवन",
        27.803,
        84.591
    ],
    [
        "कालिका गाउँपालिका",
        "न",
        "चितवन",
        27.71,
        84.586
    ],
    [
        "खैरहनी नगरपालिका",
        "न",
        "चितवन",
        27.606,
        84.571
    ],
    [
        "मादी नगरपालिका",
        "न",
        "चितवन",
        27.421,
        84.371
    ],
    [
        "राप्ती नगरपालिका",
        "न",
        "चितवन",
        27.649,
        84.69
    ],
    [
        "रत्ननगर नगरपालिका",
        "न",
        "चितवन",
        27.619,
        84.514
    ],
    [
        "अजयमेरु गाउँपालिका",
        "गा",
        "डडेलधुरा",
        29.361,
        80.518
    ],
    [
        "आलिताल गाउँपालिका",
        "गा",
        "डडेलधुरा",
        29.135,
        80.511
    ],
    [
        "अमरगढी नगरपालिका",
        "न",
        "डडेलधुरा",
        29.283,
        80.583
    ],
    [
        "भागेश्वर गाउँपालिका",
        "गा",
        "डडेलधुरा",
        29.281,
        80.405
    ],
    [
        "गन्यापधुरा गाउँपालिका",
        "गा",
        "डडेलधुरा",
        29.246,
        80.677
    ],
    [
        "नवदुर्गा गाउँपालिका",
        "गा",
        "डडेलधुरा",
        29.358,
        80.7
    ],
    [
        "परशुराम नगरपालिका",
        "न",
        "डडेलधुरा",
        29.129,
        80.345
    ],
    [
        "आठबीस नगरपालिका",
        "न",
        "दैलेख",
        29.024,
        81.491
    ],
    [
        "भगवतीमाई गाउँपालिका",
        "गा",
        "दैलेख",
        28.793,
        81.831
    ],
    [
        "भैरवी गाउँपालिका",
        "गा",
        "दैलेख",
        28.952,
        81.643
    ],
    [
        "चामुण्डा विन्द्रासैनी नगरपालिका",
        "न",
        "दैलेख",
        28.935,
        81.559
    ],
    [
        "दुल्लु नगरपालिका",
        "न",
        "दैलेख",
        28.832,
        81.607
    ],
    [
        "डुंगेश्वर गाउँपालिका",
        "गा",
        "दैलेख",
        28.749,
        81.719
    ],
    [
        "गुराँस गाउँपालिका",
        "गा",
        "दैलेख",
        28.706,
        81.683
    ],
    [
        "महावु गाउँपालिका",
        "गा",
        "दैलेख",
        28.948,
        81.693
    ],
    [
        "नारायण नगरपालिका",
        "न",
        "दैलेख",
        28.862,
        81.739
    ],
    [
        "नौमुले गाउँपालिका",
        "गा",
        "दैलेख",
        28.931,
        81.823
    ],
    [
        "ठाँटीकाँध गाउँपालिका",
        "गा",
        "दैलेख",
        29.002,
        81.551
    ],
    [
        "बबई गाउँपालिका",
        "गा",
        "दाङ",
        28.173,
        82.085
    ],
    [
        "बंगलाचुली गाउँपालिका",
        "गा",
        "दाङ",
        27.99,
        82.66
    ],
    [
        "दंगीशरण गाउँपालिका",
        "गा",
        "दाङ",
        28.085,
        82.175
    ],
    [
        "गढवा गाउँपालिका",
        "गा",
        "दाङ",
        27.767,
        82.605
    ],
    [
        "घोराही उपमहानगरपालिका",
        "उ",
        "दाङ",
        28.023,
        82.477
    ],
    [
        "लमही नगरपालिका",
        "न",
        "दाङ",
        27.913,
        82.417
    ],
    [
        "राजपुर नगरपालिका",
        "न",
        "दाङ",
        27.839,
        82.311
    ],
    [
        "राप्ती नगरपालिका",
        "न",
        "दाङ",
        27.868,
        82.699
    ],
    [
        "शान्तिनगर गाउँपालिका",
        "गा",
        "दाङ",
        28.183,
        82.191
    ],
    [
        "तुल्सीपुर उपमहानगरपालिका",
        "उ",
        "दाङ",
        28.112,
        82.306
    ],
    [
        "अपिहिमाल गाउँपालिका",
        "गा",
        "दार्चुला",
        29.861,
        80.906
    ],
    [
        "व्यास नगरपालिका",
        "न",
        "दार्चुला",
        30.133,
        80.861
    ],
    [
        "दुहुँ गाउँपालिका",
        "गा",
        "दार्चुला",
        29.886,
        80.616
    ],
    [
        "लेकम गाउँपालिका",
        "गा",
        "दार्चुला",
        29.66,
        80.457
    ],
    [
        "महाकाली नगरपालिका",
        "न",
        "दार्चुला",
        29.804,
        80.541
    ],
    [
        "मालिकार्जुन गाउँपालिका",
        "गा",
        "दार्चुला",
        29.733,
        80.435
    ],
    [
        "मार्मा गाउँपालिका",
        "गा",
        "दार्चुला",
        29.739,
        80.82
    ],
    [
        "नौगाड गाउँपालिका",
        "गा",
        "दार्चुला",
        29.794,
        80.665
    ],
    [
        "शैल्यशिखर नगरपालिका",
        "न",
        "दार्चुला",
        29.709,
        80.57
    ],
    [
        "बेनीघाट रोराङ्ग गाउँपालिका",
        "गा",
        "धादिङ",
        27.756,
        84.766
    ],
    [
        "धुनीबेंशी नगरपालिका",
        "न",
        "धादिङ",
        27.73,
        85.18
    ],
    [
        "गजुरी गाउँपालिका",
        "गा",
        "धादिङ",
        27.75,
        84.903
    ],
    [
        "गल्छी गाउँपालिका",
        "गा",
        "धादिङ",
        27.793,
        84.988
    ],
    [
        "गङ्गाजमुना गाउँपालिका",
        "गा",
        "धादिङ",
        28.086,
        84.93
    ],
    [
        "ज्वालामूखी गाउँपालिका",
        "गा",
        "धादिङ",
        27.923,
        84.792
    ],
    [
        "खनियाबास गाउँपालिका",
        "गा",
        "धादिङ",
        28.082,
        85.043
    ],
    [
        "नेत्रावती डबजोङ गाउँपालिका",
        "गा",
        "धादिङ",
        27.987,
        84.972
    ],
    [
        "निलकण्ठ नगरपालिका",
        "न",
        "धादिङ",
        27.919,
        84.92
    ],
    [
        "रुवी भ्याली गाउँपालिका",
        "गा",
        "धादिङ",
        28.222,
        85.091
    ],
    [
        "सिद्धलेक गाउँपालिका",
        "गा",
        "धादिङ",
        27.843,
        84.845
    ],
    [
        "थाक्रे गाउँपालिका",
        "गा",
        "धादिङ",
        27.738,
        85.065
    ],
    [
        "त्रिपुरासुन्दरी गाउँपालिका",
        "गा",
        "धादिङ",
        28.022,
        84.858
    ],
    [
        "चौविसे गाउँपालिका",
        "गा",
        "धनकुटा",
        26.914,
        87.475
    ],
    [
        "छथर जोरपाटी गाउँपालिका",
        "गा",
        "धनकुटा",
        27.027,
        87.388
    ],
    [
        "धनकुटा नगरपालिका",
        "न",
        "धनकुटा",
        26.983,
        87.328
    ],
    [
        "सहिदभूमि गाउँपालिका",
        "गा",
        "धनकुटा",
        26.955,
        87.216
    ],
    [
        "महालक्ष्मी नगरपालिका",
        "न",
        "धनकुटा",
        27.137,
        87.33
    ],
    [
        "पाख्रिबास नगरपालिका",
        "न",
        "धनकुटा",
        27.053,
        87.252
    ],
    [
        "साँगुरीगढी गाउँपालिका",
        "गा",
        "धनकुटा",
        26.896,
        87.307
    ],
    [
        "औरही गाउँपालिका",
        "गा",
        "धनुषा",
        26.712,
        86.016
    ],
    [
        "बटेश्वर गाउँपालिका",
        "गा",
        "धनुषा",
        26.885,
        85.923
    ],
    [
        "विदेह नगरपालिका",
        "न",
        "धनुषा",
        26.679,
        86.06
    ],
    [
        "क्षिरेश्वरनाथ नगरपालिका",
        "न",
        "धनुषा",
        26.847,
        85.973
    ],
    [
        "धनौजी गाउँपालिका",
        "गा",
        "धनुषा",
        26.677,
        85.983
    ],
    [
        "धनुषाधाम नगरपालिका",
        "न",
        "धनुषा",
        26.874,
        86.043
    ],
    [
        "गणेशमान चारनाथ नगरपालिका",
        "न",
        "धनुषा",
        26.939,
        86.123
    ],
    [
        "हंसपुर नगरपालिका",
        "न",
        "धनुषा",
        26.758,
        86.028
    ],
    [
        "जनकनन्दिनी गाउँपालिका",
        "गा",
        "धनुषा",
        26.645,
        86.134
    ],
    [
        "जनकपुरधाम उपमहानगरपालिका",
        "उ",
        "धनुषा",
        26.726,
        85.934
    ],
    [
        "कमला नगरपालिका",
        "न",
        "धनुषा",
        26.7,
        86.156
    ],
    [
        "लक्ष्मीनिया गाउँपालिका",
        "गा",
        "धनुषा",
        26.798,
        85.934
    ],
    [
        "मिथिला नगरपालिका",
        "न",
        "धनुषा",
        26.979,
        85.965
    ],
    [
        "मिथिला बिहारी नगरपालिका",
        "न",
        "धनुषा",
        26.798,
        86.001
    ],
    [
        "मुखियापट्टी मुसहरमिया गाउँपालिका",
        "गा",
        "धनुषा",
        26.604,
        85.879
    ],
    [
        "नगराइन नगरपालिका",
        "न",
        "धनुषा",
        26.644,
        85.925
    ],
    [
        "सबैला नगरपालिका",
        "न",
        "धनुषा",
        26.799,
        86.102
    ],
    [
        "शहीदनगर नगरपालिका",
        "न",
        "धनुषा",
        26.735,
        86.107
    ],
    [
        "वैतेश्वर गाउँपालिका",
        "गा",
        "दोलखा",
        27.634,
        86.128
    ],
    [
        "भिमेश्वर नगरपालिका",
        "न",
        "दोलखा",
        27.687,
        86.018
    ],
    [
        "विगु गाउँपालिका",
        "गा",
        "दोलखा",
        27.936,
        86.159
    ],
    [
        "गौरीशङ्कर गाउँपालिका",
        "गा",
        "दोलखा",
        27.824,
        86.343
    ],
    [
        "जिरी नगरपालिका",
        "न",
        "दोलखा",
        27.664,
        86.283
    ],
    [
        "कालिन्चोक गाउँपालिका",
        "गा",
        "दोलखा",
        27.75,
        86.088
    ],
    [
        "मेलुङ्ग गाउँपालिका",
        "गा",
        "दोलखा",
        27.544,
        86.043
    ],
    [
        "शैलुङ्ग गाउँपालिका",
        "गा",
        "दोलखा",
        27.618,
        85.979
    ],
    [
        "तामाकोशी गाउँपालिका",
        "गा",
        "दोलखा",
        27.546,
        86.122
    ],
    [
        "छार्का ताङसोङ गाउँपालिका",
        "गा",
        "डोल्पा",
        28.979,
        83.368
    ],
    [
        "दालोमे गाउँपालिका",
        "गा",
        "मुस्ताङ",
        29.105,
        83.627
    ],
    [
        "डोल्पो बुद्ध गाउँपालिका",
        "गा",
        "डोल्पा",
        29.274,
        83.265
    ],
    [
        "जगदुल्ला गाउँपालिका",
        "गा",
        "डोल्पा",
        29.24,
        82.647
    ],
    [
        "काईके गाउँपालिका",
        "गा",
        "डोल्पा",
        28.905,
        83.047
    ],
    [
        "मुड्केचुला गाउँपालिका",
        "गा",
        "डोल्पा",
        29.051,
        82.511
    ],
    [
        "शे फोक्सुन्डो गाउँपालिका",
        "गा",
        "डोल्पा",
        29.382,
        82.965
    ],
    [
        "ठुली भेरी नगरपालिका",
        "न",
        "डोल्पा",
        28.932,
        82.867
    ],
    [
        "त्रिपुरासुन्दरी गाउँपालिका",
        "न",
        "डोल्पा",
        29.022,
        82.75
    ],
    [
        "आदर्श गाउँपालिका",
        "गा",
        "डोटी",
        29.344,
        80.875
    ],
    [
        "बडीकेदार गाउँपालिका",
        "गा",
        "डोटी",
        29.022,
        80.881
    ],
    [
        "बोगटान फुड्सिल गाउँपालिका",
        "गा",
        "डोटी",
        29.055,
        81.038
    ],
    [
        "दिपायल सिलगढी नगरपालिका",
        "न",
        "डोटी",
        29.264,
        80.968
    ],
    [
        "जोरायल गाउँपालिका",
        "गा",
        "डोटी",
        29.108,
        80.699
    ],
    [
        "के.आई.सिं. गाउँपालिका",
        "गा",
        "डोटी",
        29.171,
        80.964
    ],
    [
        "पूर्वीचौकी गाउँपालिका",
        "गा",
        "डोटी",
        29.275,
        81.064
    ],
    [
        "सायल गाउँपालिका",
        "गा",
        "डोटी",
        29.374,
        80.973
    ],
    [
        "शिखर नगरपालिका",
        "न",
        "डोटी",
        29.235,
        80.819
    ],
    [
        "आरूघाट गाउँपालिका",
        "गा",
        "गोरखा",
        28.121,
        84.85
    ],
    [
        "अजिरकोट गाउँपालिका",
        "गा",
        "गोरखा",
        28.237,
        84.682
    ],
    [
        "भिमसेनथापा गाउँपालिका",
        "गा",
        "गोरखा",
        28.012,
        84.74
    ],
    [
        "चुमनुव्री गाउँपालिका",
        "गा",
        "गोरखा",
        28.534,
        84.831
    ],
    [
        "धार्चे गाउँपालिका",
        "गा",
        "गोरखा",
        28.305,
        84.925
    ],
    [
        "गण्डकी गाउँपालिका",
        "गा",
        "गोरखा",
        27.859,
        84.708
    ],
    [
        "गोरखा नगरपालिका",
        "न",
        "गोरखा",
        27.983,
        84.599
    ],
    [
        "पालुङटार नगरपालिका",
        "न",
        "गोरखा",
        28.01,
        84.506
    ],
    [
        "शहिद लखन गाउँपालिका",
        "गा",
        "गोरखा",
        27.926,
        84.633
    ],
    [
        "सिरानचोक गाउँपालिका",
        "गा",
        "गोरखा",
        28.091,
        84.601
    ],
    [
        "बारपाक सुलिकोट गाउँपालिका",
        "गा",
        "गोरखा",
        28.163,
        84.734
    ],
    [
        "चन्द्रकोट गाउँपालिका",
        "गा",
        "गुल्मी",
        28.108,
        83.406
    ],
    [
        "छत्रकोट गाउँपालिका",
        "गा",
        "गुल्मी",
        27.984,
        83.347
    ],
    [
        "धुर्कोट गाउँपालिका",
        "गा",
        "गुल्मी",
        28.112,
        83.143
    ],
    [
        "गुल्मी दरबार गाउँपालिका",
        "गा",
        "गुल्मी",
        28.035,
        83.309
    ],
    [
        "ईस्मा गाउँपालिका",
        "गा",
        "गुल्मी",
        28.157,
        83.212
    ],
    [
        "कालीगण्डकी गाउँपालिका",
        "गा",
        "गुल्मी",
        28.051,
        83.542
    ],
    [
        "मदाने गाउँपालिका",
        "गा",
        "गुल्मी",
        28.176,
        83.073
    ],
    [
        "मालिका गाउँपालिका",
        "गा",
        "गुल्मी",
        28.216,
        83.147
    ],
    [
        "मुसिकोट नगरपालिका",
        "न",
        "गुल्मी",
        28.167,
        83.292
    ],
    [
        "रेसुङ्गा नगरपालिका",
        "न",
        "गुल्मी",
        28.068,
        83.258
    ],
    [
        "रुरुक्षेत्र गाउँपालिका",
        "गा",
        "गुल्मी",
        27.981,
        83.422
    ],
    [
        "सत्यवती गाउँपालिका",
        "गा",
        "गुल्मी",
        28.031,
        83.468
    ],
    [
        "अदानचुली गाउँपालिका",
        "गा",
        "हुम्ला",
        29.705,
        81.846
    ],
    [
        "चंखेली गाउँपालिका",
        "गा",
        "हुम्ला",
        29.848,
        82.251
    ],
    [
        "खार्पुनाथ गाउँपालिका",
        "गा",
        "हुम्ला",
        30.023,
        82.042
    ],
    [
        "नाम्खा गाउँपालिका",
        "गा",
        "हुम्ला",
        30.177,
        81.61
    ],
    [
        "सर्केगाड गाउँपालिका",
        "गा",
        "हुम्ला",
        29.792,
        81.931
    ],
    [
        "सिमकोट गाउँपालिका",
        "गा",
        "हुम्ला",
        30.13,
        81.922
    ],
    [
        "ताँजाकोट गाउँपालिका",
        "गा",
        "हुम्ला",
        29.685,
        81.758
    ],
    [
        "चुलाचुली गाउँपालिका",
        "गा",
        "इलाम",
        26.748,
        87.723
    ],
    [
        "देउमाई नगरपालिका",
        "न",
        "इलाम",
        26.921,
        87.83
    ],
    [
        "फाकफोकथुम गाउँपालिका",
        "गा",
        "इलाम",
        26.966,
        87.749
    ],
    [
        "ईलाम नगरपालिका",
        "न",
        "इलाम",
        26.931,
        87.909
    ],
    [
        "माई नगरपालिका",
        "न",
        "इलाम",
        26.767,
        87.868
    ],
    [
        "माईजोगमाई गाउँपालिका",
        "गा",
        "इलाम",
        26.962,
        88.013
    ],
    [
        "माङसेबुङ गाउँपालिका",
        "गा",
        "इलाम",
        26.832,
        87.728
    ],
    [
        "रोङ गाउँपालिका",
        "गा",
        "इलाम",
        26.803,
        88.071
    ],
    [
        "सन्दकपुर गाउँपालिका",
        "गा",
        "इलाम",
        27.051,
        87.955
    ],
    [
        "सूर्योदय नगरपालिका",
        "न",
        "इलाम",
        26.891,
        88.069
    ],
    [
        "बारेकोट गाउँपालिका",
        "गा",
        "जाजरकोट",
        28.995,
        82.285
    ],
    [
        "भेरी नगरपालिका",
        "न",
        "जाजरकोट",
        28.697,
        82.163
    ],
    [
        "छेडागाड नगरपालिका",
        "न",
        "जाजरकोट",
        28.748,
        82.027
    ],
    [
        "जुनीचाँदे गाउँपालिका",
        "गा",
        "जाजरकोट",
        28.896,
        81.979
    ],
    [
        "कुसे गाउँपालिका",
        "गा",
        "जाजरकोट",
        28.878,
        82.137
    ],
    [
        "शिवालय गाउँपालिका",
        "गा",
        "जाजरकोट",
        28.685,
        81.925
    ],
    [
        "नलगाड नगरपालिका",
        "न",
        "जाजरकोट",
        28.879,
        82.374
    ],
    [
        "अर्जुनधारा नगरपालिका",
        "न",
        "झापा",
        26.705,
        87.984
    ],
    [
        "बाह्रदशी गाउँपालिका",
        "गा",
        "झापा",
        26.535,
        87.929
    ],
    [
        "भद्रपुर नगरपालिका",
        "न",
        "झापा",
        26.524,
        88.074
    ],
    [
        "विर्तामोड नगरपालिका",
        "न",
        "झापा",
        26.609,
        87.994
    ],
    [
        "बुद्धशान्ति गाउँपालिका",
        "गा",
        "झापा",
        26.733,
        88.066
    ],
    [
        "दमक नगरपालिका",
        "न",
        "झापा",
        26.673,
        87.677
    ],
    [
        "गौरादह नगरपालिका",
        "न",
        "झापा",
        26.533,
        87.705
    ],
    [
        "गौरीगंज गाउँपालिका",
        "गा",
        "झापा",
        26.465,
        87.748
    ],
    [
        "हल्दिवारी गाउँपालिका",
        "गा",
        "झापा",
        26.516,
        88.002
    ],
    [
        "झापा गाउँपालिका",
        "गा",
        "झापा",
        26.511,
        87.865
    ],
    [
        "कचनकवल गाउँपालिका",
        "गा",
        "झापा",
        26.424,
        88
    ],
    [
        "कमल गाउँपालिका",
        "गा",
        "झापा",
        26.615,
        87.735
    ],
    [
        "कन्काई नगरपालिका",
        "न",
        "झापा",
        26.641,
        87.906
    ],
    [
        "मेचीनगर नगरपालिका",
        "न",
        "झापा",
        26.675,
        88.116
    ],
    [
        "शिवशताक्षी नगरपालिका",
        "न",
        "झापा",
        26.612,
        87.821
    ],
    [
        "चन्दननाथ नगरपालिका",
        "न",
        "जुम्ला",
        29.295,
        82.152
    ],
    [
        "गुठिचौर गाउँपालिका",
        "गा",
        "जुम्ला",
        29.197,
        82.367
    ],
    [
        "हिमा गाउँपालिका",
        "गा",
        "जुम्ला",
        29.274,
        81.933
    ],
    [
        "कनकासुन्दरी गाउँपालिका",
        "गा",
        "जुम्ला",
        29.418,
        82.059
    ],
    [
        "पातारासी गाउँपालिका",
        "गा",
        "जुम्ला",
        29.359,
        82.385
    ],
    [
        "सिंजा गाउँपालिका",
        "गा",
        "जुम्ला",
        29.343,
        82.028
    ],
    [
        "तातोपानी गाउँपालिका",
        "गा",
        "जुम्ला",
        29.136,
        82.12
    ],
    [
        "तिला गाउँपालिका",
        "गा",
        "जुम्ला",
        29.187,
        81.985
    ],
    [
        "बनेपा नगरपालिका",
        "न",
        "काभ्रेपलाञ्चोक",
        27.648,
        85.514
    ],
    [
        "बेथानचोक गाउँपालिका",
        "गा",
        "काभ्रेपलाञ्चोक",
        27.507,
        85.496
    ],
    [
        "भुम्लु गाउँपालिका",
        "गा",
        "काभ्रेपलाञ्चोक",
        27.636,
        85.746
    ],
    [
        "चौंरीदेउराली गाउँपालिका",
        "गा",
        "काभ्रेपलाञ्चोक",
        27.581,
        85.805
    ],
    [
        "धुलिखेल नगरपालिका",
        "न",
        "काभ्रेपलाञ्चोक",
        27.618,
        85.572
    ],
    [
        "खानीखोला गाउँपालिका",
        "गा",
        "काभ्रेपलाञ्चोक",
        27.429,
        85.497
    ],
    [
        "महाभारत गाउँपालिका",
        "गा",
        "काभ्रेपलाञ्चोक",
        27.392,
        85.622
    ],
    [
        "मण्डनदेउपुर नगरपालिका",
        "न",
        "काभ्रेपलाञ्चोक",
        27.71,
        85.599
    ],
    [
        "नमोबुद्ध नगरपालिका",
        "न",
        "काभ्रेपलाञ्चोक",
        27.553,
        85.64
    ],
    [
        "पनौती नगरपालिका",
        "न",
        "काभ्रेपलाञ्चोक",
        27.577,
        85.478
    ],
    [
        "पाँचखाल नगरपालिका",
        "न",
        "काभ्रेपलाञ्चोक",
        27.637,
        85.639
    ],
    [
        "रोशी गाउँपालिका",
        "गा",
        "काभ्रेपलाञ्चोक",
        27.47,
        85.671
    ],
    [
        "तेमाल गाउँपालिका",
        "गा",
        "काभ्रेपलाञ्चोक",
        27.51,
        85.757
    ],
    [
        "बर्दगोरिया गाउँपालिका",
        "गा",
        "कैलाली",
        28.68,
        81.041
    ],
    [
        "भजनी नगरपालिका",
        "न",
        "कैलाली",
        28.517,
        80.964
    ],
    [
        "चुरे गाउँपालिका",
        "गा",
        "कैलाली",
        28.932,
        80.702
    ],
    [
        "धनगढी उपमहानगरपालिका",
        "उ",
        "कैलाली",
        28.693,
        80.655
    ],
    [
        "गौरीगंगा नगरपालिका",
        "न",
        "कैलाली",
        28.753,
        80.781
    ],
    [
        "घोडाघोडी नगरपालिका",
        "न",
        "कैलाली",
        28.706,
        80.94
    ],
    [
        "गोदावरी नगरपालिका",
        "न",
        "कैलाली",
        28.87,
        80.576
    ],
    [
        "जानकी गाउँपालिका",
        "गा",
        "कैलाली",
        28.57,
        81.142
    ],
    [
        "जोशीपुर गाउँपालिका",
        "गा",
        "कैलाली",
        28.575,
        81.025
    ],
    [
        "कैलारी गाउँपालिका",
        "गा",
        "कैलाली",
        28.596,
        80.81
    ],
    [
        "लम्कीचुहा नगरपालिका",
        "न",
        "कैलाली",
        28.651,
        81.154
    ],
    [
        "मोहन्याल गाउँपालिका",
        "गा",
        "कैलाली",
        28.817,
        81.049
    ],
    [
        "टिकापुर नगरपालिका",
        "न",
        "कैलाली",
        28.485,
        81.087
    ],
    [
        "शुभ कालीका गाउँपालिका",
        "गा",
        "कालिकोट",
        29.08,
        81.628
    ],
    [
        "खाँडाचक्र नगरपालिका",
        "न",
        "कालिकोट",
        29.15,
        81.674
    ],
    [
        "महावै गाउँपालिका",
        "गा",
        "कालिकोट",
        29.045,
        81.854
    ],
    [
        "नरहरिनाथ गाउँपालिका",
        "गा",
        "कालिकोट",
        29.215,
        81.532
    ],
    [
        "पचालझरना गाउँपालिका",
        "गा",
        "कालिकोट",
        29.25,
        81.72
    ],
    [
        "पलाता गाउँपालिका",
        "गा",
        "कालिकोट",
        29.35,
        81.84
    ],
    [
        "रास्कोट नगरपालिका",
        "न",
        "कालिकोट",
        29.273,
        81.644
    ],
    [
        "सान्नी त्रिवेणी गाउँपालिका",
        "गा",
        "कालिकोट",
        29.284,
        81.59
    ],
    [
        "तिलागुफा नगरपालिका",
        "न",
        "कालिकोट",
        29.146,
        81.856
    ],
    [
        "वेदकोट नगरपालिका",
        "न",
        "कञ्चनपुर",
        28.994,
        80.271
    ],
    [
        "बेलौरी नगरपालिका",
        "न",
        "कञ्चनपुर",
        28.7,
        80.353
    ],
    [
        "बेलडाडी गाउँपालिका",
        "गा",
        "कञ्चनपुर",
        28.774,
        80.263
    ],
    [
        "भीमदत्त नगरपालिका",
        "न",
        "कञ्चनपुर",
        29.007,
        80.168
    ],
    [
        "कृष्णपुर नगरपालिका",
        "न",
        "कञ्चनपुर",
        28.861,
        80.469
    ],
    [
        "लालझाडी गाउँपालिका",
        "गा",
        "कञ्चनपुर",
        28.762,
        80.428
    ],
    [
        "दोधारा चादँनी नगरपालिका",
        "न",
        "कञ्चनपुर",
        28.896,
        80.085
    ],
    [
        "पुर्नवास नगरपालिका",
        "न",
        "कञ्चनपुर",
        28.648,
        80.477
    ],
    [
        "शुक्लाफाँटा नगरपालिका",
        "न",
        "कञ्चनपुर",
        28.929,
        80.378
    ],
    [
        "बाणगंगा नगरपालिका",
        "न",
        "कपिलवस्तु",
        27.685,
        83.158
    ],
    [
        "विजयनगर गाउँपालिका",
        "गा",
        "कपिलवस्तु",
        27.656,
        82.765
    ],
    [
        "बुद्धभूमी नगरपालिका",
        "न",
        "कपिलवस्तु",
        27.686,
        82.998
    ],
    [
        "कपिलवस्तु नगरपालिका",
        "न",
        "कपिलवस्तु",
        27.564,
        83.072
    ],
    [
        "कृष्णनगर नगरपालिका",
        "न",
        "कपिलवस्तु",
        27.53,
        82.816
    ],
    [
        "महाराजगंज नगरपालिका",
        "न",
        "कपिलवस्तु",
        27.544,
        82.936
    ],
    [
        "मायादेवी गाउँपालिका",
        "गा",
        "कपिलवस्तु",
        27.509,
        83.131
    ],
    [
        "शिवराज नगरपालिका",
        "न",
        "कपिलवस्तु",
        27.694,
        82.853
    ],
    [
        "सुद्धोधन गाउँपालिका",
        "गा",
        "कपिलवस्तु",
        27.515,
        83.193
    ],
    [
        "यसोधरा गाउँपालिका",
        "गा",
        "कपिलवस्तु",
        27.483,
        83.026
    ],
    [
        "अन्नपूर्ण गाउँपालिका",
        "गा",
        "कास्की",
        28.442,
        83.825
    ],
    [
        "माछापुच्छ्रे गाउँपालिका",
        "गा",
        "कास्की",
        28.436,
        83.961
    ],
    [
        "मादी नगरपालिका",
        "न",
        "कास्की",
        28.366,
        84.137
    ],
    [
        "पोखरा महानगरपालिका",
        "म",
        "कास्की",
        28.211,
        83.989
    ],
    [
        "रूपा गाउँपालिका",
        "गा",
        "कास्की",
        28.142,
        84.173
    ],
    [
        "बुढानिलकण्ठ नगरपालिका",
        "न",
        "काठमाडौं",
        27.772,
        85.362
    ],
    [
        "चन्द्रागिरी नगरपालिका",
        "न",
        "काठमाडौं",
        27.687,
        85.23
    ],
    [
        "दक्षिणकाली नगरपालिका",
        "न",
        "काठमाडौं",
        27.616,
        85.261
    ],
    [
        "गोकर्णेश्वर नगरपालिका",
        "न",
        "काठमाडौं",
        27.774,
        85.414
    ],
    [
        "कागेश्वरी मनोहरा नगरपालिका",
        "न",
        "काठमाडौं",
        27.735,
        85.419
    ],
    [
        "काठमाण्डौं महानगरपालिका",
        "म",
        "काठमाडौं",
        27.709,
        85.327
    ],
    [
        "कीर्तिपुर नगरपालिका",
        "न",
        "काठमाडौं",
        27.667,
        85.275
    ],
    [
        "नागार्जुन नगरपालिका",
        "न",
        "काठमाडौं",
        27.727,
        85.261
    ],
    [
        "शङ्खरापुर नगरपालिका",
        "न",
        "काठमाडौं",
        27.754,
        85.499
    ],
    [
        "तारकेश्वर नगरपालिका",
        "न",
        "काठमाडौं",
        27.778,
        85.297
    ],
    [
        "टोखा नगरपालिका",
        "न",
        "काठमाडौं",
        27.775,
        85.33
    ],
    [
        "ऐसेलुखर्क गाउँपालिका",
        "गा",
        "खोटाङ",
        27.372,
        86.761
    ],
    [
        "वराहपोखरी गाउँपालिका",
        "गा",
        "खोटाङ",
        26.935,
        86.823
    ],
    [
        "दिप्रुङ चुइचुम्मा गाउँपालिका",
        "गा",
        "खोटाङ",
        27.104,
        86.789
    ],
    [
        "हलेसी तुवाचुङ नगरपालिका",
        "न",
        "खोटाङ",
        27.167,
        86.604
    ],
    [
        "जन्तेढुंगा गाउँपालिका",
        "गा",
        "खोटाङ",
        26.973,
        86.914
    ],
    [
        "केपिलासगढी गाउँपालिका",
        "गा",
        "खोटाङ",
        27.345,
        86.884
    ],
    [
        "खोटेहाङ गाउँपालिका",
        "गा",
        "खोटाङ",
        27.048,
        86.851
    ],
    [
        "रावा बेसी गाउँपालिका",
        "गा",
        "खोटाङ",
        27.279,
        86.71
    ],
    [
        "दिक्तेल रुपाकोट मझुवागढी नगरपालिका",
        "न",
        "खोटाङ",
        27.233,
        86.803
    ],
    [
        "साकेला गाउँपालिका",
        "गा",
        "खोटाङ",
        27.172,
        86.881
    ],
    [
        "बागमती नगरपालिका",
        "न",
        "ललितपुर",
        27.484,
        85.304
    ],
    [
        "गोदावरी नगरपालिका",
        "न",
        "ललितपुर",
        27.585,
        85.336
    ],
    [
        "कोन्ज्योसोम गाउँपालिका",
        "गा",
        "ललितपुर",
        27.53,
        85.35
    ],
    [
        "ललितपुर महानगरपालिका",
        "म",
        "ललितपुर",
        27.651,
        85.316
    ],
    [
        "महालक्ष्मी नगरपालिका",
        "न",
        "ललितपुर",
        27.635,
        85.38
    ],
    [
        "महाङ्काल गाउँपालिका",
        "गा",
        "ललितपुर",
        27.488,
        85.399
    ],
    [
        "बेसीशहर नगरपालिका",
        "न",
        "लमजुङ",
        28.217,
        84.38
    ],
    [
        "दोर्दी गाउँपालिका",
        "गा",
        "लमजुङ",
        28.293,
        84.546
    ],
    [
        "दूधपोखरी गाउँपालिका",
        "गा",
        "लमजुङ",
        28.216,
        84.586
    ],
    [
        "क्व्होलासोथार गाउँपालिका",
        "गा",
        "लमजुङ",
        28.292,
        84.251
    ],
    [
        "मध्यनेपाल नगरपालिका",
        "न",
        "लमजुङ",
        28.15,
        84.262
    ],
    [
        "मर्स्याङदी गाउँपालिका",
        "गा",
        "लमजुङ",
        28.384,
        84.416
    ],
    [
        "रार्इनास नगरपालिका",
        "न",
        "लमजुङ",
        28.117,
        84.496
    ],
    [
        "सुन्दरबजार नगरपालिका",
        "न",
        "लमजुङ",
        28.153,
        84.369
    ],
    [
        "औरही गाउँपालिका",
        "न",
        "महोत्तरी",
        26.866,
        85.801
    ],
    [
        "बलवा नगरपालिका",
        "न",
        "महोत्तरी",
        26.769,
        85.819
    ],
    [
        "बर्दिबास नगरपालिका",
        "न",
        "महोत्तरी",
        27.036,
        85.855
    ],
    [
        "भँगाहा नगरपालिका",
        "न",
        "महोत्तरी",
        26.849,
        85.872
    ],
    [
        "एकडारा गाउँपालिका",
        "गा",
        "महोत्तरी",
        26.687,
        85.765
    ],
    [
        "गौशाला नगरपालिका",
        "न",
        "महोत्तरी",
        26.95,
        85.782
    ],
    [
        "जलेश्वर नगरपालिका",
        "न",
        "महोत्तरी",
        26.647,
        85.8
    ],
    [
        "लोहरपट्टी नगरपालिका",
        "न",
        "महोत्तरी",
        26.77,
        85.865
    ],
    [
        "महोत्तरी गाउँपालिका",
        "गा",
        "महोत्तरी",
        26.703,
        85.812
    ],
    [
        "मनरा शिसवा नगरपालिका",
        "न",
        "महोत्तरी",
        26.725,
        85.753
    ],
    [
        "मटिहानी नगरपालिका",
        "न",
        "महोत्तरी",
        26.643,
        85.86
    ],
    [
        "पिपरा गाउँपालिका",
        "गा",
        "महोत्तरी",
        26.694,
        85.868
    ],
    [
        "रामगोपालपुर नगरपालिका",
        "न",
        "महोत्तरी",
        26.81,
        85.784
    ],
    [
        "साम्सी गाउँपालिका",
        "गा",
        "महोत्तरी",
        26.806,
        85.748
    ],
    [
        "सोनमा गाउँपालिका",
        "गा",
        "महोत्तरी",
        26.867,
        85.723
    ],
    [
        "बागमती नगरपालिका",
        "न",
        "मकवानपुर",
        27.305,
        85.398
    ],
    [
        "बकैया गाउँपालिका",
        "गा",
        "मकवानपुर",
        27.332,
        85.253
    ],
    [
        "भिमफेदी गाउँपालिका",
        "गा",
        "मकवानपुर",
        27.528,
        85.104
    ],
    [
        "हेटौडा उपमहानगरपालिका",
        "उ",
        "मकवानपुर",
        27.416,
        85.027
    ],
    [
        "इन्द्रसरोबर गाउँपालिका",
        "गा",
        "मकवानपुर",
        27.594,
        85.196
    ],
    [
        "कैलाश गाउँपालिका",
        "गा",
        "मकवानपुर",
        27.61,
        84.949
    ],
    [
        "मकवानपुरगढी गाउँपालिका",
        "गा",
        "मकवानपुर",
        27.445,
        85.137
    ],
    [
        "मनहरी गाउँपालिका",
        "गा",
        "मकवानपुर",
        27.473,
        84.851
    ],
    [
        "राक्सिराङ्ग गाउँपालिका",
        "गा",
        "मकवानपुर",
        27.599,
        84.838
    ],
    [
        "थाहा नगरपालिका",
        "न",
        "मकवानपुर",
        27.652,
        85.086
    ],
    [
        "चामे गाउँपालिका",
        "गा",
        "मनाङ",
        28.518,
        84.253
    ],
    [
        "नार्पा भूमि गाउँपालिका",
        "गा",
        "मनाङ",
        28.769,
        84.231
    ],
    [
        "नासोँ गाउँपालिका",
        "गा",
        "मनाङ",
        28.589,
        84.412
    ],
    [
        "मनाङ ङिस्याङ गाउँपालिका",
        "गा",
        "मनाङ",
        28.66,
        84.022
    ],
    [
        "बेलवारी नगरपालिका",
        "न",
        "मोरङ",
        26.63,
        87.44
    ],
    [
        "विराटनगर महानगरपालिका",
        "म",
        "मोरङ",
        26.449,
        87.277
    ],
    [
        "बुढीगंगा गाउँपालिका",
        "गा",
        "मोरङ",
        26.561,
        87.298
    ],
    [
        "धनपालथान गाउँपालिका",
        "गा",
        "मोरङ",
        26.457,
        87.403
    ],
    [
        "ग्रामथान गाउँपालिका",
        "गा",
        "मोरङ",
        26.554,
        87.355
    ],
    [
        "जहदा गाउँपालिका",
        "गा",
        "मोरङ",
        26.406,
        87.333
    ],
    [
        "कानेपोखरी गाउँपालिका",
        "गा",
        "मोरङ",
        26.597,
        87.5
    ],
    [
        "कटहरी गाउँपालिका",
        "गा",
        "मोरङ",
        26.487,
        87.343
    ],
    [
        "केरावारी गाउँपालिका",
        "गा",
        "मोरङ",
        26.786,
        87.404
    ],
    [
        "लेटाङ नगरपालिका",
        "न",
        "मोरङ",
        26.755,
        87.517
    ],
    [
        "मिक्लाजुङ गाउँपालिका",
        "गा",
        "मोरङ",
        26.781,
        87.612
    ],
    [
        "पथरी शनिश्चरे नगरपालिका",
        "न",
        "मोरङ",
        26.612,
        87.565
    ],
    [
        "रंगेली नगरपालिका",
        "न",
        "मोरङ",
        26.495,
        87.47
    ],
    [
        "रतुवामाई नगरपालिका",
        "न",
        "मोरङ",
        26.479,
        87.62
    ],
    [
        "सुनवर्षि नगरपालिका",
        "न",
        "मोरङ",
        26.658,
        87.35
    ],
    [
        "सुन्दरहरैचा नगरपालिका",
        "न",
        "मोरङ",
        26.481,
        87.555
    ],
    [
        "उर्लावारी नगरपालिका",
        "न",
        "मोरङ",
        26.649,
        87.622
    ],
    [
        "छायाँनाथ रारा नगरपालिका",
        "न",
        "मुगु",
        29.533,
        82.168
    ],
    [
        "खत्याड गाउँपालिका",
        "गा",
        "मुगु",
        29.514,
        81.893
    ],
    [
        "मुगुम कार्मारोंग गाउँपालिका",
        "गा",
        "मुगु",
        29.65,
        82.547
    ],
    [
        "सोरु गाउँपालिका",
        "गा",
        "मुगु",
        29.628,
        81.984
    ],
    [
        "वारागुङ मुक्तिक्षेत्र गाउँपालिका",
        "गा",
        "मुस्ताङ",
        28.89,
        83.749
    ],
    [
        "लो-घेकर दामोदरकुण्ड गाउँपालिका",
        "गा",
        "मुस्ताङ",
        29.035,
        83.943
    ],
    [
        "घरपझोङ गाउँपालिका",
        "गा",
        "मुस्ताङ",
        28.762,
        83.726
    ],
    [
        "लोमन्थाङ गाउँपालिका",
        "गा",
        "मुस्ताङ",
        29.208,
        83.986
    ],
    [
        "थासाङ गाउँपालिका",
        "गा",
        "मुस्ताङ",
        28.681,
        83.615
    ],
    [
        "नारफू गाउँपालिका",
        "गा",
        "मनाङ",
        28.881,
        84.115
    ],
    [
        "अन्नपूर्ण गाउँपालिका",
        "गा",
        "म्याग्दी",
        28.53,
        83.709
    ],
    [
        "बेनी नगरपालिका",
        "न",
        "म्याग्दी",
        28.353,
        83.534
    ],
    [
        "धवलागिरी गाउँपालिका",
        "गा",
        "म्याग्दी",
        28.623,
        83.349
    ],
    [
        "मालिका गाउँपालिका",
        "गा",
        "म्याग्दी",
        28.419,
        83.353
    ],
    [
        "मंगला गाउँपालिका",
        "गा",
        "म्याग्दी",
        28.378,
        83.451
    ],
    [
        "रघुगंगा गाउँपालिका",
        "गा",
        "म्याग्दी",
        28.533,
        83.518
    ],
    [
        "विनयी त्रिवेणी गाउँपालिका",
        "गा",
        "नवलपुर",
        27.65,
        83.838
    ],
    [
        "बुलिङटार गाउँपालिका",
        "गा",
        "नवलपुर",
        27.809,
        84.195
    ],
    [
        "बौदीकाली गाउँपालिका",
        "गा",
        "नवलपुर",
        27.812,
        84.064
    ],
    [
        "देवचुली नगरपालिका",
        "न",
        "नवलपुर",
        27.716,
        84.206
    ],
    [
        "गैडाकोट नगरपालिका",
        "न",
        "नवलपुर",
        27.73,
        84.329
    ],
    [
        "हुप्सेकोट गाउँपालिका",
        "गा",
        "नवलपुर",
        27.717,
        84.054
    ],
    [
        "कावासोती नगरपालिका",
        "न",
        "नवलपुर",
        27.642,
        84.122
    ],
    [
        "मध्यविन्दु नगरपालिका",
        "न",
        "नवलपुर",
        27.628,
        83.98
    ],
    [
        "बर्दघाट नगरपालिका",
        "न",
        "परासी",
        27.556,
        83.796
    ],
    [
        "पाल्हीनन्दन गाउँपालिका",
        "गा",
        "परासी",
        27.465,
        83.671
    ],
    [
        "प्रतापपुर गाउँपालिका",
        "गा",
        "परासी",
        27.438,
        83.791
    ],
    [
        "रामग्राम नगरपालिका",
        "न",
        "परासी",
        27.527,
        83.649
    ],
    [
        "सरावल गाउँपालिका",
        "गा",
        "परासी",
        27.506,
        83.731
    ],
    [
        "सुनवल नगरपालिका",
        "न",
        "परासी",
        27.618,
        83.666
    ],
    [
        "सुस्ता गाउँपालिका",
        "गा",
        "परासी",
        27.423,
        83.857
    ],
    [
        "बेलकोटगढी नगरपालिका",
        "न",
        "नुवाकोट",
        27.825,
        85.123
    ],
    [
        "विदुर नगरपालिका",
        "न",
        "नुवाकोट",
        27.926,
        85.136
    ],
    [
        "दुप्चेश्वर गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.938,
        85.426
    ],
    [
        "ककनी गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.818,
        85.231
    ],
    [
        "किस्पाङ गाउँपालिका",
        "गा",
        "नुवाकोट",
        28.032,
        85.125
    ],
    [
        "लिखु गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.893,
        85.224
    ],
    [
        "म्यगङ गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.989,
        85.056
    ],
    [
        "पञ्चकन्या गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.894,
        85.315
    ],
    [
        "शिवपुरी गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.853,
        85.375
    ],
    [
        "सुर्यगढी गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.945,
        85.253
    ],
    [
        "तादी गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.956,
        85.33
    ],
    [
        "तारकेश्वर गाउँपालिका",
        "गा",
        "नुवाकोट",
        27.89,
        85.039
    ],
    [
        "चम्पादेवी गाउँपालिका",
        "गा",
        "ओखलढुङ्गा",
        27.31,
        86.291
    ],
    [
        "चिशंखुगढी गाउँपालिका",
        "गा",
        "ओखलढुङ्गा",
        27.307,
        86.615
    ],
    [
        "खिजिदेम्बा गाउँपालिका",
        "गा",
        "ओखलढुङ्गा",
        27.454,
        86.362
    ],
    [
        "लिखु गाउँपालिका",
        "गा",
        "ओखलढुङ्गा",
        27.381,
        86.267
    ],
    [
        "मानेभञ्याङ गाउँपालिका",
        "गा",
        "ओखलढुङ्गा",
        27.217,
        86.469
    ],
    [
        "मोलुङ गाउँपालिका",
        "गा",
        "ओखलढुङ्गा",
        27.365,
        86.428
    ],
    [
        "सिद्दिचरण नगरपालिका",
        "न",
        "ओखलढुङ्गा",
        27.324,
        86.514
    ],
    [
        "सुनकोशी गाउँपालिका",
        "गा",
        "ओखलढुङ्गा",
        27.27,
        86.372
    ],
    [
        "बगनासकाली गाउँपालिका",
        "गा",
        "पाल्पा",
        27.886,
        83.591
    ],
    [
        "माथागढी गाउँपालिका",
        "गा",
        "पाल्पा",
        27.757,
        83.656
    ],
    [
        "निस्दी गाउँपालिका",
        "गा",
        "पाल्पा",
        27.775,
        83.899
    ],
    [
        "पूर्वखोला गाउँपालिका",
        "गा",
        "पाल्पा",
        27.814,
        83.774
    ],
    [
        "रैनादेवी छहरा गाउँपालिका",
        "गा",
        "पाल्पा",
        27.852,
        83.332
    ],
    [
        "रम्भा गाउँपालिका",
        "गा",
        "पाल्पा",
        27.869,
        83.693
    ],
    [
        "रामपुर नगरपालिका",
        "न",
        "पाल्पा",
        27.854,
        83.884
    ],
    [
        "रिब्दिकोट गाउँपालिका",
        "गा",
        "पाल्पा",
        27.858,
        83.43
    ],
    [
        "तानसेन नगरपालिका",
        "न",
        "पाल्पा",
        27.867,
        83.52
    ],
    [
        "तिनाउ गाउँपालिका",
        "गा",
        "पाल्पा",
        27.769,
        83.473
    ],
    [
        "फालेलुंग गाउँपालिका",
        "गा",
        "पाँचथर",
        27.173,
        87.927
    ],
    [
        "फाल्गुनन्द गाउँपालिका",
        "गा",
        "पाँचथर",
        27.05,
        87.739
    ],
    [
        "हिलिहाङ गाउँपालिका",
        "गा",
        "पाँचथर",
        27.221,
        87.763
    ],
    [
        "कुम्मायक गाउँपालिका",
        "गा",
        "पाँचथर",
        27.068,
        87.63
    ],
    [
        "मिक्लाजुङ गाउँपालिका",
        "गा",
        "पाँचथर",
        26.924,
        87.626
    ],
    [
        "फिदिम नगरपालिका",
        "न",
        "पाँचथर",
        27.117,
        87.799
    ],
    [
        "तुम्बेवा गाउँपालिका",
        "गा",
        "पाँचथर",
        26.982,
        87.579
    ],
    [
        "याङवरक गाउँपालिका",
        "गा",
        "पाँचथर",
        27.282,
        87.951
    ],
    [
        "विहादी गाउँपालिका",
        "गा",
        "पर्वत",
        28.057,
        83.599
    ],
    [
        "जलजला गाउँपालिका",
        "गा",
        "पर्वत",
        28.331,
        83.618
    ],
    [
        "कुश्मा नगरपालिका",
        "न",
        "पर्वत",
        28.232,
        83.704
    ],
    [
        "महाशिला गाउँपालिका",
        "गा",
        "पर्वत",
        28.094,
        83.669
    ],
    [
        "मोदी गाउँपालिका",
        "गा",
        "पर्वत",
        28.3,
        83.725
    ],
    [
        "पैयूं गाउँपालिका",
        "गा",
        "पर्वत",
        28.045,
        83.666
    ],
    [
        "फलेवास नगरपालिका",
        "न",
        "पर्वत",
        28.156,
        83.686
    ],
    [
        "बहुदरमाई नगरपालिका",
        "न",
        "पर्सा",
        27.083,
        84.827
    ],
    [
        "बिन्दबासिनी गाउँपालिका",
        "गा",
        "पर्सा",
        27.036,
        84.794
    ],
    [
        "बिरगंज महानगरपालिका",
        "म",
        "पर्सा",
        27.083,
        84.894
    ],
    [
        "छिपहरमाई गाउँपालिका",
        "गा",
        "पर्सा",
        27.059,
        84.671
    ],
    [
        "धोबीनी गाउँपालिका",
        "गा",
        "पर्सा",
        27.097,
        84.694
    ],
    [
        "जगरनाथपुर गाउँपालिका",
        "गा",
        "पर्सा",
        27.139,
        84.723
    ],
    [
        "जिरा भवानी गाउँपालिका",
        "गा",
        "पर्सा",
        27.2,
        84.732
    ],
    [
        "कालिकामाई गाउँपालिका",
        "गा",
        "पर्सा",
        27.066,
        84.726
    ],
    [
        "पकाहा मैनपुर गाउँपालिका",
        "गा",
        "पर्सा",
        27.028,
        84.736
    ],
    [
        "पर्सागढी नगरपालिका",
        "न",
        "पर्सा",
        27.171,
        84.89
    ],
    [
        "पटेर्वा सुगौली गाउँपालिका",
        "गा",
        "पर्सा",
        27.193,
        84.79
    ],
    [
        "पोखरिया नगरपालिका",
        "न",
        "पर्सा",
        27.077,
        84.764
    ],
    [
        "सखुवा प्रसौनी गाउँपालिका",
        "गा",
        "पर्सा",
        27.167,
        84.826
    ],
    [
        "ठोरी गाउँपालिका",
        "गा",
        "पर्सा",
        27.321,
        84.635
    ],
    [
        "ऐरावती गाउँपालिका",
        "गा",
        "प्युठान",
        27.992,
        82.922
    ],
    [
        "गौमुखी गाउँपालिका",
        "गा",
        "प्युठान",
        28.254,
        83.02
    ],
    [
        "झिमरुक गाउँपालिका",
        "गा",
        "प्युठान",
        28.144,
        82.982
    ],
    [
        "मल्लरानी गाउँपालिका",
        "गा",
        "प्युठान",
        28.072,
        82.912
    ],
    [
        "माण्डवी गाउँपालिका",
        "गा",
        "प्युठान",
        28.045,
        82.759
    ],
    [
        "नौवहिनी गाउँपालिका",
        "गा",
        "प्युठान",
        28.253,
        82.916
    ],
    [
        "प्यूठान नगरपालिका",
        "न",
        "प्युठान",
        28.126,
        82.851
    ],
    [
        "सरुमारानी गाउँपालिका",
        "गा",
        "प्युठान",
        27.948,
        82.829
    ],
    [
        "स्वर्गद्वारी नगरपालिका",
        "न",
        "प्युठान",
        28.134,
        82.694
    ],
    [
        "दोरम्बा शैंलुङ गाउँपालिका",
        "गा",
        "रामेछाप",
        27.549,
        85.921
    ],
    [
        "गोकुलगङ्गा गाउँपालिका",
        "गा",
        "रामेछाप",
        27.576,
        86.264
    ],
    [
        "खाँडादेवी गाउँपालिका",
        "गा",
        "रामेछाप",
        27.438,
        85.943
    ],
    [
        "लिखु तामाकोशी गाउँपालिका",
        "गा",
        "रामेछाप",
        27.439,
        86.183
    ],
    [
        "मन्थली नगरपालिका",
        "न",
        "रामेछाप",
        27.409,
        86.064
    ],
    [
        "रामेछाप नगरपालिका",
        "न",
        "रामेछाप",
        27.316,
        86.146
    ],
    [
        "सुनापती गाउँपालिका",
        "गा",
        "रामेछाप",
        27.496,
        85.856
    ],
    [
        "उमाकुण्ड गाउँपालिका",
        "गा",
        "रामेछाप",
        27.661,
        86.422
    ],
    [
        "गोसाईकुण्ड गाउँपालिका",
        "गा",
        "रसुवा",
        28.212,
        85.507
    ],
    [
        "कालिका गाउँपालिका",
        "गा",
        "रसुवा",
        28.027,
        85.222
    ],
    [
        "नौकुण्ड गाउँपालिका",
        "गा",
        "रसुवा",
        28.025,
        85.305
    ],
    [
        "आमाछोदिङमो गाउँपालिका",
        "गा",
        "रसुवा",
        28.216,
        85.251
    ],
    [
        "उत्तरगया गाउँपालिका",
        "गा",
        "रसुवा",
        28.087,
        85.184
    ],
    [
        "बौधीमाई नगरपालिका",
        "न",
        "रौतहट",
        26.891,
        85.219
    ],
    [
        "बृन्दावन नगरपालिका",
        "न",
        "रौतहट",
        27.041,
        85.374
    ],
    [
        "चन्द्रपुर नगरपालिका",
        "न",
        "रौतहट",
        27.139,
        85.368
    ],
    [
        "देवाही गोनाही नगरपालिका",
        "न",
        "रौतहट",
        26.932,
        85.259
    ],
    [
        "दुर्गा भगवती गाउँपालिका",
        "गा",
        "रौतहट",
        26.838,
        85.323
    ],
    [
        "गढीमाई नगरपालिका",
        "न",
        "रौतहट",
        26.942,
        85.368
    ],
    [
        "गरुडा नगरपालिका",
        "न",
        "रौतहट",
        26.954,
        85.317
    ],
    [
        "गौर नगरपालिका",
        "न",
        "रौतहट",
        26.778,
        85.275
    ],
    [
        "गुजरा नगरपालिका",
        "न",
        "रौतहट",
        27.105,
        85.27
    ],
    [
        "ईशनाथ नगरपालिका",
        "न",
        "रौतहट",
        26.793,
        85.213
    ],
    [
        "कटहरिया नगरपालिका",
        "न",
        "रौतहट",
        26.996,
        85.25
    ],
    [
        "माधव नारायण नगरपालिका",
        "न",
        "रौतहट",
        26.891,
        85.329
    ],
    [
        "मौलापुर नगरपालिका",
        "न",
        "रौतहट",
        26.93,
        85.201
    ],
    [
        "परोहा नगरपालिका",
        "न",
        "रौतहट",
        26.855,
        85.235
    ],
    [
        "फतुवाबिजयपुर नगरपालिका",
        "न",
        "रौतहट",
        27.02,
        85.203
    ],
    [
        "राजदेवी नगरपालिका",
        "न",
        "रौतहट",
        26.778,
        85.315
    ],
    [
        "राजपुर नगरपालिका",
        "न",
        "रौतहट",
        26.817,
        85.256
    ],
    [
        "यमुनामाई गाउँपालिका",
        "गा",
        "रौतहट",
        26.846,
        85.297
    ],
    [
        "परिवर्तन गाउँपालिका",
        "गा",
        "रोल्पा",
        28.481,
        82.55
    ],
    [
        "लुङग्री गाउँपालिका",
        "गा",
        "रोल्पा",
        28.273,
        82.817
    ],
    [
        "मादी नगरपालिका",
        "न",
        "रोल्पा",
        28.393,
        82.498
    ],
    [
        "रोल्पा नगरपालिका",
        "न",
        "रोल्पा",
        28.37,
        82.626
    ],
    [
        "रुन्टीगढी गाउँपालिका",
        "गा",
        "रोल्पा",
        28.187,
        82.52
    ],
    [
        "गंगादेव गाउँपालिका",
        "गा",
        "रोल्पा",
        28.445,
        82.421
    ],
    [
        "सुनछहरी गाउँपालिका",
        "गा",
        "रोल्पा",
        28.376,
        82.824
    ],
    [
        "सुनिल स्मृति गाउँपालिका",
        "गा",
        "रोल्पा",
        28.247,
        82.707
    ],
    [
        "थवाङ गाउँपालिका",
        "गा",
        "रोल्पा",
        28.464,
        82.742
    ],
    [
        "त्रिवेणी गाउँपालिका",
        "गा",
        "रोल्पा",
        28.297,
        82.467
    ],
    [
        "बुटवल उपमहानगरपालिका",
        "उ",
        "रुपन्देही",
        27.689,
        83.433
    ],
    [
        "देवदह नगरपालिका",
        "न",
        "रुपन्देही",
        27.651,
        83.56
    ],
    [
        "गैडहवा गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.58,
        83.276
    ],
    [
        "कन्चन गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.643,
        83.261
    ],
    [
        "कोटहीमाई गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.447,
        83.35
    ],
    [
        "लुम्बिनी सांस्कृतिक नगरपालिका",
        "न",
        "रुपन्देही",
        27.474,
        83.267
    ],
    [
        "मर्चवारी गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.373,
        83.351
    ],
    [
        "मायादेवी गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.515,
        83.362
    ],
    [
        "ओमसतिया गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.535,
        83.51
    ],
    [
        "रोहिणी गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.496,
        83.548
    ],
    [
        "सैनामैना नगरपालिका",
        "न",
        "रुपन्देही",
        27.712,
        83.306
    ],
    [
        "सम्मरीमाई गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.39,
        83.304
    ],
    [
        "सिद्धार्थनगर नगरपालिका",
        "न",
        "रुपन्देही",
        27.501,
        83.442
    ],
    [
        "सियारी गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.567,
        83.396
    ],
    [
        "शुद्धोधन गाउँपालिका",
        "गा",
        "रुपन्देही",
        27.622,
        83.369
    ],
    [
        "तिलोत्तमा नगरपालिका",
        "न",
        "रुपन्देही",
        27.608,
        83.486
    ],
    [
        "बागचौर नगरपालिका",
        "न",
        "सल्यान",
        28.476,
        82.327
    ],
    [
        "बनगाड कुपिण्डे नगरपालिका",
        "न",
        "सल्यान",
        28.489,
        82.054
    ],
    [
        "छत्रेश्वरी गाउँपालिका",
        "गा",
        "सल्यान",
        28.356,
        82.291
    ],
    [
        "दार्मा गाउँपालिका",
        "गा",
        "सल्यान",
        28.553,
        82.312
    ],
    [
        "सिद्ध कुमाख गाउँपालिका",
        "गा",
        "सल्यान",
        28.467,
        82.179
    ],
    [
        "कालिमाटी गाउँपालिका",
        "गा",
        "सल्यान",
        28.291,
        81.951
    ],
    [
        "कपुरकोट गाउँपालिका",
        "गा",
        "सल्यान",
        28.254,
        82.36
    ],
    [
        "कुमाख गाउँपालिका",
        "गा",
        "सल्यान",
        28.559,
        82.195
    ],
    [
        "शारदा नगरपालिका",
        "न",
        "सल्यान",
        28.382,
        82.162
    ],
    [
        "त्रिवेणी गाउँपालिका",
        "गा",
        "सल्यान",
        28.282,
        82.231
    ],
    [
        "भोटखोला गाउँपालिका",
        "गा",
        "सङ्खुवासभा",
        27.759,
        87.449
    ],
    [
        "चैनपुर नगरपालिका",
        "न",
        "सङ्खुवासभा",
        27.305,
        87.361
    ],
    [
        "चिचिला गाउँपालिका",
        "गा",
        "सङ्खुवासभा",
        27.48,
        87.232
    ],
    [
        "धर्मदेवी नगरपालिका",
        "न",
        "सङ्खुवासभा",
        27.208,
        87.346
    ],
    [
        "खाँदवारी नगरपालिका",
        "न",
        "सङ्खुवासभा",
        27.399,
        87.193
    ],
    [
        "मादी नगरपालिका",
        "न",
        "सङ्खुवासभा",
        27.257,
        87.416
    ],
    [
        "मकालु गाउँपालिका",
        "गा",
        "सङ्खुवासभा",
        27.685,
        87.225
    ],
    [
        "पाँचखपन नगरपालिका",
        "न",
        "सङ्खुवासभा",
        27.355,
        87.307
    ],
    [
        "सभापोखरी गाउँपालिका",
        "गा",
        "सङ्खुवासभा",
        27.447,
        87.362
    ],
    [
        "सिलीचोङ गाउँपालिका",
        "गा",
        "सङ्खुवासभा",
        27.561,
        87.054
    ],
    [
        "अग्निसाइर कृष्णासवरन गाउँपालिका",
        "गा",
        "सप्तरी",
        26.647,
        86.795
    ],
    [
        "बलान-बिहुल गाउँपालिका",
        "गा",
        "सप्तरी",
        26.572,
        86.52
    ],
    [
        "राजगढ गाउँपालिका",
        "गा",
        "सप्तरी",
        26.495,
        86.673
    ],
    [
        "बिष्णुपुर गाउँपालिका",
        "गा",
        "सप्तरी",
        26.519,
        86.718
    ],
    [
        "बोदेबरसाईन नगरपालिका",
        "न",
        "सप्तरी",
        26.565,
        86.571
    ],
    [
        "छिन्नमस्ता गाउँपालिका",
        "गा",
        "सप्तरी",
        26.462,
        86.732
    ],
    [
        "डाक्नेश्वरी नगरपालिका",
        "न",
        "सप्तरी",
        26.53,
        86.63
    ],
    [
        "हनुमाननगर कङ्‌कालिनी नगरपालिका",
        "न",
        "सप्तरी",
        26.513,
        86.876
    ],
    [
        "कञ्चनरुप नगरपालिका",
        "न",
        "सप्तरी",
        26.636,
        86.898
    ],
    [
        "खडक नगरपालिका",
        "न",
        "सप्तरी",
        26.641,
        86.605
    ],
    [
        "महादेवा गाउँपालिका",
        "गा",
        "सप्तरी",
        26.551,
        86.816
    ],
    [
        "राजविराज नगरपालिका",
        "न",
        "सप्तरी",
        26.536,
        86.765
    ],
    [
        "रुपनी गाउँपालिका",
        "गा",
        "सप्तरी",
        26.613,
        86.73
    ],
    [
        "सप्तकोशी नगरपालिका",
        "न",
        "सप्तरी",
        26.711,
        86.927
    ],
    [
        "शम्भुनाथ नगरपालिका",
        "न",
        "सप्तरी",
        26.638,
        86.682
    ],
    [
        "सुरुङ्‍गा नगरपालिका",
        "न",
        "सप्तरी",
        26.699,
        86.54
    ],
    [
        "तिलाठी कोईलाडी गाउँपालिका",
        "गा",
        "सप्तरी",
        26.49,
        86.806
    ],
    [
        "तिरहुत गाउँपालिका",
        "गा",
        "सप्तरी",
        26.593,
        86.853
    ],
    [
        "बागमती नगरपालिका",
        "न",
        "सर्लाही",
        27.078,
        85.477
    ],
    [
        "बलरा नगरपालिका",
        "न",
        "सर्लाही",
        26.795,
        85.369
    ],
    [
        "बरहथवा नगरपालिका",
        "न",
        "सर्लाही",
        26.982,
        85.454
    ],
    [
        "बसबरीया गाउँपालिका",
        "गा",
        "सर्लाही",
        26.926,
        85.439
    ],
    [
        "विष्णु गाउँपालिका",
        "गा",
        "सर्लाही",
        26.815,
        85.473
    ],
    [
        "ब्रह्मपुरी गाउँपालिका",
        "गा",
        "सर्लाही",
        26.89,
        85.61
    ],
    [
        "चक्रघट्टा गाउँपालिका",
        "गा",
        "सर्लाही",
        26.9,
        85.51
    ],
    [
        "चन्द्रनगर गाउँपालिका",
        "गा",
        "सर्लाही",
        26.938,
        85.601
    ],
    [
        "धनकौल गाउँपालिका",
        "गा",
        "सर्लाही",
        26.883,
        85.409
    ],
    [
        "गोडैटा नगरपालिका",
        "न",
        "सर्लाही",
        26.844,
        85.446
    ],
    [
        "हरिपुर नगरपालिका",
        "न",
        "सर्लाही",
        27.011,
        85.548
    ],
    [
        "हरिपुर्वा नगरपालिका",
        "न",
        "सर्लाही",
        26.915,
        85.687
    ],
    [
        "हरिवन नगरपालिका",
        "न",
        "सर्लाही",
        27.101,
        85.574
    ],
    [
        "ईश्वरपुर नगरपालिका",
        "न",
        "सर्लाही",
        27.009,
        85.694
    ],
    [
        "कविलासी नगरपालिका",
        "न",
        "सर्लाही",
        26.941,
        85.537
    ],
    [
        "कौडेना गाउँपालिका",
        "गा",
        "सर्लाही",
        26.859,
        85.507
    ],
    [
        "लालबन्दी नगरपालिका",
        "न",
        "सर्लाही",
        27.103,
        85.689
    ],
    [
        "मलंगवा नगरपालिका",
        "न",
        "सर्लाही",
        26.859,
        85.548
    ],
    [
        "पर्सा गाउँपालिका",
        "गा",
        "सर्लाही",
        26.874,
        85.654
    ],
    [
        "रामनगर गाउँपालिका",
        "गा",
        "सर्लाही",
        26.838,
        85.382
    ],
    [
        "दुधौली नगरपालिका",
        "न",
        "सिन्धुली",
        27.033,
        86.239
    ],
    [
        "घ्याङलेख गाउँपालिका",
        "गा",
        "सिन्धुली",
        27.343,
        85.786
    ],
    [
        "गोलन्जर गाउँपालिका",
        "गा",
        "सिन्धुली",
        27.252,
        86.068
    ],
    [
        "हरिहरपुरगढी गाउँपालिका",
        "गा",
        "सिन्धुली",
        27.252,
        85.541
    ],
    [
        "कमलामाई नगरपालिका",
        "न",
        "सिन्धुली",
        27.188,
        85.931
    ],
    [
        "मरिण गाउँपालिका",
        "गा",
        "सिन्धुली",
        27.255,
        85.697
    ],
    [
        "फिक्कल गाउँपालिका",
        "गा",
        "सिन्धुली",
        27.187,
        86.286
    ],
    [
        "सुनकोशी गाउँपालिका",
        "गा",
        "सिन्धुली",
        27.38,
        85.881
    ],
    [
        "तीनपाटन गाउँपालिका",
        "गा",
        "सिन्धुली",
        27.134,
        86.132
    ],
    [
        "बलेफी गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        27.781,
        85.804
    ],
    [
        "बाह्रविसे नगरपालिका",
        "न",
        "सिन्धुपाल्चोक",
        27.822,
        85.9
    ],
    [
        "भोटेकोशी गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        27.918,
        85.936
    ],
    [
        "चौतारा साँगाचोकगढी नगरपालिका",
        "न",
        "सिन्धुपाल्चोक",
        27.758,
        85.72
    ],
    [
        "हेलम्बु गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        28,
        85.528
    ],
    [
        "ईन्द्रावती गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        27.784,
        85.639
    ],
    [
        "जुगल गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        28.015,
        85.791
    ],
    [
        "लिसङ्खु पाखर गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        27.674,
        85.876
    ],
    [
        "मेलम्ची नगरपालिका",
        "न",
        "सिन्धुपाल्चोक",
        27.826,
        85.541
    ],
    [
        "पाँचपोखरी थाङपाल गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        28.014,
        85.643
    ],
    [
        "सुनकोशी गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        27.71,
        85.807
    ],
    [
        "त्रिपुरासुन्दरी गाउँपालिका",
        "गा",
        "सिन्धुपाल्चोक",
        27.753,
        85.945
    ],
    [
        "अर्नमा गाउँपालिका",
        "गा",
        "सिराहा",
        26.696,
        86.288
    ],
    [
        "औरही गाउँपालिका",
        "गा",
        "सिराहा",
        26.642,
        86.307
    ],
    [
        "बरियारपट्टी गाउँपालिका",
        "गा",
        "सिराहा",
        26.63,
        86.367
    ],
    [
        "भगवानपुर गाउँपालिका",
        "गा",
        "सिराहा",
        26.586,
        86.472
    ],
    [
        "बिष्णुपुर गाउँपालिका",
        "गा",
        "सिराहा",
        26.729,
        86.251
    ],
    [
        "धनगढीमाई नगरपालिका",
        "न",
        "सिराहा",
        26.811,
        86.414
    ],
    [
        "गोलबजार नगरपालिका",
        "न",
        "सिराहा",
        26.815,
        86.344
    ],
    [
        "कल्याणपुर नगरपालिका",
        "न",
        "सिराहा",
        26.761,
        86.2
    ],
    [
        "कर्जन्हा नगरपालिका",
        "न",
        "सिराहा",
        26.868,
        86.18
    ],
    [
        "लहान नगरपालिका",
        "न",
        "सिराहा",
        26.757,
        86.481
    ],
    [
        "लक्ष्मीपुर पतारी गाउँपालिका",
        "गा",
        "सिराहा",
        26.669,
        86.412
    ],
    [
        "मिर्चैयाँ नगरपालिका",
        "न",
        "सिराहा",
        26.835,
        86.258
    ],
    [
        "नरहा गाउँपालिका",
        "गा",
        "सिराहा",
        26.775,
        86.28
    ],
    [
        "नवराजपुर गाउँपालिका",
        "गा",
        "सिराहा",
        26.608,
        86.433
    ],
    [
        "सखुवानान्कारकट्टी गाउँपालिका",
        "गा",
        "सिराहा",
        26.637,
        86.469
    ],
    [
        "सिरहा नगरपालिका",
        "न",
        "सिराहा",
        26.647,
        86.22
    ],
    [
        "सुखीपुर नगरपालिका",
        "न",
        "सिराहा",
        26.697,
        86.35
    ],
    [
        "थुलुङ दुधकोशी गाउँपालिका",
        "गा",
        "सोलुखुम्बु",
        27.43,
        86.699
    ],
    [
        "माप्य दुधकोशी गाउँपालिका",
        "गा",
        "सोलुखुम्बु",
        27.533,
        86.693
    ],
    [
        "खुम्वु पासाङल्हमु गाउँपालिका",
        "गा",
        "सोलुखुम्बु",
        27.878,
        86.727
    ],
    [
        "लिखु पिके गाउँपालिका",
        "गा",
        "सोलुखुम्बु",
        27.557,
        86.437
    ],
    [
        "माहाकुलुङ गाउँपालिका",
        "गा",
        "सोलुखुम्बु",
        27.645,
        86.902
    ],
    [
        "नेचासल्यान गाउँपालिका",
        "गा",
        "सोलुखुम्बु",
        27.385,
        86.602
    ],
    [
        "सोलुदुधकुण्ड नगरपालिका",
        "न",
        "सोलुखुम्बु",
        27.575,
        86.572
    ],
    [
        "सोताङ गाउँपालिका",
        "गा",
        "सोलुखुम्बु",
        27.497,
        86.787
    ],
    [
        "बराहक्षेत्र नगरपालिका",
        "न",
        "सुनसरी",
        26.755,
        87.134
    ],
    [
        "बर्जु गाउँपालिका",
        "गा",
        "सुनसरी",
        26.46,
        87.206
    ],
    [
        "भोक्राहा नरसिंह गाउँपालिका",
        "गा",
        "सुनसरी",
        26.592,
        87.098
    ],
    [
        "देवानगञ्ज गाउँपालिका",
        "गा",
        "सुनसरी",
        26.453,
        87.151
    ],
    [
        "धरान उपमहानगरपालिका",
        "उ",
        "सुनसरी",
        26.801,
        87.275
    ],
    [
        "दुहवी नगरपालिका",
        "न",
        "सुनसरी",
        26.555,
        87.246
    ],
    [
        "गढी गाउँपालिका",
        "गा",
        "सुनसरी",
        26.561,
        87.197
    ],
    [
        "हरिनगर गाउँपालिका",
        "गा",
        "सुनसरी",
        26.499,
        87.113
    ],
    [
        "ईनरुवा नगरपालिका",
        "न",
        "सुनसरी",
        26.607,
        87.162
    ],
    [
        "ईटहरी उपमहानगरपालिका",
        "उ",
        "सुनसरी",
        26.673,
        87.265
    ],
    [
        "कोशी गाउँपालिका",
        "गा",
        "सुनसरी",
        26.567,
        87.007
    ],
    [
        "रामधुनी नगरपालिका",
        "न",
        "सुनसरी",
        26.688,
        87.181
    ],
    [
        "बराहताल गाउँपालिका",
        "गा",
        "सुर्खेत",
        28.662,
        81.474
    ],
    [
        "भेरीगंगा नगरपालिका",
        "न",
        "सुर्खेत",
        28.458,
        81.692
    ],
    [
        "बीरेन्द्रनगर नगरपालिका",
        "न",
        "सुर्खेत",
        28.602,
        81.635
    ],
    [
        "चौकुने गाउँपालिका",
        "गा",
        "सुर्खेत",
        28.876,
        81.193
    ],
    [
        "चिङ्गाड गाउँपालिका",
        "गा",
        "सुर्खेत",
        28.621,
        81.832
    ],
    [
        "गुर्भाकोट नगरपालिका",
        "न",
        "सुर्खेत",
        28.429,
        81.892
    ],
    [
        "लेकवेशी नगरपालिका",
        "न",
        "सुर्खेत",
        28.54,
        81.752
    ],
    [
        "पञ्चपुरी नगरपालिका",
        "न",
        "सुर्खेत",
        28.79,
        81.383
    ],
    [
        "सिम्ता गाउँपालिका",
        "गा",
        "सुर्खेत",
        28.552,
        81.953
    ],
    [
        "आँधिखोला गाउँपालिका",
        "गा",
        "स्याङ्जा",
        28.157,
        83.798
    ],
    [
        "अर्जुनचौपारी गाउँपालिका",
        "गा",
        "स्याङ्जा",
        28.102,
        83.757
    ],
    [
        "भीरकोट नगरपालिका",
        "न",
        "स्याङ्जा",
        28.04,
        83.773
    ],
    [
        "बिरुवा गाउँपालिका",
        "गा",
        "स्याङ्जा",
        28.01,
        83.897
    ],
    [
        "चापाकोट नगरपालिका",
        "न",
        "स्याङ्जा",
        27.912,
        83.857
    ],
    [
        "गल्याङ नगरपालिका",
        "न",
        "स्याङ्जा",
        27.955,
        83.672
    ],
    [
        "हरिनास गाउँपालिका",
        "गा",
        "स्याङ्जा",
        27.983,
        83.958
    ],
    [
        "कालीगण्डकी गाउँपालिका",
        "गा",
        "स्याङ्जा",
        27.951,
        83.534
    ],
    [
        "फेदीखोला गाउँपालिका",
        "गा",
        "स्याङ्जा",
        28.172,
        83.868
    ],
    [
        "पुतलीबजार नगरपालिका",
        "न",
        "स्याङ्जा",
        28.098,
        83.893
    ],
    [
        "वालिङ नगरपालिका",
        "न",
        "स्याङ्जा",
        27.984,
        83.767
    ],
    [
        "आँबुखैरेनी गाउँपालिका",
        "गा",
        "तनहुँ",
        27.876,
        84.486
    ],
    [
        "वन्दिपुर गाउँपालिका",
        "गा",
        "तनहुँ",
        27.919,
        84.394
    ],
    [
        "भानु नगरपालिका",
        "न",
        "तनहुँ",
        28.054,
        84.397
    ],
    [
        "भिमाद नगरपालिका",
        "न",
        "तनहुँ",
        27.966,
        84.043
    ],
    [
        "व्यास नगरपालिका",
        "न",
        "तनहुँ",
        28.013,
        84.285
    ],
    [
        "देवघाट गाउँपालिका",
        "गा",
        "तनहुँ",
        27.81,
        84.372
    ],
    [
        "घिरिङ गाउँपालिका",
        "गा",
        "तनहुँ",
        27.893,
        84.052
    ],
    [
        "म्याग्दे गाउँपालिका",
        "गा",
        "तनहुँ",
        28,
        84.166
    ],
    [
        "ऋषिङ्ग गाउँपालिका",
        "गा",
        "तनहुँ",
        27.898,
        84.22
    ],
    [
        "शुक्लागण्डकी नगरपालिका",
        "न",
        "तनहुँ",
        28.065,
        84.067
    ],
    [
        "आठराई त्रिवेणी गाउँपालिका",
        "गा",
        "ताप्लेजुङ",
        27.31,
        87.619
    ],
    [
        "मैवाखोला गाउँपालिका",
        "गा",
        "ताप्लेजुङ",
        27.374,
        87.513
    ],
    [
        "मेरिङदेन गाउँपालिका",
        "गा",
        "ताप्लेजुङ",
        27.465,
        87.545
    ],
    [
        "मिक्वाखोला गाउँपालिका",
        "गा",
        "ताप्लेजुङ",
        27.584,
        87.628
    ],
    [
        "फक्ताङलुङ गाउँपालिका",
        "गा",
        "ताप्लेजुङ",
        27.703,
        87.897
    ],
    [
        "फुङलिङ नगरपालिका",
        "न",
        "ताप्लेजुङ",
        27.381,
        87.712
    ],
    [
        "सिदिङ्वा गाउँपालिका",
        "गा",
        "ताप्लेजुङ",
        27.352,
        87.942
    ],
    [
        "सिरीजङ्घा गाउँपालिका",
        "गा",
        "ताप्लेजुङ",
        27.476,
        87.947
    ],
    [
        "पाथीभरा याङवरक गाउँपालिका",
        "गा",
        "ताप्लेजुङ",
        27.315,
        87.753
    ],
    [
        "आठराई गाउँपालिका",
        "गा",
        "तेह्रथुम",
        27.214,
        87.661
    ],
    [
        "छथर गाउँपालिका",
        "गा",
        "तेह्रथुम",
        27.04,
        87.479
    ],
    [
        "लालीगुराँस नगरपालिका",
        "न",
        "तेह्रथुम",
        27.128,
        87.448
    ],
    [
        "मेन्छयायेम गाउँपालिका",
        "गा",
        "तेह्रथुम",
        27.244,
        87.521
    ],
    [
        "म्याङलुङ नगरपालिका",
        "न",
        "तेह्रथुम",
        27.139,
        87.526
    ],
    [
        "फेदाप गाउँपालिका",
        "गा",
        "तेह्रथुम",
        27.18,
        87.585
    ],
    [
        "वेलका नगरपालिका",
        "न",
        "उदयपुर",
        26.825,
        87.05
    ],
    [
        "चौदण्डीगढी नगरपालिका",
        "न",
        "उदयपुर",
        26.809,
        86.88
    ],
    [
        "कटारी नगरपालिका",
        "न",
        "उदयपुर",
        26.999,
        86.384
    ],
    [
        "रौतामाई गाउँपालिका",
        "गा",
        "उदयपुर",
        26.982,
        86.671
    ],
    [
        "लिम्चुङ्बुङ गाउँपालिका",
        "गा",
        "उदयपुर",
        27.087,
        86.641
    ],
    [
        "ताप्ली गाउँपालिका",
        "गा",
        "उदयपुर",
        27.078,
        86.543
    ],
    [
        "त्रियुगा नगरपालिका",
        "न",
        "उदयपुर",
        26.807,
        86.691
    ],
    [
        "उदयपुरगढी गाउँपालिका",
        "गा",
        "उदयपुर",
        26.938,
        86.537
    ]
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/lod.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Semantic zoom of the family chart: what a card shows depends on the zoom (the % in the toolbar).
//   0–10 %   far     – a plain coloured tile per person (colour = generation): the shape of the whole family
//   10–40 %  name    – the name only
//   40–50 %  nophoto – everything on the card except the photo
//   50 %+    near    – the full card
__turbopack_context__.s([
    "LOD_FAR",
    ()=>LOD_FAR,
    "LOD_NAME",
    ()=>LOD_NAME,
    "LOD_NOPHOTO",
    ()=>LOD_NOPHOTO,
    "lodOf",
    ()=>lodOf
]);
const LOD_FAR = 0.1;
const LOD_NAME = 0.4;
const LOD_NOPHOTO = 0.5;
const lodOf = (k)=>k < LOD_FAR ? "far" : k < LOD_NAME ? "name" : k < LOD_NOPHOTO ? "nophoto" : "near";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/nepalGeo.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Nepal as officially mapped since 2020 (includes Limpiyadhura–Kalapani–Lipulekh), with the 77 districts.
// Source: the MIT-licensed npm package `nepal-geojson` (district boundaries after the 2020 map), simplified to ~2 km and projected with the same
// constants the charts use: x = (lon − 80) × 0.88 × 84, y = (30.5 − lat) × 84. Keys of DISTRICT_PATH are the district names used in places.ts.
__turbopack_context__.s([
    "DISTRICT_PATH",
    ()=>DISTRICT_PATH,
    "NEPAL_PATH",
    ()=>NEPAL_PATH
]);
const NEPAL_PATH = "M3.8 135.6L4.9 137.9L5.4 140.4L8.0 140.2L10.2 141.5L11.9 143.4L13.8 145.0L16.0 146.4L18.6 146.5L19.2 149.1L21.4 150.4L23.6 151.8L24.3 154.4L26.4 156.0L28.7 157.2L31.2 156.6L33.5 157.5L34.7 159.8L36.7 161.4L38.1 163.6L38.3 160.9L38.0 158.3L37.5 155.7L38.2 153.2L40.4 152.0L43.3 152.5L44.0 155.1L46.4 156.3L49.3 155.8L50.1 158.5L51.5 160.9L53.9 161.7L56.3 162.3L58.0 164.4L60.5 166.4L62.2 168.4L64.5 167.0L67.0 168.2L67.2 170.9L69.8 170.6L72.1 171.7L74.8 172.1L76.7 174.1L78.4 176.6L80.7 178.0L83.2 178.5L85.8 179.0L88.5 179.6L90.5 181.3L91.4 183.7L91.6 186.3L93.1 188.6L94.8 190.5L96.8 192.3L97.6 194.8L98.2 197.4L100.8 198.2L101.6 195.8L104.1 195.4L106.6 196.2L107.5 198.5L109.6 200.0L109.5 202.7L111.7 204.4L113.9 205.5L116.1 207.0L118.2 208.4L120.4 209.8L122.8 210.8L125.4 211.0L127.5 212.7L129.6 214.4L131.5 216.4L133.4 218.0L136.2 219.0L138.2 220.8L140.4 222.2L142.5 220.8L143.9 218.4L145.4 216.4L148.1 216.2L150.8 216.4L153.5 217.3L155.1 219.2L157.2 221.2L159.8 221.4L162.3 222.5L164.6 224.5L166.9 225.9L168.8 227.6L171.1 229.2L173.8 230.8L175.9 233.1L177.8 234.8L181.1 236.7L183.9 236.6L186.6 236.0L189.3 235.9L192.2 235.1L195.2 234.4L197.7 233.9L200.3 233.5L201.0 236.4L201.8 239.1L202.6 241.5L203.5 244.1L202.9 246.9L203.1 249.6L204.2 251.9L207.0 252.4L209.5 251.8L212.4 252.2L215.1 252.0L217.7 253.2L219.9 255.2L222.4 255.7L225.1 256.2L228.2 255.9L231.0 255.8L233.6 255.6L236.1 256.2L237.6 258.6L239.8 260.0L241.9 261.9L242.4 264.5L244.8 266.0L247.5 265.6L249.4 263.4L250.6 261.1L251.7 258.8L251.3 256.3L252.0 253.8L255.1 253.9L257.9 254.1L260.8 254.3L263.5 254.5L266.2 254.6L268.6 255.3L271.2 256.7L273.4 257.9L275.7 259.1L278.5 260.5L281.3 261.9L284.1 263.6L286.7 264.4L288.8 262.6L286.5 261.0L286.1 258.5L288.4 257.0L290.9 256.2L293.5 256.7L296.3 257.1L299.0 256.9L300.7 254.8L302.5 253.1L303.2 250.6L305.7 250.9L306.8 253.2L309.1 254.2L311.1 255.8L313.7 256.0L315.7 257.8L316.2 260.5L318.8 261.7L321.4 262.6L324.0 262.5L326.5 262.9L329.1 263.4L331.6 263.9L334.2 264.2L336.8 264.7L339.5 265.5L342.1 265.9L343.5 268.4L344.7 270.8L346.1 273.5L346.8 276.0L346.3 278.7L346.4 281.3L345.8 283.9L345.2 286.5L343.6 288.5L345.1 290.6L347.7 291.6L349.9 292.8L352.5 293.2L355.0 293.7L357.1 292.1L359.1 293.5L360.8 295.7L363.4 296.8L366.0 297.3L367.8 299.0L369.3 301.4L371.2 303.1L373.8 303.4L372.1 305.4L374.5 306.5L376.8 305.2L379.5 305.1L382.2 305.1L384.0 307.0L382.9 309.5L383.9 312.3L385.7 314.2L388.5 314.3L391.3 314.6L393.8 315.3L396.1 314.1L398.6 312.8L400.8 311.6L403.4 312.1L405.4 310.6L407.7 309.5L409.9 307.8L412.0 306.1L414.6 306.1L417.1 305.8L419.6 307.0L422.2 308.3L423.7 310.5L424.0 313.4L424.1 316.0L423.4 318.5L423.5 321.2L424.5 323.7L426.9 325.1L429.3 325.9L431.7 326.6L432.8 328.9L435.4 328.5L437.5 326.7L439.8 325.5L440.7 323.1L443.4 322.7L446.1 322.3L448.9 323.0L451.1 324.5L453.5 325.2L456.0 326.4L458.0 328.0L460.5 328.4L462.5 326.5L465.3 326.5L467.8 326.1L470.3 327.4L472.7 328.5L474.9 329.8L477.3 330.5L479.6 331.9L482.2 332.2L484.5 333.8L485.9 336.3L488.4 337.1L490.4 338.8L493.0 339.7L495.2 341.0L497.4 342.4L499.3 340.5L501.7 339.8L504.4 340.9L507.0 340.1L509.6 339.2L511.0 337.0L512.5 335.0L514.8 334.0L517.4 333.9L519.3 332.3L520.8 330.1L522.8 331.6L523.5 334.2L523.9 336.8L524.2 339.5L525.9 341.5L528.0 343.3L530.5 344.1L532.9 343.2L535.4 343.1L537.1 345.0L539.0 346.8L541.5 347.7L544.0 347.8L543.9 345.3L545.7 343.4L548.2 342.7L550.6 341.7L553.3 341.3L555.8 342.0L558.1 342.9L559.9 344.8L562.1 346.1L564.6 345.0L566.8 343.6L568.2 341.6L570.7 342.6L573.1 343.1L575.2 341.7L576.2 339.3L578.7 339.8L581.1 340.4L582.7 338.3L584.9 339.5L585.9 342.0L587.8 343.7L590.0 344.8L591.3 347.0L593.9 347.3L594.9 345.0L597.1 343.6L598.7 341.5L599.5 339.0L599.1 336.4L599.4 333.7L599.6 331.1L601.4 329.4L602.1 326.9L603.3 324.7L604.0 322.1L604.2 319.5L605.3 317.2L605.5 314.5L604.9 311.9L604.6 309.3L604.0 306.8L603.5 304.2L601.6 302.4L601.6 299.8L600.5 297.5L599.8 294.9L598.0 293.0L595.8 291.4L593.8 290.0L592.8 287.6L591.6 285.3L591.4 282.7L592.3 280.3L592.7 277.8L593.0 274.7L593.9 272.0L594.6 269.5L595.6 266.8L595.6 264.2L595.0 261.8L595.5 259.3L596.7 257.0L595.3 254.7L594.8 252.2L596.2 249.8L596.9 247.2L597.7 244.6L599.7 243.0L600.4 240.4L602.0 238.4L602.9 235.8L603.0 233.3L604.8 231.3L605.3 228.7L605.1 226.0L606.3 223.8L604.5 221.8L602.4 220.3L599.7 221.0L597.8 219.2L595.3 218.9L592.7 218.6L590.2 219.4L588.0 217.7L585.5 217.0L582.8 217.4L580.8 215.9L578.3 216.7L576.2 218.1L574.9 220.4L573.8 222.8L572.0 224.8L569.7 225.9L567.0 226.2L566.7 223.6L564.3 224.1L561.7 224.9L560.8 222.3L558.5 221.2L556.7 222.9L554.2 222.9L551.9 224.1L549.4 224.4L548.7 221.8L546.2 222.6L544.2 224.2L541.7 224.5L539.5 223.1L536.9 222.4L534.8 224.0L532.3 224.9L529.8 224.7L527.4 223.6L525.4 221.8L524.0 219.6L523.2 217.1L521.2 215.6L519.1 214.0L516.6 214.0L514.1 213.5L512.5 211.4L510.1 210.2L508.1 208.7L505.4 208.5L502.8 207.9L500.5 206.7L499.3 204.4L499.0 201.9L496.7 200.9L494.2 201.0L492.3 202.9L489.8 203.6L488.4 201.5L486.0 200.5L485.1 202.9L484.4 205.4L482.9 207.4L481.7 209.9L481.5 212.4L479.6 214.2L478.0 216.1L476.0 217.8L473.4 217.2L471.5 215.3L469.0 215.0L466.5 214.1L465.0 212.0L462.3 212.0L460.0 210.9L459.9 208.3L459.5 205.6L458.7 203.0L459.6 200.5L458.1 198.3L457.5 195.9L456.3 198.2L454.0 199.5L452.9 201.8L450.3 201.8L450.5 204.5L450.2 207.2L450.3 209.8L451.5 212.7L452.7 215.2L450.4 216.8L448.5 218.4L445.9 217.9L443.2 217.5L441.1 215.8L440.3 213.2L441.8 211.0L440.0 209.0L437.8 206.9L436.0 205.0L436.1 202.4L434.5 200.2L433.7 197.6L432.3 195.3L430.1 194.0L427.6 192.9L425.7 190.9L424.5 188.4L424.1 185.7L424.1 183.2L423.4 180.8L422.6 178.3L420.3 179.6L418.8 181.7L418.4 184.2L417.0 186.5L415.1 188.4L413.9 186.0L412.2 184.2L409.7 183.2L407.4 182.1L404.9 182.1L402.2 182.0L400.2 183.7L398.5 185.9L395.9 186.0L393.4 185.2L390.8 186.0L388.3 185.2L386.8 183.0L384.5 181.5L382.2 182.4L379.6 181.9L378.1 179.9L378.9 177.4L378.2 174.8L377.3 172.3L378.2 169.9L380.8 169.1L381.8 166.7L383.4 164.8L383.7 162.3L382.8 159.9L384.2 157.5L381.9 155.9L380.1 154.1L378.3 152.4L375.9 153.5L373.3 153.7L371.4 155.6L369.7 157.5L368.9 159.9L366.4 161.0L363.9 160.0L361.3 160.9L358.7 161.6L356.3 160.4L354.0 158.9L351.3 158.1L349.0 157.1L347.4 154.9L346.0 152.8L344.2 151.0L342.9 148.8L340.3 148.3L337.7 147.9L335.0 147.4L332.2 148.1L330.0 146.8L328.3 144.8L327.7 142.3L326.3 140.1L325.1 137.9L322.5 137.9L319.9 137.5L317.6 136.5L315.6 134.9L312.8 135.2L312.2 132.6L312.8 130.1L313.5 127.4L314.1 125.0L313.7 122.3L311.3 121.6L309.6 119.8L310.7 117.4L309.1 115.1L308.4 112.7L308.1 110.1L310.2 108.2L310.8 105.7L308.1 105.6L305.6 105.6L304.6 103.3L302.6 101.3L300.0 101.4L297.5 101.8L295.1 100.9L294.3 98.5L291.9 99.3L289.3 98.7L286.8 99.5L284.6 100.8L282.0 100.7L280.8 102.9L279.7 105.3L277.2 105.5L274.6 105.6L273.0 107.5L270.7 108.8L270.4 111.3L268.3 112.6L266.1 111.2L263.9 109.9L261.5 108.8L259.9 106.7L258.9 104.2L256.8 102.8L255.0 100.9L254.7 98.2L253.2 96.1L253.0 93.5L252.4 90.9L249.9 90.3L248.4 88.2L247.5 85.7L245.9 83.7L243.2 83.9L241.4 81.9L240.8 79.3L238.8 77.3L237.2 75.1L234.7 76.3L233.5 74.0L231.0 73.6L228.6 74.7L226.4 73.5L224.6 71.6L222.5 69.9L219.9 70.0L217.4 69.5L216.9 66.9L214.4 67.2L212.1 68.4L209.6 68.1L208.5 65.7L206.0 65.5L204.3 63.5L202.7 61.4L200.2 61.6L200.8 59.1L201.7 56.7L199.7 54.7L197.2 55.2L194.7 56.0L195.3 53.4L193.2 51.8L191.7 49.8L190.0 47.8L188.8 45.6L186.3 45.8L183.8 45.4L182.1 43.5L179.7 42.7L177.9 40.8L175.1 40.9L173.2 38.9L170.4 38.8L168.8 36.8L166.3 35.6L163.9 36.3L161.2 36.4L161.2 33.7L161.4 31.0L163.0 29.1L161.7 27.0L159.3 25.9L157.6 23.9L155.6 22.3L156.6 19.8L157.0 16.8L156.3 14.2L154.5 12.4L152.2 13.5L149.7 13.2L147.7 15.0L145.5 13.6L142.3 12.8L139.6 11.8L137.5 10.1L134.9 10.4L132.4 9.6L129.7 9.4L127.7 7.6L125.0 6.4L122.4 5.5L119.8 4.6L119.2 7.1L116.6 6.3L114.8 8.3L114.9 10.8L112.1 10.1L109.5 9.6L107.5 7.7L105.1 6.8L104.9 9.5L103.6 11.7L103.5 14.4L105.1 16.5L104.6 19.0L103.1 21.1L103.3 23.8L101.7 25.8L99.7 27.4L98.0 29.3L95.4 28.9L93.0 29.6L94.6 31.5L95.4 34.1L94.8 36.6L93.1 38.7L91.9 41.0L89.4 40.5L86.9 40.8L84.3 40.6L82.3 39.0L81.3 36.6L82.0 34.1L80.3 32.2L80.2 29.6L78.4 27.7L77.2 24.7L76.0 22.5L74.6 20.3L72.1 19.3L69.5 19.6L67.6 17.9L65.1 16.7L62.3 15.4L59.3 14.8L58.1 12.3L56.2 10.5L54.3 8.5L52.3 7.0L50.0 5.9L47.9 4.6L45.7 3.4L43.3 2.6L41.1 4.0L39.0 5.8L41.9 5.4L44.4 4.5L46.1 6.6L47.1 8.9L48.8 12.2L50.8 14.0L53.3 14.8L55.4 16.1L56.4 18.6L58.1 20.6L59.8 22.7L61.5 24.7L63.1 26.7L64.4 28.9L64.6 31.4L62.2 32.6L60.2 34.2L58.3 36.0L56.4 37.7L55.7 40.3L53.5 42.0L51.7 43.7L49.9 45.6L47.3 45.4L44.7 45.4L43.0 47.3L42.1 49.8L41.7 52.3L40.8 54.6L38.7 56.1L36.8 57.8L34.3 58.6L31.8 58.7L29.8 60.4L28.5 62.5L27.0 64.8L28.0 67.2L28.9 69.6L30.8 71.3L30.2 73.8L30.2 76.4L28.4 78.2L26.2 79.5L25.9 82.1L24.0 83.7L21.9 85.3L22.3 87.8L19.8 88.3L18.2 90.3L19.6 92.6L20.0 95.1L21.2 97.6L23.1 99.3L22.5 101.8L22.1 104.4L21.5 106.8L21.9 109.4L19.4 108.7L19.3 111.2L20.1 113.6L18.3 115.4L15.8 115.7L13.4 115.0L11.5 116.8L10.2 119.0L9.3 121.5L8.6 124.1L8.1 126.6L6.6 129.0L5.3 131.3L4.5 133.7Z";
const DISTRICT_PATH = {
    "झापा": "M605.0 312.3L605.5 314.7L605.2 317.4L604.2 319.9L603.9 322.4L603.1 324.9L601.9 327.1L601.4 329.6L599.6 331.4L599.4 334.1L599.3 336.6L599.4 339.2L598.7 341.6L596.9 343.7L594.8 345.1L593.7 347.5L591.2 346.9L589.6 344.7L587.5 343.5L585.6 341.8L584.8 339.3L582.3 338.5L580.8 340.6L578.3 339.5L575.7 339.7L575.0 342.1L572.5 343.0L570.0 342.1L567.5 341.3L566.6 338.9L565.6 336.3L565.1 333.6L565.1 331.0L564.9 328.4L566.2 326.0L565.3 323.5L566.3 321.2L567.6 319.0L568.4 316.3L570.7 317.4L573.0 318.5L574.9 320.4L577.4 320.2L579.2 322.0L581.9 321.4L584.4 321.3L586.2 319.2L587.8 317.2L590.3 317.2L592.0 315.4L594.6 315.1L596.1 313.0L598.0 311.2L598.2 313.8L599.6 316.2L600.9 314.0L602.7 312.1Z",
    "इलाम": "M591.0 285.1L593.0 286.6L593.4 289.2L595.3 291.1L597.7 291.8L599.1 293.9L601.3 295.3L600.4 297.8L601.7 299.9L601.6 302.6L603.6 304.3L604.0 306.9L604.6 309.4L605.0 312.1L603.0 310.5L602.4 313.0L600.5 314.8L598.2 313.6L598.8 311.1L596.3 311.7L595.8 314.3L593.2 314.8L590.8 315.8L588.5 317.0L586.4 318.8L585.8 321.2L583.2 320.9L581.0 322.2L578.2 321.9L576.1 320.3L573.9 319.0L571.5 317.9L569.3 316.5L567.9 314.3L567.3 311.8L566.3 309.5L564.4 307.6L562.4 306.1L565.0 305.5L567.5 304.5L568.9 301.9L568.3 299.4L568.3 296.8L570.0 294.8L571.8 293.0L574.6 292.8L576.8 291.6L579.1 290.4L581.1 288.7L583.0 286.9L585.3 285.8L588.0 285.2L590.5 285.2Z",
    "पाँचथर": "M596.8 257.4L595.2 259.7L595.0 262.3L596.0 264.7L595.3 267.2L594.4 269.6L593.9 272.5L592.8 275.4L592.6 278.0L592.2 280.5L591.2 282.8L590.3 285.2L587.7 285.2L585.1 286.0L582.8 287.1L580.9 288.7L578.9 290.4L576.6 291.7L574.1 292.7L571.2 293.6L569.5 295.6L568.0 297.6L568.6 300.1L568.5 302.7L567.0 304.8L564.5 305.6L561.6 305.6L559.3 303.8L556.8 303.2L556.4 300.6L556.5 297.8L554.2 296.1L556.0 293.9L557.6 292.0L558.8 288.9L560.4 286.8L562.3 285.0L564.7 283.7L567.0 282.6L569.3 281.6L570.2 279.3L572.1 277.5L571.5 274.4L569.5 272.9L567.8 271.0L570.2 270.0L572.7 270.8L575.2 271.1L577.8 270.7L580.2 270.0L582.8 270.4L585.3 270.1L588.1 270.1L589.9 268.3L591.8 266.5L592.9 264.2L593.5 261.5L594.7 259.2L596.8 257.4Z",
    "ताप्लेजुङ": "M566.7 226.1L569.3 225.8L571.8 225.5L573.5 223.4L575.1 221.4L575.5 218.7L577.4 217.0L578.8 214.7L580.9 216.2L583.3 217.5L585.9 217.0L588.2 217.9L590.4 219.4L592.8 218.6L595.4 219.0L597.9 219.4L600.3 220.2L602.8 220.6L604.8 222.0L605.7 224.4L605.6 227.0L605.0 229.6L603.8 231.8L602.9 234.2L602.5 236.9L601.3 239.3L600.2 241.7L598.6 243.7L597.1 245.9L596.4 248.3L595.9 250.8L594.7 253.0L596.0 255.4L595.8 257.9L594.2 259.9L593.2 262.3L592.6 264.9L590.9 267.0L589.3 268.9L587.3 270.4L584.7 270.0L582.1 270.5L579.6 270.1L577.2 270.9L574.7 270.9L572.1 270.7L569.7 269.9L567.1 271.4L564.5 271.1L562.2 270.2L559.6 270.1L557.1 269.5L555.0 268.2L553.7 265.9L552.3 263.6L551.0 261.3L551.2 258.5L551.6 256.0L552.1 253.5L552.6 250.9L553.2 248.5L553.8 245.9L555.4 243.8L557.3 242.0L557.6 239.3L558.4 236.8L561.0 237.0L563.2 235.7L564.9 233.8L565.9 231.4L567.0 229.0L566.7 226.3Z",
    "मोरङ": "M561.1 305.8L563.4 307.1L565.5 308.4L566.1 310.8L567.6 313.0L568.2 315.5L568.1 318.1L566.7 320.7L565.3 322.9L566.0 325.4L565.2 327.9L565.0 330.6L565.1 333.3L565.4 335.9L566.6 338.2L567.3 340.6L567.8 343.4L565.8 345.0L563.2 345.2L560.6 345.1L558.5 343.7L556.2 342.3L553.9 341.4L551.2 341.4L548.8 342.7L546.1 342.9L544.2 344.7L543.9 347.2L541.3 347.6L538.8 346.8L537.2 344.8L535.7 342.7L535.8 340.0L535.7 337.3L536.3 334.8L537.9 332.8L539.0 330.5L539.1 327.9L539.9 325.5L539.0 323.1L540.4 320.9L541.7 318.7L542.6 316.3L542.0 313.7L542.4 311.1L543.5 308.7L545.4 306.9L547.3 305.3L549.3 303.6L551.3 305.4L553.8 305.3L556.3 306.0L558.9 306.1Z",
    "सुनसरी": "M543.3 306.8L543.3 309.5L541.8 311.7L542.4 314.4L542.3 317.0L540.8 319.3L539.7 321.7L539.4 324.3L539.9 326.8L539.2 329.3L538.9 331.8L536.7 333.1L536.4 335.7L535.4 338.0L535.8 340.6L535.4 343.1L532.9 343.2L530.5 344.1L528.0 343.3L525.9 341.5L524.2 339.5L523.9 337.0L523.5 334.5L522.8 331.6L522.9 329.1L520.7 330.4L519.2 332.5L516.8 334.1L514.3 334.1L512.4 336.0L512.2 333.4L513.4 331.1L514.2 328.5L515.1 326.1L516.3 323.9L518.0 322.1L518.9 319.7L519.6 317.2L521.2 315.0L523.3 313.5L525.3 311.7L527.2 309.9L528.5 307.7L529.1 305.1L531.8 304.9L534.4 304.6L536.9 305.3L539.4 304.7L541.6 306.2Z",
    "भोजपुर": "M513.5 255.3L515.7 256.4L518.1 257.3L520.5 256.4L523.1 256.4L525.3 255.0L527.7 256.0L526.9 258.5L527.9 260.8L530.0 262.3L531.8 264.3L531.3 266.8L532.5 269.3L532.8 271.7L533.3 274.2L535.1 276.0L536.4 278.2L537.8 280.3L537.0 282.7L535.1 284.6L533.0 285.9L531.2 287.8L531.0 290.4L532.1 292.9L531.0 295.2L529.6 297.2L528.6 299.6L526.2 300.8L523.8 301.8L521.3 302.3L518.9 303.1L516.4 303.0L513.9 302.1L515.0 299.7L515.5 297.1L514.9 294.7L514.1 292.3L515.3 290.0L514.1 287.5L512.1 286.0L510.5 284.1L511.5 281.7L511.5 279.1L512.4 276.7L511.2 274.3L511.0 271.8L513.5 271.8L515.2 269.8L515.4 267.2L514.0 265.1L512.4 263.2L511.5 260.7L510.8 258.2L512.7 256.5Z",
    "धनकुटा": "M547.5 282.4L546.7 285.0L547.3 287.6L549.0 289.7L549.4 292.2L550.3 294.6L551.5 296.8L553.8 295.6L555.9 297.4L556.3 300.2L556.7 303.1L559.2 303.7L561.0 305.8L558.3 306.2L555.7 305.7L553.2 305.1L550.7 304.8L547.9 305.1L545.7 306.5L543.1 306.8L540.9 305.3L538.4 305.0L535.8 304.3L533.2 305.3L530.9 304.5L529.8 302.2L528.7 299.9L529.6 297.5L530.9 295.3L532.1 293.0L531.1 290.7L531.1 288.1L532.8 286.3L534.9 284.7L536.7 283.0L537.9 280.7L538.3 278.2L540.9 278.7L543.4 277.9L545.6 279.3L546.6 281.7Z",
    "तेह्रथुम": "M555.8 269.0L558.2 270.0L560.9 270.2L563.4 270.6L566.3 271.4L568.9 272.6L571.5 274.4L573.0 276.5L571.0 278.1L570.2 280.6L568.2 282.2L565.8 283.1L563.5 284.6L561.2 285.8L559.7 288.2L557.6 289.9L557.6 292.4L555.8 294.3L553.7 295.6L551.3 296.7L550.3 294.4L549.4 292.0L548.8 289.5L547.1 287.4L546.7 284.6L547.6 282.1L548.4 279.7L550.8 278.5L552.0 276.2L553.0 273.8L553.8 271.4L555.5 269.4Z",
    "सङ्खुवासभा": "M566.7 226.1L567.0 228.7L566.0 231.1L564.9 233.4L563.1 235.4L561.1 237.0L559.0 235.6L558.1 238.0L557.9 240.6L556.9 242.9L554.9 244.6L553.4 246.7L552.9 249.2L552.2 251.7L551.7 254.2L551.6 256.9L550.7 259.4L551.4 261.9L552.5 264.3L554.0 266.6L555.6 268.8L554.2 271.0L553.0 273.3L552.1 275.6L551.3 278.0L548.9 279.4L547.5 281.6L545.7 279.9L544.1 277.8L541.4 278.4L538.8 278.1L536.3 278.1L535.0 275.9L533.1 274.0L532.9 271.4L532.4 268.8L531.7 266.4L531.4 263.8L529.4 262.0L527.3 260.5L527.0 258.0L526.4 255.5L523.8 255.9L521.4 256.3L518.8 257.3L516.2 256.7L513.9 255.4L514.8 253.0L513.5 250.5L515.0 248.5L514.8 246.0L514.4 243.5L515.2 241.1L516.6 238.9L516.8 236.3L518.2 234.1L517.3 231.6L516.2 229.3L517.4 226.9L516.3 224.4L516.8 222.0L515.8 219.5L516.1 216.9L516.5 214.4L519.0 213.9L521.1 215.4L523.1 216.9L523.9 219.3L525.4 221.3L526.6 223.5L529.1 224.3L531.7 225.0L534.2 225.0L535.9 223.1L538.5 222.9L540.7 224.4L543.4 224.4L545.4 222.8L547.9 221.9L549.0 224.2L551.5 224.5L553.5 222.9L556.1 223.0L558.1 221.5L560.7 222.1L561.0 224.7L563.7 224.8L566.0 223.7L566.7 226.1Z",
    "सप्तरी": "M519.5 317.7L518.7 320.1L517.4 322.4L515.8 324.5L514.9 327.0L513.9 329.5L512.8 332.2L511.7 334.8L510.5 337.1L509.1 339.3L506.6 340.3L504.0 340.7L501.4 339.7L499.1 340.7L496.7 341.4L494.5 340.0L491.9 339.3L489.8 337.9L487.5 336.7L485.3 335.6L484.1 333.1L481.6 332.6L479.5 331.1L480.8 328.5L481.3 325.5L480.8 322.7L481.0 319.6L481.3 316.8L482.4 314.2L482.9 311.5L483.3 307.9L483.3 305.2L485.1 303.6L486.3 305.9L487.6 308.3L488.2 311.1L489.3 313.5L491.9 314.9L492.9 317.5L493.5 320.0L495.9 318.7L498.4 318.9L501.2 319.1L503.7 318.5L505.9 319.8L508.0 318.4L510.2 316.9L510.8 314.2L513.0 315.8L515.0 317.6L517.8 318.1Z",
    "सिराहा": "M463.0 301.0L465.5 300.0L468.3 300.9L470.8 301.7L473.3 301.8L475.9 302.9L478.5 303.6L481.1 303.4L483.2 304.9L483.3 307.5L482.9 310.3L482.2 312.9L482.4 315.5L481.1 317.7L480.9 320.2L480.9 323.2L481.2 326.1L480.6 328.9L479.6 331.3L477.0 330.3L474.3 329.6L472.1 328.0L469.6 327.3L467.2 326.0L464.4 326.2L461.9 326.7L459.9 328.4L457.8 326.9L455.3 326.6L455.8 324.1L457.6 322.1L458.2 319.6L457.4 317.2L455.5 315.2L454.5 312.6L454.9 309.8L455.6 306.8L454.2 304.5L453.6 301.9L454.9 299.6L456.9 301.2L459.1 302.5L461.5 301.9Z",
    "उदयपुर": "M475.6 281.4L477.1 283.7L479.5 284.8L482.1 284.1L483.9 282.3L486.4 281.2L488.9 282.2L491.4 282.8L493.6 284.5L495.5 286.8L496.7 289.0L498.0 291.2L499.2 293.5L499.7 296.1L500.1 298.9L500.6 301.6L501.9 303.9L504.3 304.7L506.9 303.5L509.4 302.6L512.1 302.1L514.7 302.3L517.2 303.3L519.7 302.7L522.2 301.9L524.7 301.5L527.1 300.5L529.4 301.6L530.0 304.1L528.8 306.4L527.7 308.7L526.3 310.9L524.2 312.2L522.3 314.1L520.6 316.0L518.7 317.9L516.2 318.0L514.6 316.0L512.3 315.0L510.2 316.9L508.0 318.4L505.9 319.8L503.7 318.5L501.2 319.1L498.6 319.3L496.0 318.7L493.9 320.2L492.8 317.8L492.3 315.1L490.0 313.9L488.1 312.1L488.0 309.2L486.6 306.9L485.8 304.4L483.5 303.4L480.9 303.3L478.0 303.5L475.6 302.6L473.1 301.8L470.3 301.6L467.9 300.8L465.1 300.0L466.0 297.6L468.7 297.1L470.8 295.7L471.2 293.0L471.0 290.4L469.7 288.1L469.9 285.5L467.1 285.1L468.6 282.8L471.0 281.7L472.0 279.4L474.6 279.9Z",
    "खोटाङ": "M510.9 257.6L511.2 260.2L512.5 262.4L513.9 264.5L515.1 266.8L515.3 269.4L514.0 271.6L511.4 271.6L511.0 274.1L512.4 276.5L511.5 279.1L511.5 281.7L510.5 284.1L512.1 286.0L514.1 287.5L515.2 289.8L514.1 292.3L514.9 294.7L515.5 297.1L515.0 299.7L513.9 302.1L511.1 302.6L508.4 302.8L505.8 303.7L503.3 304.6L501.0 303.2L500.3 300.7L500.3 298.1L499.7 295.6L499.0 293.2L497.7 291.0L496.4 288.6L495.4 286.3L493.3 284.0L491.1 282.7L488.5 282.1L485.8 281.5L483.2 282.6L481.5 284.5L478.7 285.1L476.9 283.3L475.9 281.0L478.3 279.6L480.5 278.3L482.7 277.1L484.6 275.4L487.2 275.0L489.5 274.0L491.5 272.0L493.3 269.9L494.3 267.3L494.0 264.4L494.2 261.9L496.6 260.6L499.2 260.6L501.6 259.2L503.9 257.4L506.6 257.5L509.3 257.3Z",
    "ओखलढुङ्गा": "M470.0 249.7L472.4 250.4L474.3 252.2L476.5 253.7L477.6 256.1L479.8 257.7L481.7 259.8L483.8 261.3L485.4 263.2L487.5 265.0L490.4 265.4L492.8 264.7L494.2 266.9L493.2 269.3L492.2 271.7L490.0 273.2L487.7 274.5L485.2 275.1L483.3 276.8L480.9 278.2L478.6 279.2L476.4 280.5L473.9 279.7L471.8 278.1L469.6 277.0L468.7 274.6L466.0 274.0L463.6 272.7L461.2 273.7L458.7 272.9L460.2 270.8L461.3 268.5L459.9 266.3L460.0 263.6L460.3 261.1L461.6 258.7L462.8 256.3L465.0 254.5L467.1 252.5L468.8 250.2Z",
    "सोलुखुम्बु": "M481.8 213.6L481.5 211.0L482.2 208.5L483.0 206.2L485.0 204.5L485.4 202.0L487.8 201.2L488.9 203.6L491.5 203.6L493.0 201.5L495.5 200.8L498.1 201.2L499.7 203.2L499.1 205.7L501.2 207.1L503.6 208.2L506.2 208.2L508.5 209.2L510.8 210.4L512.6 212.3L514.9 213.5L516.3 215.7L515.5 218.1L516.2 220.6L517.1 223.1L518.3 225.4L516.8 227.5L516.5 230.1L517.5 232.4L517.5 235.1L516.8 237.5L516.1 239.9L514.6 242.0L514.6 244.6L515.3 247.0L514.0 249.3L514.1 252.0L513.9 254.6L512.5 256.7L509.9 257.3L507.2 257.4L504.6 257.0L502.6 258.7L500.1 259.7L497.5 260.6L494.9 260.7L494.0 263.0L492.1 265.2L489.4 265.2L486.5 265.0L485.0 262.5L483.1 260.5L481.0 258.9L479.0 256.8L477.1 254.9L475.2 253.1L473.8 250.9L471.3 250.2L470.9 247.7L472.4 245.5L474.9 243.9L476.2 241.5L477.4 239.3L478.4 236.9L480.7 235.6L483.3 235.7L484.7 233.4L485.6 230.9L485.6 228.3L484.6 226.0L484.2 223.5L484.6 220.7L484.6 218.0L483.7 215.5L481.9 213.8Z",
    "धनुषा": "M463.0 301.0L460.6 302.3L458.1 302.0L456.0 300.4L453.6 301.9L454.2 304.5L455.6 306.8L455.2 309.3L454.4 312.0L455.3 314.8L457.2 316.8L458.2 319.2L457.9 321.8L456.1 323.8L454.9 326.1L452.4 325.1L449.9 324.0L447.0 322.6L444.4 322.6L441.8 322.7L440.3 324.8L438.2 326.3L436.1 327.7L433.9 329.2L432.7 327.0L434.1 324.7L436.0 323.1L436.7 320.7L435.6 318.3L436.2 315.7L436.5 312.9L436.8 310.4L437.6 307.9L437.0 305.4L435.7 303.1L436.2 300.6L436.6 297.8L437.2 295.3L437.3 292.7L438.1 290.3L439.6 288.2L441.7 289.9L443.4 292.0L446.1 292.3L448.8 292.3L451.4 292.6L453.6 293.8L456.0 295.0L458.3 296.5L460.4 298.2L462.6 299.6Z",
    "महोत्तरी": "M439.6 286.2L439.6 288.8L437.6 290.3L437.1 293.1L437.0 295.7L436.5 298.3L436.1 301.0L435.8 303.5L437.3 305.6L437.5 308.2L436.6 310.6L436.2 313.2L436.1 316.0L435.6 318.5L436.8 320.9L435.8 323.3L433.8 324.9L432.1 326.8L429.6 326.6L427.4 325.2L424.9 324.2L423.7 321.8L423.6 319.3L423.9 316.6L423.9 313.8L424.0 311.2L422.8 308.8L420.6 307.4L420.5 304.6L421.9 302.1L422.6 299.5L423.9 296.8L424.1 293.9L424.9 291.5L426.5 289.2L427.4 286.9L427.8 284.4L428.3 281.8L430.4 280.3L432.4 282.2L435.0 281.8L437.3 283.0L439.6 286.2Z",
    "सर्लाही": "M430.2 280.4L428.2 282.1L427.8 284.7L427.5 287.2L426.2 289.5L424.8 292.0L424.1 294.9L423.4 297.7L422.3 299.9L421.7 302.5L420.1 305.0L418.2 306.7L416.4 304.7L414.3 306.2L411.8 306.6L409.7 308.0L407.2 309.5L405.1 311.0L403.0 312.4L400.5 311.5L398.3 313.0L395.9 314.2L394.1 312.0L394.4 309.5L395.5 307.2L396.9 304.9L397.9 302.5L399.3 300.3L399.8 297.8L399.4 295.2L398.8 292.4L400.0 290.2L401.8 288.3L403.2 286.3L404.7 284.2L405.8 282.0L408.6 282.1L411.2 281.8L413.9 282.1L416.5 282.2L418.8 280.9L420.8 279.1L423.0 278.0L425.6 278.4L428.0 279.5Z",
    "सिन्धुली": "M430.2 256.2L432.3 257.9L434.8 259.0L437.8 259.7L439.6 261.7L442.1 262.8L442.6 265.4L445.1 266.7L446.9 268.7L449.4 269.5L451.4 271.2L453.8 272.7L456.8 272.7L459.4 273.2L462.0 273.1L464.7 273.2L467.1 274.5L469.0 276.1L471.1 277.7L471.4 280.3L469.3 281.7L468.1 283.9L470.0 285.7L469.7 288.3L471.1 290.5L471.1 293.4L470.5 296.3L468.1 297.2L465.6 297.7L463.8 299.8L461.3 299.0L459.2 297.1L457.1 295.4L454.4 294.3L452.2 292.9L449.6 292.3L447.0 292.4L444.4 292.2L442.1 290.5L441.2 287.8L439.0 284.6L437.0 282.8L434.4 282.3L431.9 281.9L428.6 279.8L426.1 278.6L423.7 277.9L421.3 278.6L419.6 280.5L417.3 282.0L414.8 282.3L412.2 282.2L409.6 281.7L406.9 282.0L407.0 279.4L407.4 276.9L405.8 274.8L405.6 272.3L403.6 270.5L401.5 269.0L401.1 266.5L402.8 264.7L404.8 263.1L407.4 263.2L409.6 264.4L412.1 265.4L415.1 265.1L417.6 265.5L420.2 265.0L421.4 262.6L422.5 260.2L425.2 260.0L427.6 259.2L429.3 257.2Z",
    "रामेछाप": "M470.0 249.7L468.0 251.3L465.9 253.5L463.9 255.2L462.5 257.5L461.2 259.7L460.1 262.0L459.8 264.6L460.5 267.0L461.4 269.3L459.7 271.2L457.3 272.6L455.0 273.5L453.0 271.4L450.3 271.0L448.1 269.5L446.1 267.8L444.1 265.8L442.3 263.8L441.1 261.3L438.4 260.3L436.0 259.1L433.5 258.4L431.2 257.1L429.9 255.0L429.3 252.5L430.5 250.2L431.3 247.8L432.3 245.4L434.9 246.0L437.8 245.7L439.7 244.1L441.9 245.4L442.8 247.8L443.1 250.4L445.3 251.6L447.9 252.0L450.8 251.8L452.4 253.9L454.3 252.1L455.2 249.7L456.5 247.4L458.6 245.3L461.0 244.6L463.5 243.8L465.9 242.8L466.8 240.2L468.4 238.2L469.6 236.0L472.1 235.3L474.1 233.7L474.3 231.2L474.6 228.6L474.7 226.0L476.5 224.2L478.9 225.0L481.2 226.3L483.8 225.7L485.7 227.4L485.7 230.0L484.9 232.6L483.7 235.0L481.1 235.5L478.8 236.5L477.4 238.6L476.4 241.0L475.2 243.5L473.0 245.0L471.1 246.9L470.2 249.4Z",
    "दोलखा": "M481.8 213.6L483.6 215.4L484.8 217.8L484.7 220.3L484.3 222.9L483.7 225.4L481.2 226.3L478.9 225.0L476.5 224.2L474.7 226.0L474.6 228.6L474.3 231.2L474.7 233.6L472.4 235.0L470.0 235.8L468.5 238.0L467.0 240.0L466.1 242.3L464.0 243.8L461.4 244.5L459.0 245.1L457.1 246.9L455.3 248.8L454.4 251.1L453.2 253.4L451.1 251.9L448.5 252.0L445.9 251.7L443.3 251.2L443.1 248.7L442.0 246.3L441.5 243.8L439.3 245.0L436.8 245.6L434.1 245.7L434.3 243.0L436.2 241.2L436.7 238.6L439.1 237.8L439.1 235.1L440.4 232.8L443.0 232.0L445.6 231.7L445.5 229.2L445.6 226.6L444.4 224.3L445.8 222.1L447.2 219.9L448.7 217.9L451.0 216.6L451.7 214.2L451.1 211.4L449.8 209.2L450.1 206.5L450.2 203.9L452.2 202.3L453.5 200.2L455.5 198.4L456.4 195.9L458.0 197.9L459.4 200.2L458.7 203.0L459.5 205.6L459.9 208.1L460.0 210.7L462.3 212.0L464.8 212.0L466.4 214.0L468.9 214.7L471.5 215.3L473.4 217.2L476.0 217.8L478.0 216.1L479.6 214.2Z",
    "भक्तपुर": "M408.4 232.8L408.4 235.4L406.7 237.4L405.7 239.7L403.2 240.8L400.7 241.8L398.9 239.9L396.7 238.5L397.2 236.0L399.5 234.6L401.7 233.0L404.2 233.4L406.9 233.2Z",
    "धादिङ": "M377.6 181.1L378.9 183.4L380.8 185.2L382.6 187.0L384.6 188.7L385.8 191.3L384.5 193.7L383.9 196.2L381.8 197.7L381.4 200.2L379.1 201.1L378.1 203.5L375.6 204.2L373.6 206.0L371.5 207.6L369.0 207.7L370.2 210.1L370.9 212.7L370.3 215.3L370.3 218.1L370.7 220.8L371.3 223.2L370.7 225.7L373.2 226.3L375.4 227.5L377.5 228.8L379.9 229.7L382.5 229.5L385.1 229.3L387.7 229.0L389.6 230.6L387.1 231.7L385.8 234.0L384.0 236.1L381.8 237.5L379.3 236.8L376.5 236.2L374.0 234.9L371.5 234.7L368.7 234.8L366.6 236.1L364.0 236.1L361.5 237.2L358.8 236.5L356.1 236.9L354.3 234.8L352.2 232.8L349.6 232.9L347.1 233.3L345.9 231.0L345.3 228.3L345.5 225.5L347.9 226.4L350.5 226.4L353.0 225.8L352.3 221.9L350.9 219.7L350.0 217.3L350.5 214.8L352.3 212.9L354.1 210.9L355.9 209.2L355.8 206.6L356.8 204.3L357.6 201.8L360.1 200.8L362.7 201.3L364.7 199.7L366.3 197.7L367.1 195.3L367.2 192.8L368.3 190.5L370.3 188.6L372.1 186.7L372.4 184.1L374.2 182.0L376.7 181.1Z",
    "काठमाडौं": "M388.9 228.5L391.0 227.1L393.4 225.7L396.0 225.8L398.5 225.7L401.1 225.8L403.6 225.7L404.5 228.1L406.8 229.4L406.7 232.1L404.3 233.5L401.7 233.0L399.7 234.5L397.5 235.9L395.8 237.9L393.6 236.3L391.4 237.6L390.6 240.2L391.2 242.7L390.2 245.1L387.6 245.2L387.3 242.3L385.0 241.3L386.4 239.1L384.2 237.5L384.8 234.8L386.9 233.3L388.4 231.2L389.2 228.8Z",
    "काभ्रेपलाञ्चोक": "M406.6 229.0L409.2 228.0L411.0 229.9L413.1 231.5L415.7 232.6L418.1 233.9L420.0 235.7L421.0 238.1L423.5 237.7L426.1 237.7L428.8 238.0L431.2 239.3L433.2 240.9L434.2 243.2L432.7 245.2L431.1 247.3L430.5 249.8L428.9 251.8L430.0 254.1L429.6 256.6L428.3 258.9L426.4 260.6L424.1 259.6L422.0 261.0L421.7 263.7L419.5 265.0L416.8 264.4L414.4 265.2L411.8 265.4L409.5 264.3L407.2 263.0L404.8 262.1L402.7 260.6L400.5 259.4L400.7 256.8L401.9 254.6L402.4 252.1L402.3 249.5L400.0 248.1L399.2 245.6L399.8 243.1L401.8 241.4L404.3 240.8L406.2 238.9L407.2 236.2L408.5 234.0L406.7 232.1L406.8 229.4Z",
    "ललितपुर": "M400.6 241.9L399.7 244.4L398.6 246.7L400.9 248.3L402.4 250.9L402.4 253.4L400.8 255.5L400.2 258.1L398.2 259.6L396.1 258.1L393.5 257.4L390.7 256.1L388.6 254.4L387.4 252.1L388.1 249.6L388.5 246.6L390.3 244.8L391.3 242.2L390.7 239.7L391.6 237.2L394.1 236.7L396.4 237.9L398.4 239.4L400.2 241.3Z",
    "नुवाकोट": "M379.0 202.8L380.5 204.8L379.7 207.3L382.2 208.1L383.2 210.6L385.1 212.3L387.7 212.4L390.1 213.2L392.0 211.4L394.5 210.7L396.2 208.8L398.7 207.1L400.1 204.9L402.1 203.1L404.3 204.6L405.9 206.5L406.2 209.2L406.1 211.9L405.3 214.5L405.7 217.0L404.9 219.4L403.5 221.7L403.0 224.4L400.8 225.8L398.2 225.8L395.5 225.8L392.6 225.7L390.6 227.6L388.2 228.8L385.7 229.1L383.1 229.3L380.6 229.8L378.1 229.1L375.9 227.7L373.4 226.8L371.1 225.7L371.4 223.1L370.6 220.5L370.2 217.7L370.3 215.1L370.9 212.4L370.0 209.8L371.4 207.6L373.5 206.1L375.4 204.3L378.0 203.5Z",
    "रसुवा": "M378.7 181.8L381.2 182.3L383.8 181.8L386.3 182.8L388.0 184.8L390.3 185.9L393.1 185.4L395.6 185.9L398.0 186.3L399.8 184.4L401.3 182.4L403.9 181.8L406.4 182.1L409.0 182.8L411.2 184.0L413.8 184.5L414.0 187.0L416.7 186.9L418.4 184.9L418.7 182.4L420.4 180.4L420.6 177.8L422.9 178.8L423.7 181.3L424.2 184.1L424.4 186.9L424.8 189.4L426.4 191.5L428.4 193.3L426.8 195.5L424.1 195.7L421.4 196.7L418.9 197.2L416.8 198.7L414.6 197.0L412.0 196.7L409.6 196.2L407.1 197.2L406.4 199.7L404.3 201.6L402.1 203.1L400.1 204.9L398.7 207.1L396.6 208.7L394.5 210.7L392.0 211.4L390.1 213.2L387.7 212.4L385.1 212.3L383.2 210.6L382.4 208.2L379.9 207.5L380.5 204.8L379.0 202.8L380.4 200.7L381.3 198.3L383.3 196.5L384.5 194.2L385.6 191.9L385.0 189.4L383.3 187.2L381.2 185.5L379.3 183.9Z",
    "सिन्धुपाल्चोक": "M402.4 202.9L404.6 201.4L406.4 199.5L407.3 197.1L409.9 196.1L412.5 196.9L415.0 197.4L417.5 198.0L419.9 197.1L422.4 196.1L424.9 195.6L427.6 195.0L429.6 193.2L431.8 194.6L433.2 196.9L433.9 199.4L435.9 201.0L436.0 203.7L436.9 206.0L439.1 208.2L440.9 210.0L440.5 212.6L439.4 214.9L441.7 216.3L444.0 217.4L446.7 217.9L446.9 220.5L445.6 222.8L445.0 225.3L445.9 227.8L446.4 230.3L444.0 231.5L441.5 231.8L439.7 233.9L438.9 236.4L436.8 238.3L436.6 240.9L434.6 242.4L432.7 240.5L430.5 238.8L428.1 238.1L425.5 237.6L422.8 238.6L420.5 237.1L419.2 234.9L417.1 233.5L415.0 231.9L412.4 231.3L410.7 229.3L408.3 228.4L405.8 228.4L404.0 226.6L403.1 224.2L403.3 221.3L404.9 219.3L405.7 216.7L405.2 214.1L406.0 211.5L406.2 209.0L405.7 206.3L403.8 204.3Z",
    "बारा": "M366.4 263.4L369.1 263.5L371.6 264.0L374.2 263.3L376.6 264.0L377.4 266.5L379.1 268.6L380.7 270.8L383.2 272.2L385.7 273.3L388.6 273.4L389.4 276.1L388.6 278.7L387.6 281.1L386.0 283.2L384.1 285.2L384.4 287.7L384.6 290.2L383.4 292.5L382.4 295.2L382.5 298.1L382.8 300.7L382.5 303.2L380.5 304.9L377.7 304.9L375.3 306.3L372.6 306.3L373.6 304.0L371.2 303.1L369.3 301.4L367.8 299.0L366.0 297.3L363.4 296.8L360.8 295.7L362.6 293.6L363.7 291.3L363.2 288.7L364.9 286.4L366.0 284.0L366.1 281.4L366.8 277.7L367.3 275.1L367.7 272.6L367.3 269.9L366.5 267.5L365.9 265.0Z",
    "पर्सा": "M349.2 257.5L351.7 257.2L354.6 257.3L356.5 259.0L358.9 260.2L361.5 261.4L363.8 262.9L366.3 263.3L365.9 265.9L366.8 268.4L367.8 270.8L367.4 273.6L367.3 276.1L366.1 280.3L366.6 282.7L365.5 285.1L364.0 287.2L362.7 289.6L363.5 292.4L361.9 294.4L359.3 295.1L358.2 292.8L355.7 293.4L353.1 292.6L350.3 292.8L347.7 291.6L345.1 290.6L343.6 288.5L345.2 286.5L345.8 283.9L346.4 281.3L346.3 278.7L346.7 276.2L346.1 273.5L344.7 270.8L343.5 268.4L342.1 265.9L339.5 265.5L336.8 264.7L334.2 264.2L331.6 263.9L333.6 262.0L335.6 260.2L336.5 257.6L337.8 255.2L340.4 256.0L342.8 256.7L345.1 258.0L347.6 257.7Z",
    "रौतहट": "M389.4 275.1L392.1 274.7L394.7 275.4L397.0 276.2L399.2 277.5L401.9 278.1L403.7 280.1L406.5 279.8L405.6 282.4L404.3 284.7L402.6 286.6L401.0 288.8L399.9 291.0L399.2 293.6L399.6 296.2L399.7 299.1L398.7 301.5L397.2 303.5L396.3 306.0L394.9 308.4L395.0 311.0L394.2 313.4L392.0 314.6L389.1 314.5L386.2 314.2L384.0 312.7L383.0 310.3L383.9 308.0L384.0 305.1L382.0 303.4L382.8 300.7L382.5 298.1L382.3 295.5L383.6 293.4L385.0 291.1L384.4 288.5L384.3 285.7L386.0 283.2L387.6 281.1L388.6 278.7L389.3 276.3Z",
    "चितवन": "M345.5 225.5L345.1 228.1L346.3 230.3L346.2 232.9L348.7 232.9L351.3 232.4L353.5 233.9L354.5 236.3L352.7 238.2L350.1 238.8L349.7 241.3L350.0 244.2L348.6 246.4L346.3 247.8L346.3 250.6L347.1 253.3L347.3 256.0L345.4 258.1L342.8 256.7L340.4 256.0L337.8 255.2L336.5 257.6L335.9 260.1L333.9 261.8L331.8 263.4L329.1 263.4L326.5 262.9L324.0 262.5L321.4 262.6L318.8 261.7L316.3 260.7L315.7 257.8L313.9 255.9L311.5 256.9L310.8 254.4L308.2 253.8L306.8 251.6L304.5 250.6L302.9 252.5L300.8 254.2L299.8 256.6L297.5 257.6L295.0 256.8L292.3 257.1L291.6 254.0L293.2 251.7L290.8 251.0L290.2 248.3L292.8 248.4L295.9 248.5L299.4 248.3L302.5 248.0L305.0 246.6L306.9 243.9L309.1 241.9L311.4 240.3L314.3 239.0L316.6 238.0L318.9 236.7L321.1 235.2L323.4 236.3L326.1 235.6L327.5 233.5L328.3 231.1L330.7 230.0L328.7 228.4L327.7 226.1L330.2 225.0L332.7 225.1L334.9 223.8L337.1 222.5L339.1 220.4L341.6 220.3L343.7 221.8L344.8 224.3Z",
    "मकवानपुर": "M383.6 236.9L385.6 238.5L384.9 241.1L387.3 242.3L386.8 244.8L389.3 245.6L387.8 247.7L387.6 250.2L387.9 252.9L388.9 255.3L391.4 256.2L393.7 257.5L396.3 258.2L398.4 259.7L400.9 260.2L403.2 261.1L404.8 263.1L402.8 264.6L401.1 266.5L401.5 269.0L403.6 270.5L405.6 272.3L405.8 274.8L407.4 276.9L405.3 278.5L402.7 278.4L400.0 277.7L397.5 276.3L395.1 275.4L392.7 274.6L389.8 274.8L387.5 273.1L384.7 273.1L382.4 271.9L380.4 270.1L378.7 267.7L377.0 265.8L375.9 263.5L373.2 263.7L370.7 264.1L368.2 263.7L365.7 263.6L363.4 262.6L360.8 261.0L358.4 259.5L355.9 258.9L353.7 257.3L350.9 256.9L348.2 257.0L347.0 254.7L346.9 251.9L346.2 249.0L346.9 246.5L349.4 245.5L350.4 242.8L349.1 240.5L351.4 239.2L353.4 237.5L356.1 236.9L358.8 236.5L361.1 237.8L362.4 235.6L365.2 236.3L367.6 235.6L370.2 235.0L372.8 234.4L375.3 235.0L377.8 236.4L380.1 237.7L382.5 237.1Z",
    "गोरखा": "M332.2 148.1L334.6 147.4L337.1 147.4L339.5 148.2L342.1 148.2L343.8 150.1L345.2 152.3L347.5 153.5L347.3 156.1L349.4 157.7L352.0 158.4L354.6 159.3L357.1 160.7L359.6 161.3L361.9 160.4L364.7 159.9L367.2 160.6L369.0 158.4L370.8 156.2L372.6 154.4L374.7 152.8L377.3 152.8L379.7 153.7L381.3 155.8L383.6 157.1L383.0 159.7L383.7 162.3L383.4 164.8L381.8 166.7L380.8 169.1L378.2 169.9L377.0 172.1L378.1 174.4L379.1 176.9L378.2 179.6L376.0 181.1L373.5 182.5L372.3 184.7L371.6 187.3L369.7 189.2L367.9 191.0L367.6 193.8L366.9 196.4L366.4 198.9L364.2 200.4L361.6 201.1L359.0 200.5L357.3 202.6L356.4 205.0L355.9 207.5L355.2 210.0L353.4 211.9L351.3 213.4L350.1 215.8L350.1 218.3L351.3 220.6L352.9 223.3L353.2 225.9L350.5 226.4L348.0 226.5L345.5 225.5L344.6 222.9L342.4 221.0L339.9 220.4L337.6 221.8L335.9 219.6L335.0 217.2L332.5 216.1L330.3 214.8L327.6 214.1L327.4 211.6L329.4 209.8L330.3 206.9L332.1 204.9L333.3 202.6L335.9 201.5L337.7 199.3L339.6 197.7L341.3 195.6L343.1 193.6L342.9 190.8L344.0 188.4L343.9 185.9L344.9 183.6L346.0 181.3L346.2 178.7L345.1 176.3L343.5 174.1L341.6 172.5L339.4 170.6L337.8 168.6L337.8 165.9L336.9 163.4L336.4 160.6L335.9 157.9L334.9 155.6L333.9 153.2L332.5 150.9L332.2 148.1Z",
    "कास्की": "M316.4 170.4L314.6 172.4L313.7 174.8L312.0 176.8L312.0 179.8L311.2 182.4L310.3 184.7L311.4 187.1L311.9 189.6L311.5 192.1L311.9 194.7L312.4 197.2L312.3 199.8L310.7 201.9L308.0 202.0L305.3 201.9L302.7 201.7L300.5 202.8L298.3 201.5L296.1 200.3L294.7 198.1L292.1 198.1L290.2 196.2L288.4 194.2L285.9 193.5L283.7 192.1L281.1 190.8L282.8 189.0L280.4 187.6L278.5 185.5L277.8 183.0L276.5 180.8L275.4 178.5L273.7 176.7L276.3 176.3L276.4 173.7L277.4 171.2L279.3 169.5L280.6 167.2L282.9 165.7L282.1 163.2L281.7 160.7L283.9 159.4L286.5 158.3L288.9 159.1L291.8 159.5L294.5 159.9L297.0 160.8L299.1 162.4L301.3 163.8L303.6 164.8L306.2 164.9L307.8 166.9L310.0 168.5L312.3 169.7L314.9 169.7Z",
    "लमजुङ": "M337.8 169.1L339.6 171.0L341.9 172.5L343.6 174.4L345.3 176.5L346.4 178.8L345.8 181.4L344.8 183.7L343.9 186.2L343.9 188.9L343.0 191.5L342.8 194.1L341.2 196.1L339.4 197.9L337.3 199.5L335.5 201.7L332.9 202.9L331.7 205.1L330.1 203.0L328.1 201.1L326.1 199.5L323.1 199.3L320.6 199.4L318.5 200.9L316.3 202.2L313.8 203.3L312.7 200.8L312.8 198.2L312.0 195.7L310.2 193.8L311.6 191.6L311.7 188.9L310.6 186.5L310.6 183.7L311.4 181.4L312.0 176.8L313.7 174.8L314.6 172.4L316.4 170.4L318.6 169.1L320.7 170.5L323.2 170.9L325.7 171.4L326.9 169.0L328.7 167.2L330.7 169.1L332.2 171.1L334.7 170.5L337.5 169.4Z",
    "स्याङ्जा": "M281.1 190.8L283.2 192.1L285.4 193.5L287.9 193.8L289.9 195.7L291.1 197.9L293.6 198.2L296.1 199.0L294.9 201.2L292.6 202.4L292.8 205.2L295.2 205.9L297.4 207.5L295.9 209.7L294.2 211.8L293.7 214.5L294.3 217.0L292.4 219.0L290.6 220.8L288.2 219.9L285.7 219.9L283.0 220.6L280.6 219.8L278.9 217.8L276.4 218.1L274.1 216.9L271.7 216.2L270.1 218.3L267.9 216.9L265.5 215.8L262.9 215.8L260.4 215.8L257.8 216.4L255.2 215.7L256.3 213.2L258.2 211.5L260.4 213.0L262.8 212.0L265.3 211.6L266.7 209.4L269.2 210.0L271.4 208.8L273.5 207.5L274.8 205.2L275.6 202.4L274.4 200.2L275.6 197.9L277.6 196.0L278.5 193.5L280.9 192.6Z",
    "तनहुँ": "M296.1 200.3L298.3 201.5L300.5 202.8L302.7 201.7L305.3 201.9L308.0 202.0L310.6 201.9L313.0 202.9L315.5 202.3L317.8 201.3L319.9 199.8L322.3 199.1L325.0 199.2L327.3 200.3L329.3 202.0L330.8 204.1L330.4 206.7L329.7 209.4L327.8 211.2L327.1 213.7L329.6 214.5L331.9 215.9L334.0 217.2L336.0 218.8L336.8 221.2L336.5 223.8L334.2 225.2L331.4 224.9L328.8 225.0L327.6 227.2L329.7 228.7L328.5 231.0L326.1 230.1L323.9 228.6L322.3 230.8L319.7 230.7L319.2 228.2L318.2 225.8L316.8 223.6L314.3 223.4L311.6 223.0L309.2 222.7L306.6 222.6L304.1 222.2L301.9 220.8L300.0 222.4L297.6 221.8L294.9 221.1L292.2 220.8L293.3 218.4L294.0 215.7L294.1 213.1L294.9 210.8L296.8 208.9L295.7 206.4L293.0 206.3L293.2 203.8L294.6 201.4Z",
    "मनाङ": "M312.2 135.1L314.7 134.9L317.1 136.1L319.4 137.2L322.0 137.8L324.6 137.7L325.4 140.1L328.1 140.9L328.6 143.5L329.5 146.0L331.5 147.5L332.1 150.2L334.1 151.7L334.5 154.2L335.9 157.0L336.2 159.7L336.6 162.3L337.4 165.1L337.9 167.6L337.0 170.0L334.4 170.6L331.7 170.5L330.2 168.2L327.9 167.4L326.7 169.9L324.8 171.6L322.1 171.1L319.7 169.9L317.1 169.5L314.6 169.8L311.9 169.4L309.8 167.8L307.5 166.6L305.5 164.9L302.9 164.8L300.8 163.3L298.5 162.1L296.1 160.8L293.9 159.4L291.4 159.5L288.7 159.0L286.3 157.9L285.2 155.7L283.5 153.7L281.3 152.4L282.5 149.9L284.9 149.0L287.3 147.8L288.5 145.5L290.8 144.3L291.4 141.6L293.9 140.5L296.2 142.4L298.6 141.5L300.0 139.3L302.2 137.8L303.4 135.5L306.0 136.0L308.5 135.5L310.9 134.6Z",
    "कपिलवस्तु": "M212.9 227.3L215.4 227.7L218.2 227.5L221.1 227.1L223.3 225.3L225.9 224.3L228.5 224.2L231.3 225.2L233.6 226.6L235.9 228.0L237.6 230.5L238.1 233.4L238.8 235.9L238.6 238.5L239.0 241.5L238.3 244.3L237.4 246.7L238.5 249.1L238.9 252.1L238.6 255.1L238.9 257.6L236.4 256.5L234.0 255.5L231.0 255.8L228.2 255.9L225.6 256.2L222.4 255.7L219.9 255.2L217.8 253.7L216.0 251.8L213.3 252.2L210.7 252.1L207.9 252.2L205.2 252.1L202.5 251.7L202.8 249.1L203.1 246.6L203.3 243.9L202.5 241.3L201.6 238.7L200.9 235.9L200.4 233.4L199.7 230.9L202.0 229.6L204.4 228.6L206.8 229.6L209.8 229.4L212.4 228.2Z",
    "नवलपुर": "M298.0 221.9L300.6 221.9L303.3 222.0L305.8 222.9L308.4 222.8L311.0 222.7L313.5 223.0L316.0 223.8L318.4 225.2L318.6 227.7L319.5 230.2L322.0 231.0L323.4 228.7L325.7 229.7L327.5 231.6L327.6 234.3L325.1 236.1L322.6 235.7L320.1 235.6L317.2 237.7L314.3 239.0L311.4 240.3L309.1 241.9L306.9 243.9L305.1 246.1L303.2 247.9L300.3 248.1L297.4 248.6L294.5 248.4L290.1 248.4L287.2 246.4L286.1 244.0L285.6 240.4L283.1 239.2L280.4 237.6L277.9 237.1L275.2 236.8L275.9 234.3L278.5 233.5L281.4 233.7L284.0 233.1L286.8 232.4L289.3 232.5L291.8 231.5L294.4 230.9L295.7 228.3L297.1 225.9L297.5 223.4Z",
    "परासी": "M292.4 248.4L289.8 249.1L292.3 249.9L292.1 252.4L291.5 255.1L289.1 256.9L286.4 257.6L286.6 260.3L288.9 261.5L287.6 263.9L284.9 264.2L282.8 262.7L280.2 261.3L277.9 260.2L275.3 259.0L273.0 257.7L270.8 256.5L267.7 254.8L266.6 252.5L265.6 250.1L265.5 247.3L265.5 244.5L265.7 241.8L266.9 239.4L267.7 237.0L270.3 236.1L272.9 236.5L275.5 236.5L278.5 237.1L281.5 238.4L284.1 239.2L284.8 242.9L286.5 245.0L288.3 247.1L292.4 248.4Z",
    "रुपन्देही": "M237.2 228.0L239.9 227.6L242.0 229.5L244.7 229.7L247.2 230.4L249.4 232.3L251.9 231.9L254.8 232.6L257.7 232.9L260.4 233.1L263.3 234.0L265.9 234.8L268.4 233.4L270.5 234.9L267.9 235.6L267.3 238.3L266.2 241.0L265.3 243.5L265.9 246.3L265.6 249.0L266.0 251.6L267.4 254.2L263.9 254.5L261.3 254.4L258.5 254.2L255.1 253.9L252.4 253.8L251.3 256.3L251.7 258.8L250.6 261.1L249.4 263.4L247.5 265.6L245.0 266.0L242.4 264.5L242.0 262.0L239.8 260.0L238.9 257.6L238.6 255.1L238.6 252.4L238.9 249.7L237.4 247.1L238.2 244.7L239.1 242.1L238.5 239.5L238.7 237.0L238.4 234.5L237.8 231.9L237.4 229.4Z",
    "अर्घाखाँची": "M225.8 200.4L227.3 202.4L228.5 204.7L231.1 205.0L233.7 204.7L236.2 203.7L238.3 205.6L239.4 208.0L240.4 210.5L242.4 212.2L243.2 214.6L244.8 216.6L244.9 219.4L245.5 222.0L243.5 223.8L241.0 224.2L241.0 226.9L238.3 227.7L235.1 228.1L233.4 226.1L230.8 225.1L227.9 223.9L225.2 224.2L223.1 225.7L220.6 227.2L217.8 227.6L215.0 227.6L212.3 227.1L209.7 227.3L207.0 226.9L204.7 225.8L204.7 223.2L207.1 221.9L207.9 219.4L209.8 217.8L212.4 217.8L215.0 217.7L217.1 216.1L219.7 215.8L222.4 216.1L222.7 213.2L220.8 211.4L218.4 210.3L220.0 208.1L219.8 205.4L221.1 202.9L223.1 200.7L225.6 201.0Z",
    "गुल्मी": "M225.8 200.4L225.4 197.9L224.5 195.2L224.4 192.5L225.9 190.5L228.2 189.6L230.7 188.8L233.1 187.8L235.7 187.4L237.7 189.1L239.4 191.2L241.2 193.0L243.5 194.0L246.0 194.1L248.7 193.7L249.8 196.0L252.2 195.3L252.4 197.8L254.8 199.4L257.3 200.3L259.8 199.3L261.8 201.0L263.1 203.2L263.7 205.8L265.4 207.7L266.6 210.0L264.9 211.9L262.3 212.3L259.9 212.7L257.5 211.9L255.8 213.8L253.5 215.1L251.1 214.4L247.9 213.9L246.6 216.4L244.2 216.2L244.2 213.6L242.2 211.9L240.2 210.0L239.3 207.5L237.9 205.1L235.7 203.4L233.3 204.9L230.7 205.3L227.9 204.6L227.1 202.1Z",
    "पाल्पा": "M244.8 216.2L247.5 215.9L249.4 213.7L251.6 215.3L254.3 215.4L256.9 216.2L259.4 215.8L261.9 216.2L264.2 215.1L266.5 216.5L268.6 217.7L271.0 216.8L273.8 217.0L276.3 218.0L278.9 217.8L280.6 219.8L283.0 220.6L285.6 220.1L288.2 219.9L290.6 220.8L293.2 220.7L295.6 221.7L297.6 223.7L296.9 226.3L295.5 228.8L294.1 230.9L291.4 231.7L288.9 232.2L286.3 232.4L283.8 233.5L280.9 233.5L277.7 233.6L275.5 235.0L273.5 236.7L271.1 235.7L270.0 233.5L267.2 234.1L264.4 234.7L261.8 233.5L259.0 233.1L256.4 232.8L253.8 232.1L251.3 231.6L248.6 231.3L246.4 229.7L243.4 229.3L241.6 227.3L239.6 225.2L242.3 224.3L244.4 222.7L246.4 220.5L244.8 218.5Z",
    "बागलुङ": "M213.2 170.0L213.6 167.5L215.5 165.8L215.7 163.2L218.6 163.6L220.9 162.7L219.0 160.8L219.1 158.3L221.5 157.7L224.1 157.6L226.5 158.1L228.9 156.9L229.7 159.3L230.2 161.8L229.7 164.2L231.5 166.2L232.6 168.4L235.2 168.5L237.6 167.4L240.2 167.7L242.5 168.8L244.0 170.9L242.6 173.1L244.0 175.3L242.9 177.5L244.1 179.8L246.7 179.3L249.4 179.5L252.0 180.1L254.2 181.3L256.6 182.7L259.3 183.0L261.7 184.1L264.2 183.6L266.4 184.9L267.1 187.5L268.9 189.3L271.1 190.5L271.3 193.1L269.6 195.0L269.1 197.4L268.1 199.9L266.4 201.8L264.2 203.0L262.2 201.3L260.2 199.8L257.6 200.4L255.2 199.6L253.0 198.5L252.5 195.8L249.9 196.1L248.8 193.9L246.2 194.2L243.7 193.9L241.2 193.0L239.4 191.2L237.8 189.1L235.8 187.6L233.3 187.7L231.0 188.8L229.2 187.0L227.8 184.9L225.9 183.2L223.4 182.5L221.4 180.5L218.8 179.8L217.9 177.3L215.9 175.8L215.5 173.2L213.6 171.5Z",
    "म्याग्दी": "M258.0 143.7L260.6 144.2L263.0 145.2L263.1 147.9L261.9 150.3L261.5 152.8L262.4 155.2L263.8 157.4L264.3 160.1L266.8 160.8L269.3 161.4L271.9 161.4L272.6 158.9L274.2 156.8L275.9 154.9L276.8 152.4L279.3 152.1L281.9 152.7L284.1 154.4L285.7 156.5L284.8 159.0L282.3 160.2L281.6 162.7L283.2 164.7L281.3 166.5L279.7 168.6L277.7 170.4L276.9 172.9L276.5 175.4L273.9 176.4L272.1 178.2L271.1 180.6L268.9 179.1L266.6 177.8L264.2 178.7L264.1 181.5L266.0 183.2L263.5 183.5L261.0 183.6L258.6 182.8L256.0 182.6L253.6 181.4L251.3 180.3L248.9 179.1L246.1 179.6L243.5 179.4L243.4 176.9L243.2 174.3L244.2 171.9L243.0 169.6L240.8 168.3L238.6 166.8L236.4 168.2L233.7 168.4L231.7 166.8L230.1 164.7L229.7 162.2L229.8 159.5L230.3 156.8L230.9 154.4L232.4 152.3L232.5 149.4L234.2 147.4L236.7 148.1L239.2 147.6L241.3 149.2L243.8 148.7L246.4 148.2L249.0 148.1L250.7 146.1L253.3 145.6L255.8 144.7Z",
    "पर्वत": "M266.6 184.9L265.6 182.6L264.0 180.6L265.0 178.3L267.5 177.8L269.2 179.7L271.7 179.5L272.7 176.9L275.0 178.2L276.3 180.5L277.5 182.8L278.5 185.2L279.7 187.4L282.1 188.1L281.4 190.5L280.6 193.0L278.2 194.0L277.1 196.5L275.1 198.3L275.2 200.8L274.2 203.1L274.1 205.7L273.1 208.0L270.5 208.8L268.1 209.3L265.9 208.1L263.7 206.7L264.4 204.1L266.1 202.3L267.5 200.2L269.1 198.2L269.5 195.8L270.8 193.6L271.7 191.2L269.5 189.7L267.4 188.3L266.8 185.8Z",
    "मुस्ताङ": "M270.6 111.0L271.4 108.6L273.5 106.9L275.6 105.4L278.3 105.6L280.7 105.0L280.9 102.3L282.8 100.6L285.4 100.0L287.8 99.1L290.5 99.1L292.9 98.3L295.4 99.2L296.6 101.4L299.0 100.7L301.3 102.0L304.0 102.1L304.1 104.8L306.5 105.9L309.1 105.9L310.4 108.0L308.2 109.3L308.2 111.8L308.7 114.3L310.8 115.8L310.2 118.5L309.8 120.9L312.3 121.6L314.2 123.2L313.7 125.8L313.4 128.4L312.6 130.9L312.0 133.5L309.7 134.5L307.8 136.4L305.3 135.7L302.6 136.3L301.9 138.7L299.5 139.9L297.8 142.1L295.2 141.2L292.9 140.2L291.6 142.4L290.2 144.6L288.2 146.1L286.7 148.4L284.3 148.9L281.9 150.3L280.0 151.9L277.5 152.2L275.9 154.3L274.4 156.4L273.1 158.6L272.1 160.9L269.4 161.3L266.8 160.8L264.3 160.1L263.8 157.4L262.4 155.2L261.5 152.8L261.9 150.3L263.1 147.9L263.0 145.2L260.6 144.2L258.0 143.7L257.6 141.0L259.0 138.8L259.1 136.1L260.8 134.2L262.5 132.2L264.0 130.2L265.5 128.0L267.5 126.3L267.4 123.7L267.9 121.1L268.2 118.4L270.2 116.7L272.2 115.1L271.2 112.8Z",
    "दाङ": "M149.0 196.5L149.5 194.1L150.7 191.6L152.7 189.6L155.1 188.4L157.6 188.7L160.3 188.9L163.1 189.2L165.7 189.7L168.4 189.1L170.9 189.1L171.9 191.7L174.5 193.0L176.8 193.9L178.2 196.2L179.9 198.4L182.4 197.8L185.1 197.6L187.9 197.7L189.5 199.7L191.6 201.3L193.8 203.0L195.9 204.5L198.5 205.5L201.0 205.9L199.3 208.3L201.8 209.6L203.6 211.7L203.8 214.3L205.5 216.4L206.5 218.9L206.7 221.4L204.7 223.2L204.7 225.8L207.0 226.9L209.7 227.3L212.3 227.1L210.4 229.1L208.0 229.8L205.5 228.6L202.8 228.5L200.4 230.0L200.2 232.9L197.7 233.9L195.2 234.4L192.2 235.1L189.3 235.9L186.6 236.0L183.9 236.6L181.1 236.7L178.6 235.4L176.3 233.6L174.6 231.2L172.4 230.0L169.8 228.3L167.4 226.3L165.1 224.8L162.9 222.8L160.4 221.7L157.9 221.5L155.5 219.6L153.8 217.7L153.3 214.6L155.9 214.1L158.5 213.3L160.9 213.7L162.2 211.3L162.0 208.3L160.9 206.0L158.3 205.1L157.2 202.7L154.7 201.7L151.8 200.6L150.6 198.2Z",
    "प्युठान": "M218.7 179.6L221.1 180.4L223.2 182.4L225.7 183.0L227.6 184.8L229.1 186.9L228.2 189.6L225.9 190.5L223.2 191.1L225.0 193.3L224.4 196.0L226.0 198.5L225.6 201.0L223.1 200.7L221.2 202.6L219.8 205.4L220.0 207.9L218.4 210.0L220.8 211.4L222.7 213.2L222.9 216.2L220.3 215.9L217.7 215.6L215.9 217.7L213.3 217.7L210.2 217.9L207.9 219.4L206.2 217.5L204.9 215.4L204.7 212.8L202.7 210.8L200.4 209.5L199.9 207.0L197.8 205.2L195.2 204.2L193.3 202.4L192.8 199.9L193.3 197.3L194.3 195.0L196.7 193.9L199.1 193.1L202.4 193.1L204.3 194.8L207.4 194.3L208.9 192.1L210.8 190.3L212.3 187.8L213.7 185.5L215.3 183.5L216.5 181.0L218.7 179.6Z",
    "रोल्पा": "M178.6 165.6L181.2 166.3L183.7 165.2L186.0 163.6L188.1 165.4L190.6 166.9L193.4 167.2L196.0 168.1L198.6 167.2L201.2 166.7L203.8 167.8L206.3 168.2L208.9 169.4L211.7 169.9L213.6 171.5L215.5 173.2L215.9 175.8L217.9 177.3L217.1 180.1L216.2 182.8L214.4 184.8L213.2 187.2L210.8 188.5L209.6 191.0L208.8 193.4L206.2 194.8L203.6 194.3L201.5 192.5L198.8 193.8L196.0 194.2L193.6 195.4L192.5 197.8L192.7 200.7L189.9 200.1L189.0 197.7L186.4 198.2L183.8 199.0L181.0 199.2L178.9 197.5L177.4 195.2L177.2 192.4L179.0 190.0L177.8 187.8L176.4 185.2L175.5 182.5L175.9 179.7L175.4 177.1L173.8 174.8L175.8 173.2L176.8 170.8L178.1 168.3L178.6 165.6Z",
    "पूर्वी रुकुम": "M187.3 163.4L188.8 161.1L190.8 159.5L188.6 158.3L186.2 157.4L183.7 156.1L181.2 155.0L183.2 153.4L185.8 154.6L188.3 155.6L190.6 154.2L192.5 152.3L192.6 149.7L190.7 147.7L189.4 145.5L191.4 144.0L193.3 142.2L194.1 139.4L195.3 137.2L197.6 138.4L200.4 138.2L202.8 139.0L204.1 141.5L206.6 140.9L209.1 140.1L211.6 141.2L214.0 140.4L216.6 140.4L219.3 141.2L221.8 142.3L224.3 143.2L226.8 144.2L229.1 145.4L230.2 147.7L232.5 149.4L232.4 151.9L230.8 154.1L230.3 156.8L227.9 157.5L225.4 157.4L222.8 157.9L220.1 157.7L218.6 159.9L220.6 161.8L220.0 164.6L217.4 163.0L215.6 164.9L213.7 166.7L214.9 169.0L212.5 169.9L209.8 169.9L207.5 168.6L204.3 168.0L202.1 166.7L199.4 167.3L197.0 168.1L194.2 167.8L191.7 167.1L189.2 166.2L187.4 164.3Z",
    "पश्चिम रुकुम": "M190.4 127.1L192.8 127.9L195.6 127.7L197.2 129.6L198.4 132.3L200.2 134.6L199.5 137.2L197.1 138.3L194.4 138.3L193.3 140.6L192.5 143.0L190.6 144.7L189.7 147.1L192.4 147.6L193.1 150.2L192.2 152.6L190.2 154.7L187.6 155.6L185.0 154.3L182.2 153.7L183.7 156.1L186.2 157.4L188.6 158.3L190.8 159.5L189.0 161.3L187.0 162.8L184.6 163.6L182.8 165.6L179.9 166.1L177.5 165.4L175.6 163.4L173.9 161.5L171.5 160.3L169.0 160.1L166.1 159.7L163.7 158.6L161.9 156.7L162.5 154.2L164.3 152.4L166.0 150.4L168.2 151.8L169.0 149.4L169.1 146.7L169.6 144.2L172.2 144.3L174.5 143.4L175.9 140.9L177.9 139.3L180.2 138.0L182.7 137.3L184.7 135.6L185.1 132.8L185.8 130.4L187.4 128.4L189.6 127.2Z",
    "सल्यान": "M161.6 157.7L164.0 158.8L166.6 159.8L169.3 160.1L172.8 160.7L175.0 162.1L176.0 164.6L178.6 165.5L178.3 168.1L176.9 170.4L175.7 172.8L173.8 174.5L175.3 176.5L176.1 179.1L174.8 181.7L175.7 184.2L177.2 186.3L178.5 188.9L177.4 191.7L176.3 194.2L174.0 192.5L171.5 191.4L170.7 189.0L168.0 189.2L165.3 189.7L162.7 189.4L159.9 189.2L157.4 188.6L154.7 188.6L152.3 189.6L150.4 191.8L149.5 194.2L148.7 196.6L146.7 195.1L144.7 193.6L142.3 192.1L140.6 190.2L138.1 189.7L136.6 187.5L133.9 186.2L131.2 184.7L129.2 183.1L129.9 180.3L130.9 177.9L133.5 177.3L136.0 178.1L138.3 179.3L139.3 181.7L141.6 182.8L143.8 181.4L146.0 180.2L146.2 177.6L145.7 175.1L145.2 172.6L147.5 171.4L149.2 169.3L149.7 166.7L148.9 164.3L147.7 161.9L148.4 159.3L149.7 157.1L152.0 156.1L153.9 158.0L156.4 157.9L159.1 158.5L161.6 157.7Z",
    "डोल्पा": "M209.0 68.2L211.6 68.6L213.9 67.2L216.6 67.3L217.7 69.6L220.5 70.0L223.0 70.7L224.8 72.7L226.8 74.4L229.4 74.4L232.0 73.7L233.5 75.8L236.0 75.0L238.0 76.8L240.4 77.6L242.6 78.9L240.6 80.4L241.5 82.8L243.8 84.0L246.3 83.9L247.2 86.5L248.8 88.6L250.6 90.5L252.8 91.9L252.3 94.4L253.5 96.6L254.6 98.9L255.2 101.3L257.6 102.5L259.2 104.5L260.0 107.3L262.0 108.9L264.3 110.2L266.8 110.9L268.8 112.7L270.8 111.2L272.0 113.5L270.7 115.7L268.7 117.2L268.6 119.9L267.8 122.3L267.5 124.8L267.2 127.4L265.0 129.1L263.2 130.9L261.8 133.0L260.1 135.0L259.2 137.5L257.7 139.5L257.9 142.0L256.5 144.3L254.0 145.4L251.5 146.0L249.4 147.5L246.9 148.1L244.1 148.6L241.6 149.3L239.5 147.9L236.8 148.3L234.3 147.4L231.7 147.6L229.5 146.4L227.9 143.9L225.0 143.4L222.5 142.7L219.6 141.5L217.4 140.3L214.8 140.0L212.3 141.2L210.0 140.1L207.4 140.7L204.8 141.6L203.0 139.4L200.4 138.2L200.1 135.6L199.1 133.1L197.5 130.8L196.6 128.2L193.8 128.1L191.1 127.4L189.2 125.7L186.7 124.9L184.1 124.7L182.2 126.4L179.5 126.1L177.2 124.9L177.8 122.3L178.0 119.7L178.7 117.2L179.0 114.5L180.9 113.0L183.7 112.4L186.3 112.6L188.8 112.2L190.9 110.6L189.0 108.8L187.7 106.4L188.3 104.0L189.6 101.8L191.5 100.0L190.6 97.6L189.6 95.1L189.1 92.5L191.2 90.8L194.1 90.6L195.0 93.0L197.5 92.3L199.4 90.5L201.3 88.8L201.9 86.1L202.2 83.5L204.9 82.8L206.8 80.9L208.4 79.0L207.8 76.4L207.0 74.0L208.6 71.8L209.0 68.7Z",
    "हुम्ला": "M103.6 11.8L105.6 9.9L103.9 8.0L106.3 7.2L108.7 8.5L110.7 10.0L113.2 10.8L114.7 8.7L115.5 6.2L117.9 7.2L119.8 5.3L122.4 5.5L125.0 6.4L127.4 7.5L129.3 9.2L131.9 9.6L134.4 10.0L137.0 10.3L139.3 11.6L141.7 12.6L144.1 11.9L145.8 13.7L148.4 13.9L151.1 13.5L153.4 12.1L155.9 13.0L156.7 15.4L156.5 17.9L156.1 20.5L156.1 23.0L158.0 24.9L160.2 26.1L161.4 28.3L161.4 31.0L161.2 33.7L160.6 36.3L163.3 36.4L166.0 35.7L168.4 36.6L170.1 38.7L172.7 38.3L174.4 40.1L177.1 39.9L179.0 41.8L181.1 43.4L183.2 45.0L184.6 47.1L182.8 48.9L181.8 51.2L181.8 53.9L181.2 56.5L179.1 58.2L178.3 60.7L177.6 63.3L178.2 65.9L176.0 67.4L173.8 66.2L171.2 66.4L168.7 67.7L166.1 67.5L165.4 70.1L162.9 70.7L160.3 71.0L157.7 71.9L155.6 70.6L155.0 68.1L153.4 66.1L152.5 63.7L150.0 64.0L148.2 66.2L146.0 68.0L143.8 69.3L141.3 70.1L138.9 71.6L137.6 73.8L135.1 73.9L132.5 73.4L130.5 75.1L128.0 74.3L126.3 72.4L125.8 69.8L126.5 66.9L127.8 64.7L128.1 62.1L128.8 59.4L129.8 56.9L131.8 55.4L132.9 52.8L133.1 50.2L130.7 49.5L128.0 49.3L125.9 47.8L123.4 46.9L120.8 46.9L118.4 47.6L115.8 47.8L113.3 48.2L112.0 50.4L109.6 51.2L108.1 49.0L107.6 46.4L108.9 44.1L107.9 41.8L105.5 40.9L102.9 40.6L100.5 41.2L98.4 39.7L95.9 39.1L94.5 36.9L95.4 34.5L94.8 31.8L93.0 29.8L95.4 28.9L98.0 29.3L99.7 27.4L101.7 25.8L103.3 23.8L103.1 21.1L104.6 19.0L105.1 16.5L103.3 14.6L103.6 11.8Z",
    "जुम्ला": "M189.3 91.5L188.5 93.9L190.1 95.9L191.3 98.4L191.1 100.9L189.0 102.3L187.7 104.7L188.1 107.3L189.9 109.3L189.4 111.9L186.8 112.4L184.1 112.5L181.7 112.9L179.6 114.4L178.8 116.8L176.2 117.1L173.8 116.3L171.3 116.8L168.9 115.9L166.5 117.0L164.0 118.4L162.1 120.1L159.8 121.2L158.1 123.5L156.8 125.7L155.2 127.7L152.6 128.2L151.1 125.8L149.4 123.9L149.1 121.1L149.1 118.6L147.1 117.0L144.9 115.4L143.3 113.2L141.1 111.7L141.4 109.2L139.5 107.3L137.5 105.7L137.4 103.1L139.8 101.9L140.9 99.6L142.8 97.8L142.5 95.0L142.6 92.3L142.7 89.7L145.1 88.5L146.7 86.5L149.2 86.8L151.5 85.5L154.0 85.6L155.9 87.3L158.4 87.9L159.3 90.4L161.6 91.8L164.1 91.6L165.6 89.4L168.0 88.8L170.1 87.4L170.3 84.9L172.3 83.3L174.3 84.8L176.8 84.1L177.8 86.5L179.6 88.6L181.7 86.9L183.7 85.2L185.4 87.2L185.8 89.9L188.1 90.8Z",
    "कालिकोट": "M142.7 89.2L142.6 91.9L142.5 94.6L142.8 97.8L140.9 99.6L139.8 101.9L137.5 103.0L137.3 105.5L139.5 107.3L141.3 109.1L141.1 111.7L143.3 113.2L144.6 115.3L146.9 117.0L149.0 118.3L149.2 120.9L148.5 123.3L146.8 125.2L144.9 127.0L142.4 127.8L139.8 127.5L137.3 128.5L135.0 127.5L132.9 125.5L130.6 124.6L128.0 124.3L125.8 122.9L123.2 122.3L120.6 122.4L118.0 122.2L115.7 121.1L115.9 118.3L117.0 115.8L114.5 115.1L112.5 113.2L110.2 111.7L109.6 109.3L110.5 106.7L110.4 104.1L110.9 101.5L112.7 99.5L114.5 97.4L116.6 95.9L119.1 95.1L121.5 96.0L121.9 98.7L124.4 99.1L127.1 98.2L129.4 96.8L130.9 94.7L132.3 92.4L133.5 90.2L133.6 87.6L136.1 87.4L138.6 88.1L141.2 88.7Z",
    "मुगु": "M184.9 46.1L186.9 44.6L189.2 45.7L190.2 48.0L191.9 50.2L193.5 52.1L194.4 54.5L196.9 55.3L199.2 54.2L201.4 55.7L201.9 58.4L199.5 59.4L198.8 61.9L201.4 61.3L203.8 62.1L204.2 64.7L206.9 65.6L208.4 67.6L209.1 70.2L207.6 72.3L207.2 74.8L208.1 77.2L207.6 79.7L206.2 82.0L204.0 83.2L201.9 84.9L201.7 88.0L200.6 90.3L198.3 92.0L195.9 93.4L194.5 91.2L192.0 90.6L189.5 91.4L186.9 90.7L185.3 88.5L185.3 85.9L182.7 86.2L181.0 88.1L178.5 88.3L177.5 85.8L175.2 84.7L172.8 83.5L170.4 84.6L170.2 87.1L168.3 88.8L165.8 89.3L164.2 91.4L161.6 91.8L159.3 90.4L158.4 87.9L155.9 87.3L154.0 85.6L151.5 85.5L149.2 86.8L146.7 86.5L145.1 88.5L142.6 89.1L140.0 88.7L137.6 87.5L135.1 87.8L133.2 86.0L132.0 83.7L132.6 81.0L133.1 78.4L132.2 76.0L132.5 73.4L135.1 73.9L137.6 73.8L138.9 71.6L140.8 69.9L143.4 69.3L145.8 68.1L147.9 66.5L149.2 64.4L151.5 63.1L153.0 65.3L154.7 67.3L155.5 69.7L156.5 72.1L158.8 71.2L161.5 70.8L164.1 70.8L165.2 68.4L167.6 67.4L170.2 67.2L172.6 66.1L175.2 66.9L177.8 66.6L178.1 64.1L178.2 61.4L177.6 58.8L180.0 57.9L180.9 55.5L182.0 53.3L182.1 50.7L183.4 48.4L184.9 46.1Z",
    "बाँके": "M149.0 196.5L150.8 198.5L152.5 201.1L155.0 201.6L157.7 202.8L158.6 205.3L161.1 206.3L162.0 208.9L162.3 211.7L160.5 213.5L157.9 213.3L155.5 214.2L153.3 215.6L150.8 216.4L148.3 216.3L145.8 216.0L144.2 218.0L142.6 220.2L141.0 222.2L138.4 220.8L136.2 219.0L133.6 218.2L131.7 216.5L129.8 214.7L127.9 213.0L126.0 211.3L123.4 210.9L121.0 210.1L118.7 208.6L116.5 207.4L114.4 205.8L112.2 204.6L111.7 202.1L111.0 199.6L112.2 197.2L113.0 194.6L115.2 192.8L117.0 190.8L119.2 189.4L121.2 187.9L123.5 186.7L124.2 184.2L125.8 182.3L128.3 183.4L131.2 184.7L133.4 186.1L135.9 186.9L137.8 189.2L140.6 190.2L142.3 192.1L144.7 193.6L146.7 195.1L148.7 196.6Z",
    "बर्दिया": "M95.3 153.7L97.0 155.6L99.0 157.1L101.3 158.0L103.7 159.3L105.5 161.3L107.0 163.3L109.4 164.6L111.7 166.1L113.6 167.9L115.8 169.3L117.9 170.9L120.0 172.4L121.8 174.3L124.2 175.1L126.1 177.0L128.3 178.2L129.9 180.3L129.2 182.8L126.7 182.4L124.4 184.0L123.7 186.4L121.5 187.8L119.4 189.3L117.1 190.7L115.3 192.7L113.1 194.2L112.4 196.8L111.2 199.0L111.4 201.6L111.3 204.2L109.5 202.4L109.4 199.8L107.4 198.0L106.2 195.8L103.6 195.4L101.7 197.4L99.3 198.3L97.1 196.8L97.7 194.3L96.5 192.0L94.5 190.1L92.8 188.1L91.4 186.0L91.5 183.4L90.4 181.1L88.2 179.5L85.6 179.0L83.0 178.4L80.3 177.9L78.6 175.8L79.8 173.5L81.3 171.3L83.3 169.7L84.9 167.5L86.8 165.5L88.4 163.3L89.7 161.0L91.0 158.9L93.2 157.4L95.2 155.7Z",
    "सुर्खेत": "M81.7 129.1L83.9 130.4L85.8 132.1L88.1 133.3L90.7 134.1L93.3 134.2L95.3 132.6L97.7 133.4L99.5 135.2L102.1 134.9L104.3 133.5L106.7 134.6L108.1 136.8L109.2 139.1L111.0 141.2L112.3 143.3L113.3 145.8L115.7 146.8L115.5 149.4L115.6 152.0L118.0 154.1L120.6 153.8L123.3 153.0L125.9 154.2L128.2 155.5L130.7 156.6L132.7 154.8L133.8 152.4L134.3 149.9L136.7 151.0L138.0 153.4L139.1 155.8L141.8 156.0L144.5 156.4L147.2 156.0L150.2 156.0L149.7 158.5L148.1 160.5L148.1 163.1L149.3 165.5L149.7 168.3L148.7 170.6L146.9 172.4L145.3 174.5L146.8 176.6L146.4 179.1L144.6 180.9L142.5 182.3L140.0 182.2L139.3 179.6L136.8 178.7L134.3 177.7L131.6 177.6L129.2 178.6L126.8 177.5L124.9 175.8L122.4 174.7L120.5 173.0L118.5 171.4L116.3 169.8L114.0 168.5L112.0 166.6L110.0 164.9L107.8 163.5L105.8 161.7L104.2 159.8L102.0 158.6L99.7 157.5L97.4 156.2L95.8 154.1L94.6 151.7L94.0 149.2L92.8 146.9L92.0 144.3L91.6 141.8L90.4 139.6L88.2 141.0L85.6 140.4L84.8 137.6L82.4 138.9L80.1 137.7L77.8 136.5L76.4 134.3L74.6 132.4L74.1 129.9L76.5 129.1L79.1 128.8L81.7 129.1Z",
    "दैलेख": "M142.1 127.9L142.0 130.5L141.4 133.1L139.9 135.2L139.0 137.7L139.3 140.4L140.2 142.8L139.8 145.4L138.1 147.8L135.5 148.2L134.2 150.6L133.9 153.3L132.1 155.2L129.6 156.0L127.2 154.9L125.1 153.5L122.6 153.1L120.2 154.2L117.3 153.4L115.4 151.6L115.7 149.0L116.7 146.7L116.3 144.1L114.8 142.0L113.8 139.5L112.6 137.2L110.7 135.4L109.2 133.4L107.3 131.4L105.7 129.3L104.8 126.9L105.0 124.3L106.6 122.3L108.5 120.4L110.5 118.7L112.8 117.5L115.0 115.9L115.9 118.3L115.6 120.9L118.0 122.2L120.6 122.4L123.2 122.3L125.8 122.9L128.0 124.3L130.6 124.6L132.9 125.5L134.7 127.4L137.1 128.5L139.6 127.6L142.1 127.9Z",
    "जाजरकोट": "M178.3 118.0L177.8 120.5L177.5 123.3L178.3 125.6L180.8 126.6L183.4 125.3L186.2 124.8L188.8 125.6L187.6 128.1L185.9 130.1L185.2 132.6L184.9 135.3L183.2 137.1L180.5 137.6L178.2 139.2L175.9 140.9L174.5 143.4L172.2 144.3L169.6 144.2L169.1 146.7L169.0 149.4L168.6 151.9L166.6 150.3L164.9 152.3L162.6 153.2L162.2 155.7L161.2 158.1L158.6 158.4L156.1 158.1L153.5 157.6L151.4 156.2L148.7 156.1L146.1 156.3L143.3 156.3L140.6 155.9L138.4 154.7L137.5 152.2L135.8 150.1L137.5 148.0L139.2 145.9L141.2 144.2L139.8 142.0L139.0 139.6L139.2 137.0L140.2 134.4L142.0 132.7L142.0 130.1L142.9 127.6L145.3 126.6L147.4 124.9L149.8 124.2L151.0 126.4L152.8 128.2L155.4 127.6L156.7 125.4L158.7 123.3L159.9 120.9L162.3 119.9L164.4 118.2L166.7 117.1L169.0 116.0L171.5 116.9L174.1 116.3L176.5 117.2Z",
    "कैलाली": "M41.4 119.7L43.9 119.7L45.9 121.3L47.5 123.3L49.7 124.3L52.2 125.2L54.7 125.1L56.3 127.1L58.7 127.9L59.9 130.2L62.3 129.4L64.8 128.7L65.6 131.0L68.1 131.1L70.6 131.4L73.1 131.7L75.5 132.9L76.8 135.1L78.9 136.6L80.9 138.3L83.4 138.1L85.5 139.6L87.8 140.9L88.7 138.5L90.9 140.0L91.8 142.5L92.4 145.1L93.2 147.7L94.0 150.1L94.9 152.7L95.5 155.2L93.8 157.1L91.5 158.7L89.9 160.7L88.7 162.9L87.0 164.9L85.5 166.9L83.7 169.3L81.7 170.9L79.9 172.8L78.9 175.3L76.7 176.4L76.2 173.3L73.7 172.5L70.9 172.5L68.2 171.5L66.7 169.4L65.7 167.0L63.6 168.6L61.3 167.0L58.6 165.9L57.2 163.7L55.2 161.8L52.7 161.8L51.4 159.4L49.7 157.2L47.4 155.8L44.8 155.0L43.5 152.7L41.0 151.8L41.5 149.3L40.6 146.7L40.3 143.9L38.3 141.8L37.4 138.9L36.7 136.5L37.0 133.9L38.3 131.6L37.6 128.9L37.3 126.4L39.5 124.9L38.8 122.4L40.0 120.1Z",
    "अछाम": "M85.4 93.6L87.9 94.0L90.0 95.5L92.4 96.4L93.1 98.9L95.2 100.3L97.4 99.0L100.1 99.0L102.1 100.7L104.1 102.4L106.7 102.1L108.9 103.8L110.7 105.5L109.9 108.0L110.2 110.6L110.8 113.1L113.3 113.8L115.4 115.4L113.5 117.3L111.2 118.6L108.9 119.6L107.1 121.5L105.7 123.7L104.8 126.0L105.3 128.5L106.8 130.5L108.6 132.4L109.9 134.7L111.9 136.3L113.4 138.3L114.3 140.6L115.2 143.0L117.0 144.9L115.5 146.9L112.9 147.3L112.4 144.8L112.1 142.3L110.4 140.0L108.3 138.5L108.3 135.9L106.3 134.3L103.6 133.8L101.5 135.2L99.0 134.8L97.3 132.8L94.8 132.9L92.3 133.4L89.7 134.1L87.1 133.1L85.0 131.5L83.3 129.6L84.1 127.2L85.0 124.8L84.3 122.4L83.1 120.2L82.1 117.8L80.2 116.1L79.0 113.9L77.7 111.8L76.3 109.7L78.8 109.5L81.1 108.3L82.2 106.1L81.8 103.2L83.0 101.0L84.2 98.7L84.9 96.1Z",
    "डोटी": "M67.3 88.8L68.9 90.9L71.1 92.6L73.7 91.8L76.3 91.2L78.7 91.9L81.3 91.9L83.8 92.4L85.3 94.5L84.6 97.3L84.0 100.3L82.4 102.3L81.2 104.9L82.5 107.2L80.4 108.6L78.0 109.5L77.7 112.0L79.1 114.2L80.5 116.3L82.2 118.2L83.2 120.5L84.5 122.7L85.1 125.2L84.0 127.4L81.8 128.6L79.1 128.8L76.6 129.0L74.2 129.9L71.9 130.9L69.4 130.8L66.8 131.2L65.4 129.0L63.1 128.0L62.1 130.4L59.7 129.6L58.2 127.5L56.2 126.0L53.8 125.3L51.3 124.8L48.7 124.1L46.8 122.4L45.0 120.6L42.7 119.5L40.2 119.0L40.8 116.6L41.2 114.1L43.5 113.0L45.4 111.2L48.2 110.9L50.5 109.9L52.3 108.0L53.9 106.1L55.8 104.2L54.8 101.8L57.1 100.6L56.2 98.2L56.4 95.7L59.0 95.4L61.6 94.4L63.5 92.8L65.3 91.0L67.1 89.2Z",
    "बझाङ": "M80.8 37.4L82.8 39.2L84.9 40.8L87.4 40.9L89.9 41.3L92.4 40.6L93.8 38.3L96.2 39.3L98.7 39.9L100.9 41.2L103.3 40.4L105.9 41.1L108.2 42.1L108.8 44.7L107.9 47.1L108.0 49.6L110.0 51.3L112.6 51.6L114.9 53.1L115.6 55.8L114.9 58.3L115.4 61.2L113.6 63.0L112.3 65.2L112.3 67.9L110.8 69.9L108.0 71.2L105.6 72.1L105.2 74.7L103.8 77.1L102.3 79.6L100.3 81.2L99.0 83.3L97.4 85.5L96.3 88.0L94.1 89.5L92.2 91.3L89.8 92.3L87.3 92.8L84.7 93.4L82.2 92.3L79.6 91.8L76.9 91.5L74.3 91.2L72.1 92.5L69.5 92.7L68.5 90.4L66.5 88.8L64.7 87.1L62.8 85.4L60.7 83.9L58.2 83.3L55.9 81.6L57.3 79.4L57.7 76.8L58.3 74.4L57.2 72.0L57.3 69.4L59.8 68.5L62.4 68.2L64.4 66.6L66.8 65.4L69.2 64.4L71.6 65.3L73.8 63.7L76.5 63.5L78.5 62.0L78.8 59.4L79.2 56.8L77.0 55.3L77.0 52.8L76.2 50.3L74.5 48.4L75.4 45.9L75.6 43.4L76.7 41.1L78.4 39.2L80.4 37.5Z",
    "बाजुरा": "M111.5 50.7L112.5 48.3L115.0 48.3L117.3 47.2L119.8 47.0L122.4 46.7L125.0 46.3L126.5 48.3L128.8 49.6L131.5 49.4L133.0 51.5L132.7 54.1L130.5 55.2L129.3 57.5L128.8 59.9L128.0 62.3L127.5 65.0L126.5 67.5L125.9 70.2L126.5 72.7L128.3 74.5L130.8 75.2L132.9 77.1L132.9 79.8L132.0 82.2L132.7 84.9L133.6 87.4L133.5 89.9L132.4 92.3L131.0 94.5L129.6 96.6L127.4 98.1L124.8 99.1L122.1 98.9L121.6 96.3L119.1 95.1L116.6 95.9L114.5 97.4L112.7 99.5L110.9 101.5L109.0 103.2L106.7 102.1L104.1 102.4L102.1 100.7L100.1 99.0L97.6 99.1L95.3 100.2L93.1 99.0L92.5 96.5L90.1 95.5L88.0 94.1L89.8 92.3L92.2 91.3L94.1 89.5L96.3 88.0L97.4 85.5L99.0 83.3L100.3 81.2L102.3 79.6L103.7 77.4L105.1 75.1L105.3 72.5L107.7 71.4L110.1 70.3L112.1 68.8L112.6 66.3L111.7 63.5L114.3 63.2L115.1 60.6L115.1 58.1L115.6 55.2L114.7 52.8L112.5 51.6Z",
    "कञ्चनपुर": "M37.3 126.4L37.6 128.9L38.3 131.6L37.0 133.9L36.7 136.5L37.4 138.9L38.0 141.5L40.0 143.5L40.0 146.0L40.7 148.8L40.3 151.3L38.5 153.0L37.4 155.3L37.8 157.8L38.3 160.3L39.1 162.8L36.8 161.5L34.8 159.9L33.6 157.5L31.2 156.6L28.7 157.2L26.4 156.0L24.3 154.4L23.6 151.8L21.4 150.4L19.2 149.1L18.8 146.5L16.1 146.5L13.9 145.1L12.0 143.4L10.2 141.5L8.0 140.2L5.4 140.5L4.5 138.0L3.8 135.6L4.5 133.1L5.6 130.8L6.9 128.4L8.2 126.1L8.8 123.7L9.4 121.1L10.2 118.7L12.3 117.2L14.2 118.9L15.9 120.8L18.3 121.6L21.0 121.4L23.5 121.3L26.0 121.6L28.6 122.0L30.8 123.3L33.2 122.9L35.3 124.4L36.8 126.4Z",
    "डडेलधुरा": "M58.0 95.4L56.1 97.0L57.1 99.4L54.9 100.7L55.2 103.3L54.1 106.0L52.1 107.6L51.4 110.0L48.9 110.6L46.3 111.1L43.9 112.0L42.2 113.9L41.5 116.3L39.0 117.2L40.7 119.2L38.7 120.8L39.3 123.3L38.5 125.7L36.1 126.4L34.9 124.2L32.4 123.4L29.9 122.7L27.3 122.1L24.8 121.5L22.2 121.1L19.6 121.7L17.0 122.1L15.2 120.1L13.7 118.0L11.4 116.9L13.2 115.1L15.7 115.6L18.2 115.6L20.2 114.0L19.2 111.7L18.3 109.3L20.9 109.3L21.5 106.8L22.1 104.4L22.5 101.8L24.3 100.0L26.0 98.1L28.1 96.7L30.5 95.9L32.6 94.3L35.0 93.1L37.6 92.8L40.1 92.8L42.4 91.7L44.8 92.8L47.3 93.5L49.6 92.5L51.2 90.5L53.7 91.6L56.0 92.6L57.8 94.4Z",
    "बैतडी": "M30.3 75.3L32.6 74.2L35.2 73.9L37.4 72.7L39.3 70.8L41.6 69.6L43.8 68.3L46.5 68.5L48.9 68.9L50.5 66.9L53.3 67.0L55.9 66.8L58.3 67.5L57.2 69.7L57.6 72.3L58.3 74.7L57.6 77.1L57.0 79.6L57.6 82.2L59.0 84.3L61.5 84.3L63.2 86.2L65.1 87.8L66.2 90.1L64.1 91.4L63.3 93.9L60.8 95.0L58.3 95.4L56.5 93.5L54.3 92.0L52.1 90.8L49.9 92.2L47.9 93.8L45.4 92.9L43.0 92.3L40.4 92.7L37.8 92.9L35.4 92.4L33.4 94.0L31.1 95.1L28.8 96.1L27.1 98.0L24.8 99.2L22.3 98.9L20.6 96.9L20.3 94.4L18.9 92.2L18.3 89.7L20.0 87.8L21.6 85.8L23.5 84.0L25.7 82.7L25.5 80.1L27.8 78.9L29.5 77.0Z",
    "दार्चुला": "M80.8 37.4L82.0 35.1L80.2 33.3L80.0 30.8L78.7 28.5L77.2 24.7L76.0 22.5L74.6 20.3L72.1 19.3L69.5 19.6L67.6 17.9L65.1 16.7L62.3 15.4L59.3 14.8L58.1 12.3L56.2 10.5L54.3 8.5L52.3 7.0L50.0 5.9L47.9 4.6L45.7 3.4L43.3 2.6L41.1 4.0L39.0 5.8L41.9 5.4L44.4 4.5L46.1 6.6L47.1 8.9L48.8 12.2L50.8 14.0L53.3 14.8L55.4 16.1L56.4 18.6L58.1 20.6L59.8 22.7L61.5 24.7L63.1 26.7L64.4 28.9L64.6 31.4L62.2 32.6L60.2 34.2L58.3 36.0L56.4 37.7L55.7 40.3L53.5 42.0L51.7 43.7L49.9 45.6L47.3 45.4L44.7 45.4L43.0 47.3L42.1 49.8L41.7 52.3L40.8 54.6L38.7 56.1L36.8 57.8L34.3 58.6L31.8 58.7L29.8 60.4L28.5 62.5L27.0 64.8L28.0 67.2L28.9 69.6L30.8 71.3L30.2 73.8L32.7 74.2L35.2 73.9L37.4 72.7L39.3 70.8L41.6 69.6L43.8 68.3L46.5 68.5L48.9 68.9L50.5 66.9L53.3 67.0L55.9 66.8L58.3 67.5L60.7 68.4L63.3 67.6L65.4 66.1L67.9 65.2L70.3 64.4L72.8 64.4L75.2 63.4L77.7 62.7L78.7 60.1L79.3 57.5L77.5 55.7L76.7 53.2L76.3 50.7L74.7 48.6L75.4 45.9L75.6 43.4L76.7 41.1L78.4 39.2L80.4 37.5Z"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/notice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Brand, usage notice and per-download "digital signature" stamp used on every exported file.
__turbopack_context__.s([
    "BRAND",
    ()=>BRAND,
    "NOTICE",
    ()=>NOTICE,
    "makeStamp",
    ()=>makeStamp,
    "wrapChars",
    ()=>wrapChars
]);
const BRAND = "बराल बंशबृक्ष";
const NOTICE = `© ${BRAND} — यो विवरण पारिवारिक तथा व्यक्तिगत प्रयोजनका लागि मात्र हो। अनुमति बिना व्यावसायिक (commercial) प्रयोग, प्रतिलिपि, पुनर्वितरण वा सार्वजनिक प्रकाशन निषेध गरिएको छ।`;
const hex = (b)=>[
        ...new Uint8Array(b)
    ].map((x)=>x.toString(16).padStart(2, "0")).join("");
async function makeStamp(who, userKey, seed) {
    const d = new Date();
    const when = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    let id = "";
    try {
        id = hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${userKey}|${d.toISOString()}|${seed}`))).slice(0, 12).toUpperCase();
    } catch  {
        id = Math.random().toString(16).slice(2, 14).toUpperCase();
    }
    const name = who || "सदस्य";
    return {
        who: name,
        when,
        id,
        line: `डिजिटल हस्ताक्षर: ${name} द्वारा ${when} मा डाउनलोड · दस्तावेज ID ${id}`
    };
}
function wrapChars(text, n) {
    const out = [];
    let cur = "";
    for (const w of text.split(" ")){
        if ((cur + " " + w).trim().length > n && cur) {
            out.push(cur);
            cur = w;
        } else cur = (cur + " " + w).trim();
    }
    if (cur) out.push(cur);
    return out;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/notify.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// After submit_message succeeds, ask the notify-message edge function to e-mail it. Best effort: the message is already
// saved in the in-app inbox, so a mail failure must never show as an error to the sender.
__turbopack_context__.s([
    "mailMessage",
    ()=>mailMessage
]);
function mailMessage(db, result) {
    const id = result?.id;
    if (!id) return;
    db.functions.invoke("notify-message", {
        body: {
            id
        }
    }).catch(()=>{});
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/offline.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Offline support: a copy of the last data the server sent (so the app opens without a connection) and an outbox of
// changes made while offline (sent automatically when the connection returns).
__turbopack_context__.s([
    "applyLocal",
    ()=>applyLocal,
    "clearSnapshot",
    ()=>clearSnapshot,
    "isNetErr",
    ()=>isNetErr,
    "kvDel",
    ()=>kvDel,
    "kvGet",
    ()=>kvGet,
    "kvSet",
    ()=>kvSet,
    "loadOutbox",
    ()=>loadOutbox,
    "loadSnapshot",
    ()=>loadSnapshot,
    "remapIds",
    ()=>remapIds,
    "saveOutbox",
    ()=>saveOutbox,
    "saveSnapshot",
    ()=>saveSnapshot
]);
// ---- tiny IndexedDB key/value store ----
const DB = "vansh-offline";
const ST = "kv";
let dbp = null;
const open = ()=>dbp ??= new Promise((res, rej)=>{
        const r = indexedDB.open(DB, 1);
        r.onupgradeneeded = ()=>r.result.createObjectStore(ST);
        r.onsuccess = ()=>res(r.result);
        r.onerror = ()=>rej(r.error);
    });
async function tx(mode, f) {
    const d = await open();
    return new Promise((res, rej)=>{
        const r = f(d.transaction(ST, mode).objectStore(ST));
        r.onsuccess = ()=>res(r.result);
        r.onerror = ()=>rej(r.error);
    });
}
const kvGet = async (k)=>{
    try {
        return await tx("readonly", (s)=>s.get(k));
    } catch  {
        return undefined;
    }
};
const kvSet = async (k, v)=>{
    try {
        await tx("readwrite", (s)=>s.put(v, k));
    } catch  {
    /* storage unavailable (private window): the app simply works online-only */ }
};
const kvDel = async (k)=>{
    try {
        await tx("readwrite", (s)=>s.delete(k));
    } catch  {
    /* ignore */ }
};
const loadSnapshot = ()=>kvGet("snapshot");
const saveSnapshot = (s)=>kvSet("snapshot", s);
const clearSnapshot = ()=>kvDel("snapshot");
const loadOutbox = async ()=>await kvGet("outbox") ?? [];
const saveOutbox = (o)=>kvSet("outbox", o);
const isNetErr = (msg)=>typeof navigator !== "undefined" && navigator.onLine === false || /failed to fetch|networkerror|network request failed|load failed|fetch failed|timeout|ERR_INTERNET/i.test(msg || "");
// ---- local (optimistic) effect of queued changes ----
const tmpId = ()=>"tmp-" + Math.random().toString(36).slice(2, 10);
const blank = (id, name)=>({
        id,
        name,
        gender: null,
        father_id: null,
        mother_id: null,
        spouse_id: null,
        more_spouse_ids: [],
        is_living: true,
        created_at: new Date().toISOString()
    });
function applyLocal(people, rows, photoUrl) {
    let list = people.map((p)=>({
            ...p
        }));
    const created = [];
    const byId = ()=>Object.fromEntries(list.map((p)=>[
                p.id,
                p
            ]));
    for (const r of rows){
        const pl = {
            ...r.payload || {}
        };
        if (photoUrl && r === rows[0]) pl.photo_url = photoUrl;
        if (r.action === "delete") {
            if (r.person_id) list = list.filter((p)=>p.id !== r.person_id).map((p)=>({
                    ...p,
                    father_id: p.father_id === r.person_id ? null : p.father_id,
                    mother_id: p.mother_id === r.person_id ? null : p.mother_id,
                    spouse_id: p.spouse_id === r.person_id ? null : p.spouse_id
                }));
            continue;
        }
        const FIELDS = [
            "name",
            "gender",
            "father_id",
            "mother_id",
            "spouse_id",
            "is_living",
            "birth_bs",
            "death_bs",
            "phone",
            "address",
            "notes",
            "maiden_name",
            "married_name",
            "birth_place",
            "death_place",
            "education",
            "occupation",
            "marriage_bs",
            "marital_status",
            "organization",
            "documents",
            "highlights",
            "photo_url",
            "facebook",
            "birth_exact",
            "death_exact",
            "marriage_exact",
            "birth_time",
            "divorce_bs",
            "divorce_exact",
            "death_tithi",
            "death_reason"
        ];
        const pick = ()=>Object.fromEntries(Object.entries(pl).filter(([k, v])=>FIELDS.includes(k) && !(k.endsWith("_id") && v === "")).map(([k, v])=>[
                    k,
                    v === "" ? null : v
                ]));
        let target;
        if (r.action === "add") {
            target = {
                ...blank(tmpId(), String(pl.name || "—")),
                ...pick()
            };
            created.push(target.id);
            list.push(target);
        } else {
            const t = byId()[r.person_id || ""];
            if (!t) continue;
            Object.assign(t, pick());
            target = t;
        }
        // spouse typed as a new name: a placeholder person is linked
        const sname = String(pl.spouse_name || "").trim();
        if (sname && !target.spouse_id) {
            const sp = {
                ...blank(tmpId(), sname),
                gender: target.gender === "F" ? "M" : "F",
                spouse_id: target.id
            };
            created.push(sp.id);
            list.push(sp);
            target.spouse_id = sp.id;
        }
        // a parent typed as a new name
        for (const [nk, ik, g] of [
            [
                "father_name",
                "father_id",
                "M"
            ],
            [
                "mother_name",
                "mother_id",
                "F"
            ]
        ]){
            const n = String(pl[nk] || "").trim();
            if (n && !target[ik]) {
                const pp = {
                    ...blank(tmpId(), n),
                    gender: g
                };
                created.push(pp.id);
                list.push(pp);
                target[ik] = pp.id;
            }
        }
        if (target.spouse_id) {
            const sp = byId()[target.spouse_id] ?? list.find((p)=>p.id === target.spouse_id);
            if (sp && !sp.spouse_id) sp.spouse_id = target.id;
        }
    }
    return {
        people: list,
        created
    };
}
function remapIds(rows, map) {
    if (!Object.keys(map).length) return rows;
    return rows.map((r)=>({
            ...r,
            person_id: r.person_id ? map[r.person_id] ?? r.person_id : null,
            payload: Object.fromEntries(Object.entries(r.payload || {}).map(([k, v])=>[
                    k,
                    typeof v === "string" && map[v] ? map[v] : v
                ]))
        }));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/places.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Place names → a rough point on a schematic map of Nepal. Hand-made list: the points are approximate (a town centre, or the
// district's middle), good for "where do we live / come from" bubbles, not for navigation. Free-text addresses are matched by name.
__turbopack_context__.s([
    "ABROAD",
    ()=>ABROAD,
    "PLACES",
    ()=>PLACES,
    "PLACE_BY_KEY",
    ()=>PLACE_BY_KEY,
    "birthPlaces",
    ()=>birthPlaces,
    "displayPlace",
    ()=>displayPlace,
    "heritageEdges",
    ()=>heritageEdges,
    "heritagePoint",
    ()=>heritagePoint,
    "heritageSummary",
    ()=>heritageSummary,
    "historyMoves",
    ()=>historyMoves,
    "inNepal",
    ()=>inNepal,
    "livingPlaces",
    ()=>livingPlaces,
    "moveArcs",
    ()=>moveArcs,
    "moves",
    ()=>moves,
    "nearestDistricts",
    ()=>nearestDistricts,
    "nepalSpots",
    ()=>nepalSpots,
    "norm",
    ()=>norm,
    "originPlaces",
    ()=>originPlaces,
    "permanentPlaces",
    ()=>permanentPlaces,
    "personRoute",
    ()=>personRoute,
    "placeOf",
    ()=>placeOf,
    "searchPlaces",
    ()=>searchPlaces,
    "setCustomPlaces",
    ()=>setCustomPlaces,
    "worldSpots",
    ()=>worldSpots
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$localLevels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/localLevels.ts [app-client] (ecmascript)");
;
const D = (province, name, lat, lon, ...alias)=>({
        key: name,
        name,
        level: "district",
        province,
        lat,
        lon,
        alias: [
            name,
            ...alias
        ]
    });
_c = D;
const C = (name, parent, ...alias)=>({
        key: "नगर:" + name,
        name,
        level: "city",
        parent,
        lat: 0,
        lon: 0,
        alias: [
            name,
            ...alias
        ]
    });
_c1 = C;
const W = (name, lat, lon, ...alias)=>({
        key: "देश:" + name,
        name,
        level: "country",
        lat,
        lon,
        alias: [
            name,
            ...alias
        ]
    });
_c2 = W;
const PLACES = [
    D("कोशी", "ताप्लेजुङ", 27.35, 87.67, "taplejung"),
    D("कोशी", "पाँचथर", 27.13, 87.8, "panchthar"),
    D("कोशी", "इलाम", 26.9, 87.93, "ilam"),
    D("कोशी", "झापा", 26.6, 87.9, "jhapa"),
    D("कोशी", "मोरङ", 26.6, 87.5, "morang", "उर्लाबारी"),
    D("कोशी", "सुनसरी", 26.65, 87.15, "sunsari"),
    D("कोशी", "धनकुटा", 26.98, 87.35, "dhankuta"),
    D("कोशी", "तेह्रथुम", 27.12, 87.55, "terhathum"),
    D("कोशी", "सङ्खुवासभा", 27.4, 87.2, "sankhuwasabha", "खाँदबारी"),
    D("कोशी", "भोजपुर", 27.17, 87.05, "bhojpur"),
    D("कोशी", "खोटाङ", 27.0, 86.85, "khotang"),
    D("कोशी", "ओखलढुङ्गा", 27.3, 86.5, "okhaldhunga", "ओखलढुंगा"),
    D("कोशी", "सोलुखुम्बु", 27.7, 86.7, "solukhumbu"),
    D("कोशी", "उदयपुर", 26.93, 86.7, "udayapur", "गाईघाट"),
    D("मधेश", "सप्तरी", 26.6, 86.75, "saptari", "राजविराज", "rajbiraj"),
    D("मधेश", "सिराहा", 26.65, 86.2, "siraha"),
    D("मधेश", "धनुषा", 26.82, 86.0, "dhanusha"),
    D("मधेश", "महोत्तरी", 26.85, 85.8, "mahottari", "जलेश्वर"),
    D("मधेश", "सर्लाही", 27.0, 85.55, "sarlahi", "मलङ्गवा"),
    D("मधेश", "रौतहट", 26.9, 85.3, "rautahat", "गौर"),
    D("मधेश", "बारा", 27.0, 85.0, "bara", "कलैया"),
    D("मधेश", "पर्सा", 27.0, 84.87, "parsa"),
    D("बागमती", "सिन्धुली", 27.25, 85.97, "sindhuli"),
    D("बागमती", "रामेछाप", 27.33, 86.08, "ramechhap"),
    D("बागमती", "दोलखा", 27.67, 86.17, "dolakha"),
    D("बागमती", "सिन्धुपाल्चोक", 27.9, 85.7, "sindhupalchok"),
    D("बागमती", "काभ्रेपलाञ्चोक", 27.62, 85.55, "kavre", "kavrepalanchok", "काभ्रे", "धुलिखेल", "बनेपा"),
    D("बागमती", "ललितपुर", 27.67, 85.32, "lalitpur", "पाटन"),
    D("बागमती", "भक्तपुर", 27.67, 85.43, "bhaktapur"),
    D("बागमती", "काठमाडौं", 27.71, 85.32, "काठमाडौँ", "काठमाण्डौ", "kathmandu", "ktm"),
    D("बागमती", "नुवाकोट", 27.9, 85.17, "nuwakot", "बिदुर"),
    D("बागमती", "रसुवा", 28.1, 85.3, "rasuwa"),
    D("बागमती", "धादिङ", 27.9, 84.9, "dhading"),
    D("बागमती", "मकवानपुर", 27.43, 85.03, "makwanpur"),
    D("बागमती", "चितवन", 27.68, 84.43, "chitwan"),
    D("गण्डकी", "गोरखा", 28.0, 84.63, "gorkha"),
    D("गण्डकी", "लमजुङ", 28.28, 84.35, "lamjung"),
    D("गण्डकी", "तनहुँ", 27.97, 84.27, "tanahun", "tanahu"),
    D("गण्डकी", "स्याङ्जा", 28.1, 83.87, "syangja", "स्याङजा"),
    D("गण्डकी", "कास्की", 28.3, 84.0, "kaski"),
    D("गण्डकी", "मनाङ", 28.65, 84.0, "manang"),
    D("गण्डकी", "मुस्ताङ", 28.9, 83.9, "mustang"),
    D("गण्डकी", "पर्वत", 28.3, 83.7, "parbat"),
    D("गण्डकी", "म्याग्दी", 28.35, 83.5, "myagdi"),
    D("गण्डकी", "बागलुङ", 28.27, 83.6, "baglung"),
    D("गण्डकी", "नवलपुर", 27.65, 84.1, "nawalpur", "गैँडाकोट"),
    D("लुम्बिनी", "परासी", 27.55, 83.65, "parasi", "नवलपरासी", "nawalparasi"),
    D("लुम्बिनी", "रुपन्देही", 27.5, 83.45, "rupandehi"),
    D("लुम्बिनी", "कपिलवस्तु", 27.55, 83.05, "kapilvastu"),
    D("लुम्बिनी", "पाल्पा", 27.87, 83.55, "palpa"),
    D("लुम्बिनी", "अर्घाखाँची", 27.95, 83.1, "arghakhanchi"),
    D("लुम्बिनी", "गुल्मी", 28.08, 83.28, "gulmi"),
    D("लुम्बिनी", "प्युठान", 28.1, 82.85, "pyuthan"),
    D("लुम्बिनी", "रोल्पा", 28.4, 82.6, "rolpa"),
    D("लुम्बिनी", "पूर्वी रुकुम", 28.65, 82.55, "east rukum"),
    D("लुम्बिनी", "दाङ", 28.1, 82.3, "dang"),
    D("लुम्बिनी", "बाँके", 28.05, 81.62, "banke"),
    D("लुम्बिनी", "बर्दिया", 28.3, 81.35, "bardiya"),
    D("कर्णाली", "पश्चिम रुकुम", 28.6, 82.5, "rukum", "west rukum", "रुकुम"),
    D("कर्णाली", "सल्यान", 28.38, 82.17, "salyan"),
    D("कर्णाली", "सुर्खेत", 28.6, 81.63, "surkhet"),
    D("कर्णाली", "दैलेख", 28.84, 81.71, "dailekh"),
    D("कर्णाली", "जाजरकोट", 28.7, 82.2, "jajarkot"),
    D("कर्णाली", "डोल्पा", 29.0, 82.85, "dolpa"),
    D("कर्णाली", "जुम्ला", 29.27, 82.18, "jumla"),
    D("कर्णाली", "कालिकोट", 29.2, 81.6, "kalikot"),
    D("कर्णाली", "मुगु", 29.55, 82.1, "mugu"),
    D("कर्णाली", "हुम्ला", 29.8, 81.8, "humla"),
    D("सुदूरपश्चिम", "बाजुरा", 29.5, 81.3, "bajura"),
    D("सुदूरपश्चिम", "बझाङ", 29.55, 81.2, "bajhang"),
    D("सुदूरपश्चिम", "अछाम", 29.05, 81.25, "achham", "बारला"),
    D("सुदूरपश्चिम", "डोटी", 29.25, 80.98, "doti"),
    D("सुदूरपश्चिम", "कैलाली", 28.7, 80.95, "kailali"),
    D("सुदूरपश्चिम", "कञ्चनपुर", 28.96, 80.18, "kanchanpur", "कंचनपुर"),
    D("सुदूरपश्चिम", "डडेलधुरा", 29.3, 80.58, "dadeldhura"),
    D("सुदूरपश्चिम", "बैतडी", 29.5, 80.5, "baitadi"),
    D("सुदूरपश्चिम", "दार्चुला", 29.85, 80.55, "darchula"),
    C("पोखरा", "कास्की", "pokhara"),
    C("विराटनगर", "मोरङ", "biratnagar", "बिराटनगर", "biranagar", "birat nagar", "बिरातनगर", "बिराट", "हाटखोला", "hatkhola", "नेताचौक", "netachowk"),
    C("धरान", "सुनसरी", "dharan"),
    C("इटहरी", "सुनसरी", "itahari", "हलगडा", "halgada", "भेटघाट", "झुम्का", "रेडक्रस चोक", "redcross"),
    C("चक्रघट्टी", "सुनसरी", "chakraghatti", "चक्रघट्टि"),
    C("कुरुले तेनुपा", "धनकुटा", "कुरुले तनुपा", "कुरुले", "तेनुपा"),
    C("बेलबारी", "मोरङ", "belbari"),
    C("जनकपुर", "धनुषा", "janakpur", "जनकपुरधाम"),
    C("वीरगञ्ज", "पर्सा", "birgunj", "बीरगंज"),
    C("भरतपुर", "चितवन", "bharatpur"),
    C("हेटौँडा", "मकवानपुर", "hetauda", "हेटौडा"),
    C("बुटवल", "रुपन्देही", "butwal"),
    C("भैरहवा", "रुपन्देही", "bhairahawa", "siddharthanagar"),
    C("नेपालगञ्ज", "बाँके", "nepalgunj", "नेपालगंज"),
    C("धनगढी", "कैलाली", "dhangadhi"),
    C("महेन्द्रनगर", "कञ्चनपुर", "mahendranagar"),
    C("वीरेन्द्रनगर", "सुर्खेत", "birendranagar", "बीरेन्द्रनगर"),
    C("दमक", "झापा", "damak"),
    C("बिर्तामोड", "झापा", "birtamod"),
    C("भद्रपुर", "झापा", "bhadrapur"),
    C("घोराही", "दाङ", "ghorahi"),
    C("तुलसीपुर", "दाङ", "tulsipur"),
    C("दमौली", "तनहुँ", "damauli"),
    C("साँफेबगर", "अछाम", "sanfebagar"),
    C("दिपायल", "डोटी", "dipayal"),
    C("तानसेन", "पाल्पा", "tansen"),
    C("मंगलसेन", "अछाम", "mangalsen"),
    W("अमेरिका", 39, -98, "usa", "united states", "युएसए", "us", "america"),
    W("बेलायत", 54, -2, "uk", "united kingdom", "यूके", "युके", "england", "लन्डन", "london"),
    W("अस्ट्रेलिया", -25, 134, "australia", "अष्ट्रेलिया", "sydney", "melbourne"),
    W("क्यानडा", 56, -106, "canada", "क्यानाडा", "toronto"),
    W("जापान", 36, 138, "japan", "tokyo"),
    W("दक्षिण कोरिया", 36, 128, "korea", "south korea", "कोरिया"),
    W("संयुक्त अरब इमिरेट्स", 24, 54, "uae", "dubai", "दुबई", "abu dhabi"),
    W("कतार", 25.3, 51.2, "qatar", "doha"),
    W("साउदी अरब", 24, 45, "saudi", "saudi arabia", "साउदी"),
    W("कुवेत", 29.3, 47.7, "kuwait"),
    W("मलेसिया", 4, 102, "malaysia"),
    W("भारत", 21, 78, "india", "दिल्ली", "मुम्बई", "delhi", "mumbai"),
    W("जर्मनी", 51, 10, "germany"),
    W("फ्रान्स", 46, 2, "france"),
    W("इटली", 42.8, 12.5, "italy"),
    W("स्पेन", 40, -4, "spain"),
    W("पोर्चुगल", 39.5, -8, "portugal"),
    W("चीन", 35, 103, "china"),
    W("सिङ्गापुर", 1.35, 103.8, "singapore"),
    W("हङकङ", 22.3, 114.2, "hong kong", "hongkong"),
    W("बहराइन", 26, 50.5, "bahrain"),
    W("ओमान", 21, 57, "oman"),
    W("इजरायल", 31, 35, "israel"),
    W("न्युजिल्यान्ड", -41, 174, "new zealand"),
    W("डेनमार्क", 56, 10, "denmark"),
    W("स्वीडेन", 62, 15, "sweden"),
    W("नर्वे", 61, 9, "norway"),
    W("फिनल्यान्ड", 64, 26, "finland"),
    W("रूस", 60, 100, "russia"),
    W("बंगलादेश", 24, 90, "bangladesh"),
    W("थाइल्यान्ड", 15, 101, "thailand"),
    W("तुर्की", 39, 35, "turkey"),
    W("युक्रेन", 49, 32, "ukraine"),
    W("पोल्यान्ड", 52, 19, "poland"),
    W("माल्टा", 35.9, 14.4, "malta"),
    W("साइप्रस", 35, 33, "cyprus"),
    W("मालदिभ्स", 3.2, 73.2, "maldives")
];
const PLACE_BY_KEY = Object.fromEntries(_c4 = PLACES.map(_c3 = (p)=>[
        p.key,
        p
    ]));
_c5 = PLACE_BY_KEY;
// local levels (the official list) join the gazetteer as towns: one that is already listed above keeps its key (stored data stays valid) and gets its own point
const SUFFIX = /\s*(उपमहानगरपालिका|महानगरपालिका|नगरपालिका|गाउँपालिका)\s*$/;
{
    const foldKey = (x)=>x.replace(/[ईऊ]/g, (c)=>c === "ई" ? "इ" : "उ").replace(/ी/g, "ि").replace(/ू/g, "ु").replace(/[ंँ]/g, "").replace(/[शष]/g, "स").replace(/व/g, "ब").replace(/ण/g, "न").replace(/[ञनङ]्/g, "").replace(/\s+/g, " ").trim();
    const baseCount = new Map();
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$localLevels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LOCAL_LEVELS"].forEach(([n])=>{
        const b = foldKey(n.replace(SUFFIX, ""));
        baseCount.set(b, (baseCount.get(b) || 0) + 1);
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$localLevels$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LOCAL_LEVELS"].forEach(([full, kind, dist, lat, lon])=>{
        const base = full.replace(SUFFIX, "").trim();
        const fb = foldKey(base);
        const ex = PLACES.find((q)=>q.level === "city" && !q.local && q.parent === dist && foldKey(q.name) === fb);
        if (ex) {
            ex.local = true;
            ex.pt = {
                lat,
                lon
            };
            ex.kind = kind;
            ex.alias.push(full);
            return;
        }
        const key = "नगर:" + base + ((baseCount.get(fb) || 0) > 1 ? ` (${dist})` : "");
        if (PLACES.some((q)=>q.key === key)) return;
        PLACES.push({
            key,
            name: base,
            level: "city",
            parent: dist,
            lat: 0,
            lon: 0,
            alias: [
                base,
                full
            ],
            local: true,
            pt: {
                lat,
                lon
            },
            kind
        });
    });
}PLACES.forEach((q)=>{
    PLACE_BY_KEY[q.key] = q;
});
// a town takes the point of its district
PLACES.forEach((p)=>{
    if (p.level === "city") {
        const d = PLACE_BY_KEY[p.parent];
        p.lat = d.lat;
        p.lon = d.lon;
        p.province = d.province;
    }
});
const displayPlace = (p)=>p.level === "city" ? PLACE_BY_KEY[p.parent] : p;
const ABROAD = /(अमेरिका|युएसए|\busa\b|\bus\b|बेलायत|यु\.?के|\buk\b|जापान|अष्ट्रेलिया|अस्ट्रेलिया|क्यानडा|क्यानाडा|दुबई|कतार|मलेसिया|कोरिया|भारत|दिल्ली|मुम्बई|बेलायत|जर्मनी|युरोप|सिङ्गापुर|विदेश|abroad|australia|canada|japan|qatar|dubai|korea|india)/i;
const norm = (s)=>s.toLowerCase().replace(/[ंँ]/g, "").replace(/[ईऊ]/g, (c)=>c === "ई" ? "इ" : "उ").replace(/ी/g, "ि").replace(/ू/g, "ु").replace(/[शष]/g, "स").replace(/व/g, "ब").replace(/ण/g, "न").replace(/[ञनङ]्/g, "").replace(/[.,;()\-–/।]/g, " ").replace(/\s+/g, " ").trim();
const ixOf = (all)=>all.flatMap((p)=>p.alias.map((a)=>[
                norm(a),
                p
            ])).sort((a, b)=>b[0].length - a[0].length);
let INDEX = ixOf(PLACES);
_c6 = INDEX;
let CUSTOM = [];
const rebuild = ()=>{
    INDEX = ixOf([
        ...PLACES,
        ...CUSTOM
    ]);
};
function setCustomPlaces(list) {
    CUSTOM.forEach((c)=>delete PLACE_BY_KEY[c.key]);
    CUSTOM = list.filter((c)=>PLACE_BY_KEY[c.parent]?.level === "district").map((c)=>{
        const d = PLACE_BY_KEY[c.parent];
        return {
            key: "स्थान:" + c.name,
            name: c.name,
            level: "city",
            province: d.province,
            parent: c.parent,
            lat: d.lat,
            lon: d.lon,
            alias: [
                c.name,
                ...c.alias
            ]
        };
    });
    CUSTOM.forEach((c)=>PLACE_BY_KEY[c.key] = c);
    rebuild();
}
function placeOf(text) {
    const t = norm(text || "");
    if (!t) return null;
    const padded = ` ${t} `;
    const has = (a, p)=>p.local ? padded.includes(` ${a} `) : t.includes(a);
    const hits = INDEX.filter(([a, p])=>a && has(a, p));
    // a town / local level beats a district: "इटहरी -४, सुनसरी" is इटहरी. A name that several towns share only counts when its district is also written.
    const towns = hits.filter(([, p])=>p.level === "city");
    const byAlias = new Map();
    towns.forEach(([a, p])=>(byAlias.get(a) || byAlias.set(a, []).get(a)).push(p));
    for (const [, list] of byAlias){
        const uniq = [
            ...new Set(list)
        ];
        if (uniq.length === 1) return uniq[0];
        const withDist = uniq.filter((p)=>t.includes(norm(p.parent || "")));
        if (withDist.length === 1) return withDist[0];
    }
    const rest = hits.filter(([, p])=>p.level !== "city"); // an ambiguous town name is not guessed
    if (rest.length) return rest[0][1];
    return ABROAD.test(t) ? "abroad" : null;
}
/** the saved place if there is one, else the old free-text field matched by name */ function resolve(p, kind, pp) {
    const row = pp?.[p.id]?.[kind];
    if (row) {
        if (row.hidden) return "hidden";
        if (row.key && PLACE_BY_KEY[row.key]) return {
            place: PLACE_BY_KEY[row.key]
        };
        if (row.label?.trim()) {
            const r = placeOf(row.label);
            return r === "abroad" ? "abroad" : r ? {
                place: r
            } : "unknown";
        }
    }
    const t = kind === "birth" ? p.birth_place : kind === "residence" ? p.address : null;
    if (!t || !t.trim()) return "empty";
    const r = placeOf(t);
    return r === "abroad" ? "abroad" : r ? {
        place: r
    } : "unknown";
}
const tally = (pool, kind, pp)=>{
    const m = new Map();
    const f = new Map();
    const out = {
        at: [],
        abroad: [],
        unknown: [],
        empty: [],
        hidden: [],
        fine: []
    };
    pool.forEach((p)=>{
        const r = resolve(p, kind, pp);
        if (r === "empty") return void out.empty.push(p.id);
        if (r === "hidden") return void out.hidden.push(p.id);
        if (r === "abroad") return void out.abroad.push(p.id);
        if (r === "unknown") return void out.unknown.push(p.id);
        (f.get(r.place.key) || f.set(r.place.key, {
            place: r.place,
            ids: []
        }).get(r.place.key)).ids.push(p.id);
        const d = displayPlace(r.place);
        (m.get(d.key) || m.set(d.key, {
            place: d,
            ids: []
        }).get(d.key)).ids.push(p.id);
    });
    out.at = [
        ...m.values()
    ].sort((a, b)=>b.ids.length - a.ids.length);
    out.fine = [
        ...f.values()
    ].sort((a, b)=>b.ids.length - a.ids.length);
    return out;
};
const birthPlaces = (pool, pp)=>tally(pool, "birth", pp);
const livingPlaces = (pool, pp)=>tally(pool.filter((p)=>p.is_living !== false), "residence", pp);
const permanentPlaces = (pool, pp)=>tally(pool.filter((p)=>p.is_living !== false), "permanent", pp);
const originPlaces = (pool, pp)=>tally(pool, "origin", pp);
function moves(pool, pp) {
    const m = new Map();
    const nm = (r)=>r === "abroad" ? "विदेश" : typeof r === "object" ? displayPlace(r.place).name : null;
    pool.filter((p)=>p.is_living !== false).forEach((p)=>{
        const an = nm(resolve(p, "birth", pp));
        const bn = nm(resolve(p, "residence", pp));
        if (!an || !bn || an === bn) return;
        const k = an + ">" + bn;
        (m.get(k) || m.set(k, {
            from: an,
            to: bn,
            ids: []
        }).get(k)).ids.push(p.id);
    });
    return [
        ...m.values()
    ].sort((a, b)=>b.ids.length - a.ids.length);
}
function searchPlaces(q, limit = 8) {
    const t = norm(q);
    if (!t) return [];
    const rank = (p)=>{
        const hits = p.alias.map(norm);
        const best = hits.some((a)=>a === t) ? 0 : hits.some((a)=>a.startsWith(t)) ? 1 : hits.some((a)=>a.includes(t)) ? 2 : 9;
        return best * 3 + (p.level === "city" ? 1 : p.level === "country" ? 0 : 0);
    };
    return [
        ...PLACES,
        ...CUSTOM
    ].map((p)=>[
            p,
            rank(p)
        ]).filter(([, r])=>r < 9 * 3).sort((a, b)=>a[1] - b[1]).slice(0, limit).map(([p])=>p);
}
function nearestDistricts(lat, lon, n = 3) {
    const k = Math.cos(28.5 * Math.PI / 180);
    return PLACES.filter((p)=>p.level === "district").map((p)=>[
            p,
            Math.hypot(p.lat - lat, (p.lon - lon) * k)
        ]).sort((a, b)=>a[1] - b[1]).slice(0, n).map(([p])=>p);
}
const stayName = (r)=>{
    const pl = r.key ? PLACE_BY_KEY[r.key] : (()=>{
        const x = placeOf(r.label);
        return x && x !== "abroad" ? x : null;
    })();
    return pl ? displayPlace(pl).name : null;
};
function historyMoves(rows, pp, pool) {
    const live = new Set(pool.map((p)=>p.id));
    const by = new Map();
    rows.filter((r)=>r.k === "residence" && live.has(r.p)).forEach((r)=>(by.get(r.p) || by.set(r.p, []).get(r.p)).push(r));
    const out = [];
    by.forEach((list, id)=>{
        const sorted = [
            ...list
        ].sort((a, b)=>(a.from ?? a.to ?? 0) - (b.from ?? b.to ?? 0));
        for(let i = 1; i < sorted.length; i++){
            const a = stayName(sorted[i - 1]), b = stayName(sorted[i]);
            const yr = sorted[i].from ?? sorted[i - 1].to;
            if (a && b && a !== b && yr) out.push({
                id,
                year: yr,
                from: a,
                to: b
            });
        }
    });
    void pp;
    return out;
}
const worldSpots = (st)=>st.at.filter((s)=>s.place.level === "country");
const nepalSpots = (st)=>st.at.filter((s)=>s.place.level !== "country");
function moveArcs(pool, pp) {
    const m = new Map();
    pool.filter((p)=>p.is_living !== false).forEach((p)=>{
        const a = resolve(p, "birth", pp), b = resolve(p, "residence", pp);
        if (typeof a !== "object" || typeof b !== "object") return;
        const f = displayPlace(a.place), t = displayPlace(b.place);
        if (f.key === t.key) return;
        const k = f.key + ">" + t.key;
        (m.get(k) || m.set(k, {
            from: f,
            to: t,
            ids: []
        }).get(k)).ids.push(p.id);
    });
    return [
        ...m.values()
    ].sort((x, y)=>y.ids.length - x.ids.length);
}
function heritagePoint(h) {
    const pl = h.key ? PLACE_BY_KEY[h.key] : undefined;
    if (pl) return {
        lat: pl.lat,
        lon: pl.lon
    };
    return h.lat != null && h.lon != null ? {
        lat: h.lat,
        lon: h.lon
    } : null;
}
const inNepal = (pt)=>pt.lat > 26.3 && pt.lat < 30.5 && pt.lon > 80 && pt.lon < 88.3;
function heritageEdges(items) {
    const by = new Map(items.map((h)=>[
            h.id,
            h
        ]));
    const out = [];
    items.forEach((h, i)=>{
        const par = (h.parent && h.parent !== h.id ? by.get(h.parent) : undefined) ?? (i > 0 ? items[i - 1] : undefined);
        if (par) out.push({
            from: par,
            to: h
        });
    });
    return out;
}
const rowName = (r)=>{
    const pl = r.key ? PLACE_BY_KEY[r.key] : undefined;
    if (pl) return pl.name;
    return (r.label || "").split(",").map((x)=>x.trim()).filter(Boolean).pop() || "?";
};
function personRoute(rows) {
    const birth = rows.filter((r)=>r.k === "birth");
    const past = rows.filter((r)=>r.k === "residence" && !r.cur).sort((a, b)=>(a.to ?? 0) - (b.to ?? 0));
    const home = rows.filter((r)=>(r.k === "permanent" || r.k === "residence") && r.cur);
    // the permanent home is the end of the journey; a different current (temporary) place comes last
    const perm = home.filter((r)=>r.k === "permanent"), cur = home.filter((r)=>r.k === "residence");
    const chain = [
        ...birth,
        ...past,
        ...perm,
        ...cur
    ];
    const out = [];
    chain.forEach((r)=>{
        const g0 = r.key ? null : placeOf(r.label || rowName(r));
        const k0 = r.key ?? (g0 && g0 !== "abroad" ? g0.key : null);
        const nm = k0 && PLACE_BY_KEY[k0] ? PLACE_BY_KEY[k0].name : rowName(r);
        const last = out[out.length - 1];
        if (last && last.name === nm) return;
        const years = r.k === "birth" ? null : r.cur ? r.from ? `${r.from} देखि` : "हाल" : r.from || r.to ? `${r.from ?? "?"} – ${r.to ?? "?"}` : null;
        const gps = r.lat != null && r.lon != null;
        const key = k0;
        out.push({
            id: `r${out.length}`,
            seq: out.length,
            name: nm,
            key: gps ? null : key,
            lat: gps ? r.lat : null,
            lon: gps ? r.lon : null,
            era: years,
            note: r.k === "birth" ? "जन्मस्थान" : r.k === "permanent" ? "स्थायी ठेगाना" : r.cur ? "हालको ठेगाना" : null,
            parent: null
        });
    });
    return out;
}
function heritageSummary(items) {
    if (!items.length) return "";
    const edges = heritageEdges(items);
    const kids = new Map();
    const hasParent = new Set();
    edges.forEach((e)=>{
        kids.set(e.from.id, [
            ...kids.get(e.from.id) || [],
            e.to
        ]);
        hasParent.add(e.to.id);
    });
    const seen = new Set();
    const fmt = (h)=>{
        if (seen.has(h.id)) return h.name;
        seen.add(h.id);
        const k = kids.get(h.id) || [];
        return k.length === 0 ? h.name : k.length === 1 ? `${h.name} → ${fmt(k[0])}` : `${h.name} → (${k.map(fmt).join(" · ")})`;
    };
    return items.filter((h)=>!hasParent.has(h.id)).map(fmt).join("  |  ");
}
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "D");
__turbopack_context__.k.register(_c1, "C");
__turbopack_context__.k.register(_c2, "W");
__turbopack_context__.k.register(_c3, "PLACE_BY_KEY$Object.fromEntries$PLACES.map");
__turbopack_context__.k.register(_c4, "PLACE_BY_KEY$Object.fromEntries");
__turbopack_context__.k.register(_c5, "PLACE_BY_KEY");
__turbopack_context__.k.register(_c6, "INDEX");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/poster.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "Poster" chart: the printable family chart. Cream paper, one coloured rounded card per person (colour = generation),
// photo or default male/female figure, a heart between spouses with the children's bracket hanging from it,
// a big title and a generation legend. Used for chart pages in PDF and for the JPG / SVG downloads.
__turbopack_context__.s([
    "PGEN",
    ()=>PGEN,
    "POSTER_BG",
    ()=>POSTER_BG,
    "POSTER_PAD",
    ()=>POSTER_PAD,
    "bestLayout",
    ()=>bestLayout,
    "genName",
    ()=>genName,
    "posterSvg",
    ()=>posterSvg,
    "svgSize",
    ()=>svgSize
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/layout.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/exporters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/notice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
;
;
const F = 'font-family="Noto Sans Devanagari,sans-serif"';
const esc = (s)=>s.replace(/[&<>"']/g, (c)=>({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
const cut = (s, n = 13)=>Array.from(s).length > n ? Array.from(s).slice(0, n - 1).join("") + "…" : s;
const ORD = [
    "पहिलो",
    "दोस्रो",
    "तेस्रो",
    "चौथो",
    "पाँचौं",
    "छैटौं",
    "सातौं",
    "आठौं",
    "नवौं",
    "दसौं",
    "एघारौं",
    "बाह्रौं",
    "तेह्रौं",
    "चौधौं",
    "पन्ध्रौं"
];
const genName = (i)=>`${ORD[i] ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(i + 1) + "औं"} पुस्ता`;
const POSTER_BG = "#FBF4EE";
const LINE = "#BBA999";
const PGEN = [
    "#E57A6B",
    "#2FB58A",
    "#6A5FE0",
    "#F06BA8",
    "#D9A62E",
    "#7DB83A",
    "#17B6C9",
    "#E8467C",
    "#EE6A24",
    "#B65AD6"
];
function face(p, i, cx, cy, r, col, can, photos) {
    const k = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["avKey"])(p);
    const clip = `<clipPath id="pf${i}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>`;
    const ring = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="1.5"/>`;
    if (!can(p.id)) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#E9DFD6"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="15" ${F}>🔒</text>`;
    if (photos[p.id]) return clip + `<image href="${photos[p.id]}" x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#pf${i})"/>` + ring;
    // the site default avatar, exactly what the chart shows (male when gender is unknown)
    if (photos["__" + k]) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#F1E8DF"/>${clip}<g clip-path="url(#pf${i})"><use href="#site${k}" x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}"/></g>` + ring;
    const w = 2 * r, h = k === "F" ? w * 1.37 : w * 1.42;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#F1E8DF"/>${clip}<g clip-path="url(#pf${i})"><use href="#av${k}" x="${cx - r}" y="${cy - r}" width="${w}" height="${h}"/></g>` + ring;
}
function posterSvg(layout, can, nm, photos = {}, o = {}) {
    const { cards, lines, hearts, W, H, dims } = layout;
    const { cw, ch } = dims;
    const PAD = 36;
    const TOP = o.bare ? o.banner ? 40 : 0 : 96;
    const off = o.genOffset ?? 0;
    const maxD = Math.max(0, ...cards.map((c)=>c.d));
    const legCols = Math.max(1, Math.min(5, Math.floor((W + 2 * PAD) / 190)));
    const legRows = Math.ceil((maxD + 1) / legCols);
    const legH = 20 + legRows * 26;
    const noteLines = o.bare || !o.stamp ? [] : [
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wrapChars"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"], Math.max(40, Math.floor((W + 2 * PAD) / 6.6))),
        o.stamp.line
    ];
    const footH = o.bare ? 0 : 20 + noteLines.length * 16;
    const TW = W + 2 * PAD;
    const TH = TOP + H + PAD + legH + footH + (o.bare ? 0 : 10);
    const lineSvg = lines.map((l)=>`<path d="${l.d}" fill="none" stroke="${LINE}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"${l.m ? ' stroke-dasharray="5 5"' : ""}/>`).join("");
    const heartSvg = hearts.map((h)=>`<path transform="translate(${h.x} ${h.y + 1})" d="M0 5.5C-9 -1 -5.5 -7 -2.4 -6.2C-1.1 -5.9 0 -4.8 0 -4.8C0 -4.8 1.1 -5.9 2.4 -6.2C5.5 -7 9 -1 0 5.5Z" fill="#B58F8F"/>`).join("");
    const cardSvg = cards.map(({ p, x, y, d }, i)=>{
        const col = PGEN[(d + off) % PGEN.length];
        const full = can(p.id) ? nm(p) : "";
        const parts = full.trim().split(/\s+/);
        const l1 = can(p.id) ? parts[0] || "" : "गोप्य";
        const l2 = parts.length > 1 ? parts.slice(1).join(" ") : "";
        const life = can(p.id) ? ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs) || "") + (p.is_living ? "" : " – " + ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.death_bs) || "?")) : "";
        const tx = x + 52;
        const chip = o.chips?.[p.id];
        return (chip ? `<rect x="${x + cw / 2 - 38}" y="${y + ch + 5}" width="76" height="19" rx="9.5" fill="${col}"/><text x="${x + cw / 2}" y="${y + ch + 19}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff" ${F}>${esc(chip)}</text>` : "") + `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="17" fill="#fff" stroke="${col}" stroke-width="2.6"/>` + face(p, i, x + 28, y + ch / 2, 17.5, col, can, photos) + `<text x="${tx}" y="${y + (life ? 23 : 28)}" font-size="14" font-weight="700" fill="#2B2420" ${F}>${esc(cut(l1))}</text>` + (l2 ? `<text x="${tx}" y="${y + (life ? 39 : 45)}" font-size="13.5" font-weight="500" fill="#4B413A" ${F}>${esc(cut(l2))}</text>` : "") + (life ? `<text x="${tx}" y="${y + 53}" font-size="10.5" fill="#8C7D72" ${F}>${esc(life)}</text>` : "");
    }).join("");
    const legY = TOP + H + PAD * 0.5;
    const legend = `<g>` + Array.from({
        length: maxD + 1
    }, (_, g)=>{
        const col = g % legCols, row = Math.floor(g / legCols);
        const lx = PAD + col * ((TW - 2 * PAD) / legCols), ly = legY + 18 + row * 26;
        return `<rect x="${lx}" y="${ly - 12}" width="14" height="14" rx="4" fill="${PGEN[(g + off) % PGEN.length]}"/><text x="${lx + 22}" y="${ly}" font-size="14" fill="#4B413A" ${F}>${genName(g + off)}</text>`;
    }).join("") + `</g>`;
    const banner = o.banner ? `<rect x="${PAD}" y="6" width="${Math.min(TW - 2 * PAD, 40 + Array.from(o.banner).length * 11)}" height="26" rx="13" fill="#E6F1F1"/><text x="${PAD + 14}" y="24" font-size="14" font-weight="600" fill="#1F6F78" ${F}>${esc(o.banner)}</text>` : "";
    const title = o.bare || !o.title ? "" : `<text x="${PAD}" y="62" font-size="40" fill="#2B2420" ${F}>${esc(o.title[0])}<tspan font-weight="800">${esc(o.title[1])}</tspan></text><text x="${PAD}" y="86" font-size="13" fill="#8C7D72" ${F}>${esc(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"])}</text>`;
    const fy = TOP + H + PAD + legH + 6;
    const foot = noteLines.length ? `<line x1="${PAD}" y1="${fy - 10}" x2="${TW - PAD}" y2="${fy - 10}" stroke="#E2D6CB"/>` + noteLines.map((t, i)=>`<text x="${PAD}" y="${fy + 8 + i * 16}" font-size="11" fill="#7A6C62" ${F}>${esc(t)}</text>`).join("") : "";
    const meta = o.stamp ? `<metadata>${esc(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"] + " | " + o.stamp.line + " | " + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"])}</metadata>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" viewBox="0 0 ${TW} ${TH}">${meta}` + `<defs>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["symbol"])("avM")}${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["symbol"])("avF")}${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["siteSymbols"])(photos)}</defs><rect width="${TW}" height="${TH}" fill="${POSTER_BG}"/>${title}${banner}` + `<g transform="translate(${PAD} ${TOP})">${lineSvg}${heartSvg}${cardSvg}</g>` + `<g transform="translate(0 0)">${legend}</g>${foot}</svg>`;
}
function svgSize(svg) {
    const m = svg.match(/width="([\d.]+)" height="([\d.]+)"/);
    return {
        w: m ? +m[1] : 1000,
        h: m ? +m[2] : 700
    };
}
const POSTER_PAD = 36;
function bestLayout(g, boxW, boxH) {
    const fit = (l)=>Math.min(boxW / (l.W + 2 * POSTER_PAD), boxH / (l.H + 46 + 120));
    let best = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeLayout"])(g, new Set(), __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["POSTER_DIMS"]);
    for (const deep of [
        false,
        true
    ])for (const k of [
        8,
        6,
        4,
        3,
        2
    ]){
        const l = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeLayout"])(g, new Set(), {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["POSTER_DIMS"],
            stack: k,
            deep
        });
        if (fit(l) > fit(best) * 1.04) best = l;
    }
    return best;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/posterPlan.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Splits a big tree into poster pages of at most ~`limit` people. A page shows a branch from its root down as far as the
// limit allows; people at the bottom who still have descendants become the roots of further pages ("cuts").
__turbopack_context__.s([
    "planPosterPages",
    ()=>planPosterPages
]);
/** a branch with at most this many people is never given a page of its own */ const MERGE = 12;
function planPosterPages(g, limit = 40) {
    const pages = [];
    const withSpouses = (ids)=>{
        const s = new Set(ids);
        for (const id of [
            ...s
        ])for (const sp of g.spousesOf(g.byId[id]))if (g.byId[sp]) s.add(sp);
        return s;
    };
    /** people at depth <= L below root, by level */ const levels = (rootId)=>{
        const lv = [
            [
                rootId
            ]
        ];
        const seen = new Set([
            rootId
        ]);
        for(;;){
            const next = [];
            for (const id of lv[lv.length - 1])for (const sp of [
                g.byId[id],
                ...g.spousesOf(g.byId[id]).map((x)=>g.byId[x])
            ])if (sp) {
                for (const k of g.kidsOf(sp).sort(g.byBirth))if (!seen.has(k.id)) {
                    seen.add(k.id);
                    next.push(k.id);
                }
            }
            if (!next.length) break;
            lv.push(next);
        }
        return lv;
    };
    const plan = (rootId, from, depth)=>{
        const page = {
            idx: pages.length,
            root: rootId,
            ids: [],
            cuts: {},
            from,
            depth
        };
        pages.push(page);
        const lv = levels(rootId);
        let L = lv.length - 1;
        const count = (l)=>withSpouses(lv.slice(0, l + 1).flat()).size;
        // a row wider than ~11 cards gets unreadably small; groups of 4+ childless siblings hang vertically, so they do not count
        const wide = (l)=>{
            const groups = new Map();
            for (const id of lv[l]){
                const p = g.byId[id];
                const key = p.father_id || p.mother_id || id;
                (groups.get(key) ?? groups.set(key, []).get(key)).push(id);
            }
            const hasKids = (id)=>[
                    g.byId[id],
                    ...g.spousesOf(g.byId[id]).map((x)=>g.byId[x])
                ].some((q)=>q && g.kidsOf(q).length);
            let n = 0;
            for (const ids of groups.values())if (!(ids.length >= 4 && ids.every((id)=>!hasKids(id)))) n += withSpouses(ids).size;
            return n > 11;
        };
        while(L > 1 && (count(L) > limit || wide(L)))L--;
        const ids = withSpouses(lv.slice(0, L + 1).flat());
        if (L < lv.length - 1) {
            for (const id of lv[L]){
                const sub = levels(id);
                const total = withSpouses(sub.flat()).size;
                if (sub.length === 1) continue; // no descendants
                // a small remainder stays on this page instead of a page of its own
                if (total <= MERGE) withSpouses(sub.flat()).forEach((x)=>ids.add(x));
                else page.cuts[id] = plan(id, {
                    page: page.idx,
                    id
                }, depth + L);
            }
        }
        // drop anyone who would float free on the page (no parent, no spouse here)
        page.ids = [
            ...ids
        ].filter((id)=>{
            const p = g.byId[id];
            if (id === rootId) return true;
            return p.father_id && ids.has(p.father_id) || p.mother_id && ids.has(p.mother_id) || g.spousesOf(p).some((x)=>ids.has(x) && x !== id);
        });
        return page.idx;
    };
    const roots = g.people.filter((p)=>!g.hasParents(p) && !g.isMarriedIn(p)).sort(g.byBirth);
    const size = (id)=>withSpouses(levels(id).flat()).size;
    const small = [];
    for (const r of roots){
        if (size(r.id) > 6 || roots.length === 1) plan(r.id, null, 0);
        else small.push(...withSpouses(levels(r.id).flat()));
    }
    // separate small families share pages
    for(let i = 0; i < small.length; i += limit)pages.push({
        idx: pages.length,
        root: null,
        ids: small.slice(i, i + limit),
        cuts: {},
        from: null,
        depth: 0
    });
    return pages;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/previewGuard.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// While the super admin previews the site as someone else, the app must only READ. This wraps the Supabase client:
// rpc() calls pass only when they are known reading calls, table writes and storage uploads are refused.
__turbopack_context__.s([
    "PREVIEW_MSG",
    ()=>PREVIEW_MSG,
    "READ_RPC",
    ()=>READ_RPC,
    "guardDb",
    ()=>guardDb
]);
const PREVIEW_MSG = "पूर्वावलोकनमा केवल हेर्न मिल्छ — कुनै परिवर्तन गरिँदैन।";
const READ_RPC = /^(get_people|get_people_scoped|get_generation_anchors|get_kinship_rules|get_person_places|get_custom_places|get_place_history|get_heritage_places|get_place_config|my_download_access|admin_download_requests|get_family_links|my_(field_access|branch_staff|trees_info|privacy_log|anchor_request)|mail_(unread|list|directory)|list_messages|invite_(preview|info)|privacy_audience|admin_(view_requests|anchor_requests|scope_preview|scope_list|scope_log|group_scope_list|group_scope_preview|rule_explain|privacy_log|activity|tree_staff_list|tree_staff_requests))$/;
const blocked = ()=>{
    const dummy = new Proxy(function() {}, {
        get: (_t, k)=>k === "then" ? (res)=>res({
                    data: null,
                    error: {
                        message: PREVIEW_MSG
                    }
                }) : ()=>dummy,
        apply: ()=>dummy
    });
    return dummy;
};
function guardDb(db, preview) {
    return new Proxy(db, {
        get (target, key, receiver) {
            if (key === "rpc") {
                return (name, ...rest)=>preview() && !READ_RPC.test(name) ? blocked() : target.rpc(name, ...rest);
            }
            if (key === "from") {
                return (table)=>{
                    const b = target.from(table);
                    return preview() ? new Proxy(b, {
                        get: (bt, bk)=>[
                                "insert",
                                "update",
                                "upsert",
                                "delete"
                            ].includes(String(bk)) ? ()=>blocked() : Reflect.get(bt, bk, bt)
                    }) : b;
                };
            }
            if (key === "storage") {
                const st = target.storage;
                return new Proxy(st, {
                    get: (t, k)=>{
                        if (k !== "from") return Reflect.get(t, k, t);
                        return (bucket)=>{
                            const bk = t.from(bucket);
                            return new Proxy(bk, {
                                get: (b2, k2)=>preview() && [
                                        "upload",
                                        "update",
                                        "remove",
                                        "move",
                                        "copy"
                                    ].includes(String(k2)) ? ()=>blocked() : Reflect.get(b2, k2, b2)
                            });
                        };
                    }
                });
            }
            return Reflect.get(target, key, receiver === undefined ? target : target);
        }
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/privacy.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT",
    ()=>DEFAULT,
    "FIELD_LABEL",
    ()=>FIELD_LABEL,
    "REQUEST_STATUS",
    ()=>REQUEST_STATUS,
    "canSee",
    ()=>canSee,
    "fieldLabel",
    ()=>fieldLabel,
    "grantLabel",
    ()=>grantLabel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
const DEFAULT = {
    phone: "near",
    address: "near",
    places: "near"
};
const CONTACT = [
    "phone",
    "address"
];
function canSee(k, level, viewer) {
    if (level === "me") return false;
    if (level === "family") return viewer === "family";
    if (level === "near") return viewer === "family" || viewer === "branch";
    if (level === "all") return true;
    // not chosen: contact details stay hidden from ordinary members, trusted roles see them
    if (CONTACT.includes(k)) return viewer === "trusted";
    return true;
}
const FIELD_LABEL = {
    phone: "फोन नम्बर",
    address: "ठेगाना",
    facebook: "Facebook",
    birth_bs: "जन्ममिति",
    birth_time: "जन्म समय",
    birth_place: "जन्मस्थान",
    photo_url: "फोटो",
    marriage_bs: "विवाह मिति",
    divorce_bs: "सम्बन्ध विच्छेद मिति",
    education: "शिक्षा",
    occupation: "पेशा",
    organization: "कार्यरत संस्था"
};
const fieldLabel = (k)=>FIELD_LABEL[k] || k;
function grantLabel(expires, now = Date.now()) {
    if (!expires) return "सधैं";
    const h = Math.ceil((new Date(expires).getTime() - now) / 3600e3);
    return h <= 1 ? "१ घण्टाभित्र सकिन्छ" : `करिब ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(String(h))} घण्टा बाँकी`;
}
const REQUEST_STATUS = {
    pending: "पर्खाइमा",
    approved: "स्वीकृत",
    denied: "अस्वीकृत",
    cancelled: "रद्द"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/profileFacts.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// The facts shown on a person's profile and on the printed life-sheet (only what is recorded and visible).
__turbopack_context__.s([
    "LOCKED_TEXT",
    ()=>LOCKED_TEXT,
    "fatherLine",
    ()=>fatherLine,
    "profileFacts",
    ()=>profileFacts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/bs.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
const LOCKED_TEXT = "🔒 गोप्य";
function profileFacts(g, p, opts = {}) {
    const out = [];
    const add = (k, v)=>{
        const t = (v || "").toString().trim();
        if (t) out.push({
            k,
            v: t
        });
    };
    const L = new Set(p.locked_fields || []);
    // a hidden field keeps its row, so the viewer sees that something exists but is private
    const lock = (key, label)=>{
        if (L.has(key)) out.push({
            k: label,
            v: LOCKED_TEXT,
            locked: true,
            key
        });
    };
    const age = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ageLabel"])(p);
    add("जन्म मिति (वि.सं.)", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dateProof"])(p.birth_bs, p.birth_exact) + (age && p.is_living !== false ? ` · उमेर ${age}${p.birth_exact ? " ✔" : ""}` : ""));
    lock("birth_bs", "जन्म मिति (वि.सं.)");
    add("जन्म समय", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["neTime"])(p.birth_time));
    add("जन्म स्थान", p.birth_place);
    lock("birth_place", "जन्म स्थान");
    if (p.is_living === false) {
        add("मृत्यु मिति (वि.सं.)", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dateProof"])(p.death_bs, p.death_exact) || "दिवङ्गत");
        add("दिवङ्गत", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deceasedLine"])(p));
        add("मृत्यु स्थान", p.death_place);
    }
    add("हालको ठेगाना", p.is_living === false ? "" : g.addrOf(p));
    if (p.is_living !== false) lock("address", "हालको ठेगाना");
    add("शिक्षा", p.education);
    lock("education", "शिक्षा");
    add("पेशा", p.occupation);
    lock("occupation", "पेशा");
    add("कार्यरत संस्था", p.organization);
    lock("organization", "कार्यरत संस्था");
    add("बैवाहिक स्थिति", p.marital_status && p.marital_status !== "unknown" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["maritalLabel"])(p.marital_status) : "");
    add("विवाह मिति (वि.सं.)", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dateProof"])(p.marriage_bs, p.marriage_exact));
    lock("marriage_bs", "विवाह मिति (वि.सं.)");
    if (p.marital_status === "divorced") {
        add("सम्बन्ध विच्छेद मिति (वि.सं.)", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dateProof"])(p.divorce_bs, p.divorce_exact));
        lock("divorce_bs", "सम्बन्ध विच्छेद मिति (वि.सं.)");
    }
    const sp = g.spousesOf(p).map((id)=>g.byId[id]).filter(Boolean);
    add(p.gender === "F" ? "पति" : p.gender === "M" ? "पत्नी" : "जीवनसाथी", sp.map((x)=>opts.nm ? opts.nm(x) : x.name).join(", "));
    add("फोन", p.phone);
    lock("phone", "फोन");
    if (opts.showEmail) add("इमेल", p.email);
    return out;
}
function fatherLine(g, p, nm, max = 6) {
    const names = [];
    let cur = p;
    while(cur && names.length < max){
        names.unshift(nm(cur));
        cur = cur.father_id ? g.byId[cur.father_id] : undefined;
    }
    return names;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/pwned.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Free replacement for Supabase's "leaked password protection" (a Pro-plan feature).
// Uses the public HaveIBeenPwned range API: only the first 5 characters of the password's SHA-1 are sent, never the
// password itself. If the service cannot be reached the check is skipped, so signing up never breaks because of it.
__turbopack_context__.s([
    "PWNED_MSG",
    ()=>PWNED_MSG,
    "pwnedCount",
    ()=>pwnedCount
]);
const PWNED_MSG = "यो पासवर्ड इन्टरनेटमा चोरी भएका पासवर्डको सूचीमा भेटियो। कृपया अर्को पासवर्ड रोज्नुहोस्।";
async function pwnedCount(password) {
    try {
        if (!password || typeof crypto === "undefined" || !crypto.subtle) return 0;
        const buf = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(password));
        const hex = Array.from(new Uint8Array(buf), (b)=>b.toString(16).padStart(2, "0")).join("").toUpperCase();
        const ctl = new AbortController();
        const t = setTimeout(()=>ctl.abort(), 4000);
        const res = await fetch(`https://api.pwnedpasswords.com/range/${hex.slice(0, 5)}`, {
            headers: {
                "Add-Padding": "true"
            },
            signal: ctl.signal
        });
        clearTimeout(t);
        if (!res.ok) return 0;
        const rest = hex.slice(5);
        for (const line of (await res.text()).split("\n")){
            const [suffix, n] = line.trim().split(":");
            if (suffix === rest) return Number(n) || 0;
        }
        return 0;
    } catch  {
        return 0;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/relations.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Kinship labels and family grouping (ported from the original app.js: relMap, relsOf, famGroups, genNo).
__turbopack_context__.s([
    "GROUP_13",
    ()=>GROUP_13,
    "GROUP_DAUGHTERS",
    ()=>GROUP_DAUGHTERS,
    "GROUP_EXTRA",
    ()=>GROUP_EXTRA,
    "GROUP_MAIN",
    ()=>GROUP_MAIN,
    "GROUP_MAWALI",
    ()=>GROUP_MAWALI,
    "famGroups",
    ()=>famGroups,
    "genNo",
    ()=>genNo,
    "relMap",
    ()=>relMap,
    "relsOf",
    ()=>relsOf
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/kinship.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
function relMap(g, me) {
    const { R, C } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["kinFor"])(g.people, me);
    return {
        R,
        C
    };
}
function relsOf(g, p) {
    const { byId, spousesOf, kidsOf, byBirth, sibsOf } = g;
    const { R } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["kinFrom"])(g.people, p.id);
    const out = [];
    const add = (q)=>{
        if (q && R[q.id]) out.push({
            q,
            l: R[q.id]
        });
    };
    add(p.father_id ? byId[p.father_id] : undefined);
    add(p.mother_id ? byId[p.mother_id] : undefined);
    spousesOf(p).forEach((i)=>add(byId[i]));
    sibsOf(p).sort(byBirth).forEach(add);
    kidsOf(p).sort(byBirth).forEach(add);
    return out;
}
function genNo(g, id, depthOf, n = 0) {
    const a = g.genOf(id); // the admin's generation anchors win over any chart-relative count
    if (a !== undefined) return a;
    const d = depthOf?.(id);
    if (d !== undefined) return d + 1;
    const p = g.byId[id];
    if (!p || n > 40) return 1;
    const par = p.father_id && g.byId[p.father_id] || p.mother_id && g.byId[p.mother_id];
    if (par) return genNo(g, par.id, depthOf, n + 1) + 1;
    const s = g.isMarriedIn(p) && p.spouse_id ? g.byId[p.spouse_id] : null;
    return s ? genNo(g, s.id, depthOf, n + 1) : 1;
}
const GROUP_MAIN = "मुख्य परिवार";
const GROUP_EXTRA = "एकाघरका थप परिवार";
const GROUP_DAUGHTERS = "छोरी-चेली तथा भान्जा-भान्जीहरु";
const GROUP_MAWALI = "मावली पट्टीका आफन्तहरु";
const GROUP_13 = [
    "१३ दिने बुबा पुस्ता",
    "१३ दिने दाजू-भाई पुस्ता",
    "१३ दिने छोरा-नाति पुस्ता"
];
const BARAL = "बराल";
function famGroups(g, me, perms, _RM) {
    const { people, byId, spousesOf, kidsOf, byBirth, sibsOf, downSet } = g;
    const { can } = perms;
    const pos = (id)=>id ? byId[id] : undefined;
    const a0 = pos(me.position_person_id) || pos(me.position_parent_id) || pos(me.position_grand_id);
    const used = new Set();
    const take = (arr)=>arr.filter((p)=>!!p && can(p.id) && !used.has(p.id) && !!used.add(p.id));
    const sp = (p)=>spousesOf(p).map((i)=>byId[i]).filter(Boolean);
    const sort = (l)=>[
            ...l
        ].sort(byBirth);
    const kids = (p)=>sort(kidsOf(p));
    const sons = (p)=>kids(p).filter((k)=>k.gender !== "F");
    const daus = (p)=>kids(p).filter((k)=>k.gender === "F");
    const unmarried = (p)=>!spousesOf(p).length;
    const married = (p)=>spousesOf(p).length > 0;
    const G = [];
    if (!a0) return [
        {
            title: "👥 सबै सदस्य",
            members: people.filter((p)=>can(p.id)).sort(byBirth)
        }
    ];
    // a married woman's family is her husband's
    const husband = a0.gender === "F" ? sp(a0).find((h)=>h.gender !== "F") : undefined;
    const X = husband || a0;
    const f = pos(X.father_id);
    const m = pos(X.mother_id);
    const gf = pos(f?.father_id);
    const gm = pos(f?.mother_id);
    // ---- 1. मुख्य परिवार
    const gsons = sons(X).flatMap(sons);
    const gkids = sons(X).flatMap(kids);
    G.push({
        title: GROUP_MAIN,
        members: take([
            gf,
            gm,
            f,
            m,
            X,
            ...sp(X),
            a0,
            ...sons(X),
            ...sons(X).flatMap(sp),
            ...daus(X).filter(unmarried),
            ...sort(sibsOf(X)).filter(unmarried),
            ...gsons,
            ...gsons.flatMap(sp),
            ...gkids.filter((k)=>k.gender === "F" && unmarried(k))
        ])
    });
    // ---- 2. एकाघरका थप परिवार: the grandfather's other sons, other grandsons and their families
    const root = gf;
    if (root) {
        const uncles = sons(root);
        const grandsons = uncles.flatMap(sons).filter((b)=>b.id !== X.id);
        const grandDaus = uncles.flatMap(daus).filter((d)=>unmarried(d) && d.id !== X.id);
        const fam = (b)=>[
                b,
                ...sp(b),
                ...sons(b),
                ...sons(b).flatMap(sp),
                ...daus(b).filter(unmarried),
                ...sons(b).flatMap(sons),
                ...sons(b).flatMap(sons).flatMap(sp),
                ...sons(b).flatMap(daus).filter(unmarried)
            ];
        G.push({
            title: GROUP_EXTRA,
            members: take([
                ...uncles,
                ...uncles.flatMap(sp),
                ...daus(root).filter(unmarried),
                ...sort(grandsons).flatMap(fam),
                ...sort(grandDaus)
            ])
        });
    } else G.push({
        title: GROUP_EXTRA,
        members: []
    });
    // ---- 3. छोरी-चेली तथा भान्जा-भान्जीहरु
    const inside = [
        ...G[0].members,
        ...G[1].members
    ];
    const mdaus = inside.flatMap(daus).filter((d, i, l)=>married(d) && l.indexOf(d) === i);
    const fam3 = (d)=>[
            d,
            ...sp(d),
            ...kids(d).flatMap((k)=>[
                    k,
                    ...sp(k)
                ])
        ];
    G.push({
        title: GROUP_DAUGHTERS,
        members: take(mdaus.flatMap(fam3))
    });
    // ---- 4. मावली पट्टीका आफन्तहरु
    const kin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["kinFrom"])(people, X.id);
    const mw = new Set();
    Object.entries(kin.paths).forEach(([id, p])=>/^m[fm]/.test(p) && mw.add(id));
    [
        pos(m?.father_id),
        pos(m?.mother_id)
    ].forEach((r)=>r && downSet(r.id).forEach((i)=>mw.add(i)));
    G.push({
        title: GROUP_MAWALI,
        members: take(sort(people.filter((p)=>mw.has(p.id))))
    });
    // ---- 5–7. १३ दिने पुस्ता (बराल थर भएका पुरुष)
    const gen = (id)=>{
        const p = kin.paths[id];
        if (p === undefined) return null;
        let d = 0;
        for (const c of p)d += c === "s" || c === "d" ? 1 : c === "f" || c === "m" ? -1 : 0;
        return d;
    };
    const baral = sort(people.filter((p)=>p.gender === "M" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["surnameOf"])(p.name) === BARAL));
    G.push({
        title: GROUP_13[0],
        members: take(baral.filter((p)=>gen(p.id) === -1))
    });
    G.push({
        title: GROUP_13[1],
        members: take(baral.filter((p)=>gen(p.id) === 0))
    });
    G.push({
        title: GROUP_13[2],
        members: take(baral.filter((p)=>(gen(p.id) ?? 0) >= 1))
    });
    return G;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/requests.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Change-request building and validation (ported from the original app.js: form submit / send / desc).
__turbopack_context__.s([
    "ACT",
    ()=>ACT,
    "GOT",
    ()=>GOT,
    "STATUS",
    ()=>STATUS,
    "buildKidRequests",
    ()=>buildKidRequests,
    "buildPersonPayload",
    ()=>buildPersonPayload,
    "describeRequest",
    ()=>describeRequest,
    "groupBatches",
    ()=>groupBatches,
    "guardRequest",
    ()=>guardRequest,
    "makeRequest",
    ()=>makeRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/highlights.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
const STATUS = {
    pending: "पर्खाइमा",
    approved: "स्वीकृत",
    rejected: "अस्वीकृत"
};
const ACT = {
    add: "थप्ने",
    update: "सच्याउने",
    delete: "हटाउने"
};
const GOT = (isAdm)=>isAdm ? "सुरक्षित गर्ने" : "अनुरोध पठाउने";
_c = GOT;
const docKey = (l)=>(l || []).map((d)=>d.path).join("|");
function buildPersonPayload(inp, fbOkFn) {
    const { action, person: p, married } = inp;
    const cur = {};
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FIELDS"].forEach((k)=>{
        const v = inp.values[k];
        cur[k] = k === "is_living" || k.endsWith("_exact") ? v === true || v === "true" : String(v ?? "").trim();
    });
    if (inp.photoUrl) cur.photo_url = inp.photoUrl;
    cur.marital_status = String(cur.marital_status || "unknown");
    if (cur.marital_status === "unmarried" && (p?.spouse_id || p?.more_spouse_ids?.length)) return {
        error: "जोडी जोडिएको व्यक्तिलाई अविवाहित राख्न मिल्दैन। स्थिति बदल्नुहोस्।"
    };
    const docsChanged = inp.documents !== undefined && docKey(inp.documents) !== docKey(p?.documents);
    const hlChanged = inp.highlights !== undefined && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hlKey"])(inp.highlights) !== (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hlKey"])(p?.highlights);
    const fb = (inp.facebook ?? "").trim();
    const fbChg = inp.facebook !== undefined && fb !== (p?.facebook || "");
    if (cur.gender === "M" && cur.spouse_name) {
        const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wifeNames"])(String(cur.spouse_name), "", "", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["surnameOf"])(String(cur.name)));
        if (r) cur.spouse_name = r.name;
    }
    // a proof mark belongs to a date: no date, no mark
    if (!cur.birth_bs) cur.birth_exact = false;
    if (!cur.death_bs || cur.is_living) cur.death_exact = false;
    if (!cur.marriage_bs) cur.marriage_exact = false;
    if (cur.marital_status !== "divorced") cur.divorce_bs = "";
    if (!cur.divorce_bs) cur.divorce_exact = false;
    if (cur.birth_time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(String(cur.birth_time))) return {
        error: "जन्म समय मिलेन (जस्तै ०४:३०)।"
    };
    if (cur.is_living) {
        cur.death_bs = "";
        cur.death_place = "";
        cur.death_tithi = "";
        cur.death_reason = "";
    }
    if (cur.gender !== "F") {
        cur.maiden_name = "";
        cur.married_name = "";
    }
    if (!married) {
        cur.maiden_name = "";
        cur.married_name = "";
        cur.spouse_id = p?.spouse_id || "";
        cur.spouse_name = "";
    }
    for (const k of [
        "birth_bs",
        "death_bs",
        "marriage_bs",
        "divorce_bs"
    ]){
        // Dates already stored in another shape (e.g. year only) are accepted until the user edits them.
        const unchanged = !!p && String(cur[k]) === String(p[k] ?? "");
        if (cur[k] && !unchanged && !__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DATE_RE"].test(String(cur[k]))) return {
            error: "मिति YYYY-MM-DD ढाँचामा हुनुपर्छ (साल ४ अंक)।"
        };
    }
    if (!cur.name) return {
        error: "नाम अनिवार्य छ।"
    };
    let payload = cur;
    if (action === "update" && p) {
        payload = {};
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FIELDS"].forEach((k)=>{
            // a person cached before the field existed counts as "unknown", never as a change to blank
            const old = k === "marital_status" ? p.marital_status || "unknown" : k.endsWith("_exact") ? !!p[k] : p[k] ?? (k === "is_living" ? true : "");
            if (String(cur[k]) !== String(old)) payload[k] = cur[k];
        });
        if (inp.photoUrl) payload.photo_url = inp.photoUrl;
        if (docsChanged) payload.documents = inp.documents;
        if (hlChanged) payload.highlights = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanHighlights"])(inp.highlights);
        if (inp.places) payload.places = inp.places;
        if (!Object.keys(payload).length && !fbChg) return {
            error: "कुनै परिवर्तन गरिएको छैन।"
        };
    } else {
        if (docsChanged) payload.documents = inp.documents;
        if (hlChanged) payload.highlights = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanHighlights"])(inp.highlights);
        if (inp.places) payload.places = inp.places;
    }
    if (fbChg && fb && !fbOkFn(fb)) return {
        error: "Facebook लिंक https://facebook.com/... जस्तो हुनुपर्छ।"
    };
    return {
        payload,
        facebookChanged: fbChg,
        facebook: fb
    };
}
function guardRequest(perms, action, personId, payload) {
    if (perms.isStaff) return null;
    if (perms.act !== "premium" && perms.act !== "general") return "तपाईंको भूमिकाले परिवर्तन अनुरोध पठाउन मिल्दैन।";
    if (personId && !perms.canEdit(personId)) return "यो व्यक्ति तपाईंको सम्पादन क्षेत्रमा हुनुहुन्न।";
    if (action === "add" && ![
        "father_id",
        "mother_id",
        "spouse_id"
    ].some((k)=>payload[k] && perms.canEdit(String(payload[k])))) return "आफ्नो नजिकको परिवारभित्रको बुबा/आमा/जोडी छान्नुहोस्।";
    if (payload.add_spouse_id && !perms.canEdit(String(payload.add_spouse_id))) return "यो व्यक्ति तपाईंको सम्पादन क्षेत्रमा हुनुहुन्न।";
    return null;
}
function makeRequest(me, action, personId, payload, note) {
    return {
        requested_by: me.id,
        action,
        person_id: personId,
        payload,
        note: note || null
    };
}
function buildKidRequests(me, parent, other, kids, note, spouseCount, fatherName) {
    let bad = "";
    const list = kids.map((c)=>{
        if (c.birth_bs && !__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DATE_RE"].test(c.birth_bs)) bad = "मिति YYYY-MM-DD ढाँचामा हुनुपर्छ (साल ४ अंक)।";
        const k = {
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["withFatherSurname"])(c.name, fatherName),
            gender: c.gender,
            is_living: c.is_living
        };
        if (c.birth_bs) k.birth_bs = c.birth_bs;
        if (c.birth_place.trim()) k.birth_place = c.birth_place.trim();
        const sn = c.spouse.trim();
        if (c.married && sn) {
            k.spouse_name = sn;
            if (c.gender === "F") {
                const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wifeNames"])(String(k.name), "", "", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["surnameOf"])(sn));
                if (r) Object.assign(k, r);
            } else if (c.gender === "M") {
                const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wifeNames"])(sn, "", "", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["surnameOf"])(String(k.name)));
                if (r) k.spouse_name = r.name;
            }
        }
        return k;
    }).filter((k)=>k.name);
    if (bad) return {
        error: bad
    };
    if (!list.length) return {
        error: "कम्तिमा एउटा नाम लेख्नुहोस्।"
    };
    if (spouseCount > 1 && !other) return {
        error: "कुन पति/पत्नीको सन्तान हो, अर्को अभिभावक छान्नुहोस्।"
    };
    const batch = Date.now() + "-" + Math.random().toString(36).slice(2, 8);
    const par = parent.gender === "F" ? {
        mother_id: parent.id,
        father_id: other
    } : {
        father_id: parent.id,
        mother_id: other
    };
    return {
        requests: list.map((k)=>({
                requested_by: me.id,
                action: "add",
                person_id: null,
                note: note || null,
                payload: {
                    ...k,
                    ...par,
                    batch
                }
            }))
    };
}
const PLK = {
    permanent: "स्थायी",
    residence: "हाल",
    birth: "जन्मस्थान"
};
const placesLine = (v)=>Object.entries(v).map(([k, x])=>k === "stays" ? `बसाइँसराइ ${Array.isArray(x) ? x.length : 0} ठाउँ` : `${PLK[k] || k}: ${x?.label || "—"}`).join("; ");
function describeRequest(r, byId) {
    const who = r.person_id && byId[r.person_id] ? byId[r.person_id].name : "";
    const lines = Object.entries(r.payload || {}).filter(([k])=>k !== "batch").map(([k, v])=>{
        const val = k === "documents" && Array.isArray(v) ? v.length ? v.map((d)=>d?.name || "PDF").join(", ") : "सबै हटाइयो" : k === "highlights" && Array.isArray(v) ? v.length ? v.map((h)=>`${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hlLabel"])(h.k)}: ${h.t}`).join("; ") : "सबै हटाइयो" : k === "places" && v && typeof v === "object" ? placesLine(v) : k === "marital_status" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["maritalLabel"])(String(v)) || "—" : k.endsWith("_id") ? byId[String(v)]?.name || "—" : v === true ? "हो" : v === false ? "होइन" : v || "—";
        return `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL"][k] || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XL"][k] || k}: ${val}`;
    });
    return {
        action: ACT[r.action] || r.action,
        who,
        lines,
        note: r.note
    };
}
function groupBatches(reqs) {
    const groups = [];
    reqs.forEach((r)=>{
        const b = r.payload?.batch;
        let g = b ? groups.find((x)=>x.batch === b) : undefined;
        if (!g) {
            g = {
                batch: b,
                items: []
            };
            groups.push(g);
        }
        g.items.push(r);
    });
    return groups;
}
var _c;
__turbopack_context__.k.register(_c, "GOT");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/review.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KIND_LABEL",
    ()=>KIND_LABEL,
    "KIND_ORDER",
    ()=>KIND_ORDER,
    "reviewIssues",
    ()=>reviewIssues
]);
// "सम्बन्ध समीक्षा": finds data that makes kinship words wrong or missing, so an admin can fix it at the source.
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/kinship.ts [app-client] (ecmascript)");
;
;
const KIND_LABEL = {
    order: "🔢 जन्मक्रम",
    parent: "👪 अभिभावक–सन्तान",
    gender: "⚥ लिङ्ग",
    spouse: "💍 पति/पत्नी",
    dup: "👥 दोहोरो नाम",
    age: "🎂 उमेर",
    nodate: "📅 मिति छुटेको"
};
const KIND_ORDER = [
    "order",
    "parent",
    "gender",
    "spouse",
    "dup",
    "age",
    "nodate"
];
const year = (d)=>parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(d || "").split("-")[0], 10) || 0;
const partial = (d)=>!d || d.split("-").length < 3 || d.split("-").some((x, i)=>i > 0 && !(parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["na"])(x), 10) > 0)) || year(d) === 0;
const dateNote = (p)=>p.birth_bs ? p.birth_bs : "जन्म मिति छैन";
function reviewIssues(people) {
    const out = [];
    const by = {};
    people.forEach((p)=>by[p.id] = p);
    const nm = (p)=>p?.name || "?";
    // 1. sibling groups whose birth order cannot be named
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unresolvedCohorts"])({
        people
    }).forEach((c)=>{
        const who = c.gender === "M" ? "छोरा" : "छोरी";
        const bad = c.members.filter((m)=>partial(m.birth_bs));
        const sameDate = c.problem === "तारिख दोहोरिएको";
        const words = c.problem === "धेरै सन्तान" ? "" : c.members.length === 2 ? "जेठो / कान्छो" : "जेठो, माइलो … कान्छो";
        out.push({
            key: `order:${c.parent?.id}:${c.gender}`,
            kind: "order",
            level: c.problem === "धेरै सन्तान" ? "warn" : "error",
            title: `${nm(c.parent)} का ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(c.members.length)} ${who}: जन्मक्रम तोकिएन`,
            detail: c.problem === "तारिख अधुरो" ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(bad.length)} जनाको जन्म मिति पूरा (साल-महिना-गते) छैन।` : sameDate ? "दुई जनाको जन्म मिति बिलकुल उस्तै छ।" : `एउटै बुबाका ${c.members.length} ${who} छन्; क्रमका शब्द ११ जनासम्म मात्र छन्।`,
            impact: `यिनीहरूको काका/मामा/फुपू हुन् भने "माइलो काका", "कान्छी फुपू" जस्ता शब्द बन्न सक्दैन — केवल "काका", "फुपू" देखिन्छ।`,
            steps: c.problem === "तारिख अधुरो" ? [
                "तलका ❗ चिह्न भएका सदस्यको नाम थिचेर ✏ सच्याउनुहोस्।",
                "जन्म मिति साल-महिना-गते तीनै भाग भर्नुहोस् (थाहा छैन भने परिवारसँग सोध्नुहोस्)।",
                `सबैको मिति भरेपछि यो कार्ड आफैं हट्छ र ${words} तोकिन्छ।`
            ] : sameDate ? [
                "❗ चिह्न भएका दुईजनाको मिति तुलना गर्नुहोस्।",
                "एउटाको मिति सच्याउनुहोस् (जुम्ल्याहा भए एक दिनको फरकमा भए पनि फरक राख्नुहोस्)।"
            ] : [
                "यदि दुई परिवार मिसिएका हुन् भने आमा/बुबा सही छन् कि जाँच्नुहोस्।",
                "सही हो भने 'यो ठीक छ, बेवास्ता' थिच्नुहोस्।"
            ],
            ids: c.members.map((m)=>m.id),
            rows: c.members.map((m)=>{
                const isBad = c.problem === "तारिख अधुरो" ? partial(m.birth_bs) : c.problem === "तारिख दोहोरिएको" ? c.members.some((x)=>x.id !== m.id && x.birth_bs === m.birth_bs) : false;
                return {
                    id: m.id,
                    role: who,
                    note: isBad ? m.birth_bs ? `${m.birth_bs} — अधुरो` : "जन्म मिति छैन" : dateNote(m),
                    fix: isBad
                };
            })
        });
    });
    people.forEach((p)=>{
        // 2. parent / child
        [
            [
                "बुबा",
                p.father_id
            ],
            [
                "आमा",
                p.mother_id
            ]
        ].forEach(([label, pid])=>{
            const par = pid ? by[pid] : undefined;
            if (!par) return;
            const py = year(par.birth_bs), cy = year(p.birth_bs);
            const both = py && cy;
            if (both && cy <= py) out.push({
                key: `parent:${p.id}:${par.id}`,
                kind: "parent",
                level: "error",
                title: `${nm(p)} आफ्नो ${label} भन्दा जेठो/समवयस्क देखियो`,
                detail: `${nm(par)} (${par.birth_bs}) ${nm(p)} (${p.birth_bs}) को ${label} हुन् — सन्तान अभिभावकभन्दा अघि जन्मिन सक्दैन।`,
                impact: "वरिपरिका सबै नाता (काका, मामा, दाजु-भाइ) उल्टो उमेरले छुट्याइन्छ, त्यसैले ठूलोबुबा/काका, दाजु/भाइ गलत आउँछ।",
                steps: [
                    "दुवैको जन्म साल मिलाउनुहोस्।",
                    `वा ${nm(p)} को ${label} अर्को व्यक्ति हो भने अभिभावक बदल्नुहोस्।`
                ],
                ids: [
                    p.id,
                    par.id
                ],
                rows: [
                    {
                        id: par.id,
                        role: label,
                        note: par.birth_bs || "",
                        fix: false
                    },
                    {
                        id: p.id,
                        role: "सन्तान",
                        note: p.birth_bs || "",
                        fix: true
                    }
                ]
            });
            else if (both && cy - py < 13) out.push({
                key: `parent:${p.id}:${par.id}`,
                kind: "parent",
                level: "warn",
                title: `${nm(p)} र ${label} बीच ${cy - py} वर्ष मात्र फरक`,
                detail: `${nm(par)} (${par.birth_bs}) → ${nm(p)} (${p.birth_bs}) — १३ वर्षभन्दा कम फरक सम्भव कम हुन्छ।`,
                impact: "साल गलत भए उमेरमा आधारित नाता (दाजु/भाइ, ठूलो/सानो) बिग्रन्छ।",
                steps: [
                    "दुवैको जन्म साल जाँच्नुहोस्।",
                    "सही हो भने 'यो ठीक छ, बेवास्ता' थिच्नुहोस्।"
                ],
                ids: [
                    p.id,
                    par.id
                ],
                rows: [
                    {
                        id: par.id,
                        role: label,
                        note: par.birth_bs || ""
                    },
                    {
                        id: p.id,
                        role: "सन्तान",
                        note: p.birth_bs || "",
                        fix: true
                    }
                ]
            });
        });
        // 3. father must be M, mother F
        const f = p.father_id ? by[p.father_id] : undefined;
        const m = p.mother_id ? by[p.mother_id] : undefined;
        if (f && f.gender && f.gender !== "M") out.push({
            key: `gender:f:${p.id}`,
            kind: "gender",
            level: "error",
            title: `${nm(p)} को बुबा "${nm(f)}" पुरुष छैन`,
            detail: `${nm(f)} को लिङ्ग "${f.gender === "F" ? "महिला" : "अन्य"}" दर्ता छ तर ${nm(p)} को बुबाका रूपमा जोडिएको छ।`,
            impact: "बुबाको लिङ्गबाट काका/फुपू, मामा/माइजू छुट्याइन्छ — यहाँ गलत शब्द आउँछ।",
            steps: [
                `${nm(f)} को लिङ्ग ठीक छ कि हेर्नुहोस्।`,
                `ठीक भए ${nm(p)} को बुबा/आमा खाना सटाइएको हुन सक्छ — ✏ ले सच्याउनुहोस्।`
            ],
            ids: [
                f.id,
                p.id
            ],
            rows: [
                {
                    id: f.id,
                    role: "बुबा (दर्ता)",
                    note: "लिङ्ग: " + (f.gender === "F" ? "महिला" : "अन्य"),
                    fix: true
                },
                {
                    id: p.id,
                    role: "सन्तान"
                }
            ]
        });
        if (m && m.gender && m.gender !== "F") out.push({
            key: `gender:m:${p.id}`,
            kind: "gender",
            level: "error",
            title: `${nm(p)} को आमा "${nm(m)}" महिला छैन`,
            detail: `${nm(m)} को लिङ्ग "${m.gender === "M" ? "पुरुष" : "अन्य"}" दर्ता छ तर ${nm(p)} को आमाका रूपमा जोडिएको छ।`,
            impact: "आमाको पट्टिका नाता (मामा, माइजू, मावली) गलत शब्दमा आउँछ।",
            steps: [
                `${nm(m)} को लिङ्ग ठीक छ कि हेर्नुहोस्।`,
                `ठीक भए ${nm(p)} को बुबा/आमा खाना सटाइएको हुन सक्छ — ✏ ले सच्याउनुहोस्।`
            ],
            ids: [
                m.id,
                p.id
            ],
            rows: [
                {
                    id: m.id,
                    role: "आमा (दर्ता)",
                    note: "लिङ्ग: " + (m.gender === "M" ? "पुरुष" : "अन्य"),
                    fix: true
                },
                {
                    id: p.id,
                    role: "सन्तान"
                }
            ]
        });
        // 4. spouse link must go both ways
        [
            p.spouse_id,
            ...p.more_spouse_ids || []
        ].filter(Boolean).forEach((sid)=>{
            const s = by[sid];
            if (!s) return;
            if (s.spouse_id !== p.id && !(s.more_spouse_ids || []).includes(p.id) && p.id < s.id) out.push({
                key: `spouse:${p.id}:${s.id}`,
                kind: "spouse",
                level: "warn",
                title: `${nm(p)} → ${nm(s)}: एकतर्फी जोडी`,
                detail: `${nm(p)} ले ${nm(s)} लाई पति/पत्नी जनाएको छ, तर ${nm(s)} को प्रोफाइलमा ${nm(p)} छैन।`,
                impact: "एकतर्फी जोडीले ससुराली नाता (साला, भिनाजु, ज्वाइँ) केही दृश्यमा छुट्न सक्छ।",
                steps: [
                    `${nm(s)} को प्रोफाइल खोली ✏ मा पति/पत्नी ${nm(p)} राख्नुहोस्।`
                ],
                ids: [
                    s.id,
                    p.id
                ],
                rows: [
                    {
                        id: p.id,
                        role: "जोडिएको",
                        note: "→ " + nm(s)
                    },
                    {
                        id: s.id,
                        role: "फर्किएको छैन",
                        note: "पति/पत्नी खाली/अर्को",
                        fix: true
                    }
                ]
            });
            if (s.gender && p.gender && s.gender === p.gender && p.id < s.id) out.push({
                key: `spouse-g:${p.id}:${s.id}`,
                kind: "spouse",
                level: "warn",
                title: `${nm(p)} र ${nm(s)} को लिङ्ग एउटै छ`,
                detail: `दुवै ${p.gender === "M" ? "पुरुष" : "महिला"} दर्ता छन्।`,
                impact: "पति/पत्नीको लिङ्गबाट भाउजू/बुहारी/भिनाजु जस्ता शब्द छुट्टिन्छन्।",
                steps: [
                    "दुवैमध्ये कसको लिङ्ग गलत हो हेर्नुहोस् र ✏ ले सच्याउनुहोस्।"
                ],
                ids: [
                    p.id,
                    s.id
                ],
                rows: [
                    {
                        id: p.id,
                        role: "जोडी",
                        note: p.gender === "M" ? "पुरुष" : "महिला"
                    },
                    {
                        id: s.id,
                        role: "जोडी",
                        note: s.gender === "M" ? "पुरुष" : "महिला"
                    }
                ]
            });
        });
        // 6. age
        const a = p.is_living ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ageN"])(p.birth_bs, null) : null;
        if (a != null && a > 105) out.push({
            key: `age:${p.id}`,
            kind: "age",
            level: "warn",
            title: `${nm(p)}: जीवित देखिएका छन्, उमेर ${a} वर्ष`,
            detail: `जन्म ${p.birth_bs}, तर "जीवित" दर्ता छ।`,
            impact: "दिवंगत जनाएपछि मात्र नामअघि 'स्व.' देखिन्छ।",
            steps: [
                "दिवंगत भएको भए ✏ मा 'दिवंगत' छानी मृत्यु मिति भर्नुहोस्।",
                "जन्म साल गलत भए सच्याउनुहोस्।"
            ],
            ids: [
                p.id
            ],
            rows: [
                {
                    id: p.id,
                    role: "व्यक्ति",
                    note: `${p.birth_bs} · उमेर ${a}`,
                    fix: true
                }
            ]
        });
        if (!p.is_living && p.birth_bs && p.death_bs && year(p.death_bs) && year(p.death_bs) < year(p.birth_bs)) out.push({
            key: `age-d:${p.id}`,
            kind: "age",
            level: "error",
            title: `${nm(p)}: मृत्यु जन्मभन्दा अघि`,
            detail: `जन्म ${p.birth_bs} → मृत्यु ${p.death_bs}`,
            impact: "उमेर गलत (शून्य) देखिन्छ।",
            steps: [
                "जन्म र मृत्यु मितिमध्ये गलत साल सच्याउनुहोस्।"
            ],
            ids: [
                p.id
            ],
            rows: [
                {
                    id: p.id,
                    role: "व्यक्ति",
                    note: `${p.birth_bs} → ${p.death_bs}`,
                    fix: true
                }
            ]
        });
    });
    // 5. same name under the same father
    const seen = {};
    people.forEach((p)=>{
        if (!p.father_id) return;
        const k = p.father_id + "|" + p.name.trim();
        if (seen[k]) {
            const o = seen[k];
            out.push({
                key: `dup:${o.id}:${p.id}`,
                kind: "dup",
                level: "warn",
                title: `"${p.name}" दुईपटक दर्ता (एउटै बुबा)`,
                detail: "एउटै बुबाका एउटै नामका दुई प्रविष्टि छन् — दोहोरिएको हुन सक्छ।",
                impact: "दोहोरिएको व्यक्तिले सन्तान/जोडी छुट्टाछुट्टै जोडिएर नाता बाँडिन्छ।",
                steps: [
                    "दुवैको जन्म मिति, जोडी र सन्तान तुलना गर्नुहोस्।",
                    "एउटै हो भने एउटा हटाउने अनुरोध गर्नुहोस् (सन्तान/जोडी मिलाएपछि)।",
                    "फरक व्यक्ति हुन् भने 'बेवास्ता' थिच्नुहोस्।"
                ],
                ids: [
                    o.id,
                    p.id
                ],
                rows: [
                    o,
                    p
                ].map((x)=>({
                        id: x.id,
                        role: "प्रविष्टि",
                        note: `${x.birth_bs || "मिति छैन"} · सन्तान ${people.filter((c)=>c.father_id === x.id || c.mother_id === x.id).length}`
                    }))
            });
        } else seen[k] = p;
    });
    // 7. missing birth date — one card, not 200
    const nod = people.filter((p)=>!p.birth_bs || year(p.birth_bs) === 0);
    if (nod.length) out.push({
        key: "nodate",
        kind: "nodate",
        level: "info",
        title: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(nod.length)} जनाको जन्म साल छैन`,
        detail: "जन्म साल नभएकाहरूको उमेर तुलना गर्न सकिँदैन।",
        impact: "दाजु/भाइ, दिदी/बहिनी, ठूलोबुबा/काका, जेठो/कान्छो छुट्याउन सकिँदैन, त्यसैले साइनो खाली वा अस्पष्ट देखिन्छ।",
        steps: [
            "तलको सूचीबाट एक-एक जना खोलेर ✏ मा जन्म साल भर्नुहोस्।",
            "ठ्याक्कै थाहा छैन भने साल मात्र भरे पनि पुग्छ (जस्तै २०४५)।"
        ],
        ids: nod.map((p)=>p.id),
        rows: nod.map((p)=>({
                id: p.id,
                role: p.gender === "M" ? "पुरुष" : p.gender === "F" ? "महिला" : "व्यक्ति",
                note: "जन्म साल छैन",
                fix: true
            }))
    });
    const rank = {
        error: 0,
        warn: 1,
        info: 2
    };
    return out.sort((a, b)=>rank[a.level] - rank[b.level] || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/scoped.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// People feed: "own vansh only" is the default now. ?scoped=0 switches this device back to the old full feed (locked cards
// included), ?scoped=1 returns to the default. Server side: get_people_scoped = get_people without the locked "••••••" cards
// (supabase/migrations/20261208e_*). Admins get identical data from both.
__turbopack_context__.s([
    "peopleFn",
    ()=>peopleFn
]);
function peopleFn() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const q = new URLSearchParams(window.location.search).get("scoped");
        if (q === "0") window.localStorage.setItem("vv_scoped", "0");
        else if (q === "1") window.localStorage.removeItem("vv_scoped");
        return window.localStorage.getItem("vv_scoped") === "0" ? "get_people" : "get_people_scoped";
    } catch  {
        return "get_people_scoped";
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/search.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildSections",
    ()=>buildSections,
    "rank",
    ()=>rank,
    "words",
    ()=>words
]);
// Finding people by what is typed: every word must match the name, or another detail the viewer can already see.
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/kinship.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
/** Other fields a person can be found by (only what the viewer already sees is in `people`). */ const FIELDS = [
    [
        "maiden_name",
        "माइती नाम"
    ],
    [
        "married_name",
        "विवाहपछिको नाम"
    ],
    [
        "address",
        "ठेगाना"
    ],
    [
        "birth_place",
        "जन्मस्थान"
    ],
    [
        "occupation",
        "पेशा"
    ],
    [
        "organization",
        "कार्यस्थल"
    ],
    [
        "education",
        "शिक्षा"
    ]
];
const words = (t)=>t.toLowerCase().split(/\s+/).filter(Boolean);
function rank(p, toks) {
    const nameWords = words(p.name || "");
    const inName = toks.map((t)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["match"])(p.name, t));
    if (inName.every(Boolean)) {
        const starts = toks.every((t)=>nameWords.some((w)=>w.startsWith(t) || /[a-z]/.test(t) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["match"])(w, t)));
        return {
            r: starts ? 0 : 1,
            why: ""
        };
    }
    let why = "";
    for (const t of toks){
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["match"])(p.name, t)) continue;
        const f = FIELDS.find(([k])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["match"])(p[k], t));
        if (!f) return {
            r: -1,
            why: ""
        };
        if (!why) why = `${f[1]}: ${String(p[f[0]]).trim().slice(0, 28)}`;
    }
    return {
        r: 2,
        why
    };
}
function buildSections(people, rel, q) {
    const out = [];
    const byId = new Map(people.map((x)=>[
            x.id,
            x
        ]));
    /** "(नाम थाहा छैन) बराल" rows look alike in a list, so say whose child / spouse they are */ const who = (p)=>{
        if (!p.name.startsWith("(नाम थाहा छैन")) return "";
        const f = p.father_id ? byId.get(p.father_id) : undefined;
        const m = p.mother_id ? byId.get(p.mother_id) : undefined;
        if (f || m) return `${(f || m).name} ${p.gender === "F" ? "की छोरी" : "को छोरा"}`;
        const sp = p.spouse_id ? byId.get(p.spouse_id) : undefined;
        if (sp) return `${sp.name} ${p.gender === "F" ? "की श्रीमती" : "का श्रीमान"}`;
        const kid = people.find((x)=>x.father_id === p.id || x.mother_id === p.id);
        return kid ? `${kid.name} ${p.gender === "F" ? "की आमा" : "का बुबा"}` : "";
    };
    const sub = (p)=>[
            who(p),
            rel[p.id],
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs))
        ].filter(Boolean).join(" · ");
    if (!q) {
        const by = new Map();
        people.forEach((p)=>{
            const b = rel[p.id] ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseTerm"])(rel[p.id]) : "";
            if (b) (by.get(b) || by.set(b, []).get(b)).push({
                p,
                sub: sub(p)
            });
        });
        [
            ...by.entries()
        ].sort((a, b)=>b[1].length - a[1].length).forEach(([t, rows])=>out.push({
                title: `${t} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(rows.length)})`,
                rows
            }));
        return out;
    }
    const byRel = new Map();
    people.forEach((p)=>{
        const t = rel[p.id];
        if (t && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseTerm"])(t).toLowerCase().includes(q)) (byRel.get((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseTerm"])(t)) || byRel.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseTerm"])(t), []).get((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseTerm"])(t))).push({
            p,
            sub: sub(p)
        });
    });
    byRel.forEach((rows, t)=>out.push({
            title: `${t} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(rows.length)})`,
            rows
        }));
    const shown = new Set(out.flatMap((s)=>s.rows.map((r)=>r.p.id)));
    const toks = words(q);
    const hits = people.filter((p)=>!shown.has(p.id)).map((p)=>({
            p,
            ...rank(p, toks)
        })).filter((x)=>x.r >= 0);
    const names = hits.filter((x)=>x.r < 2).sort((a, b)=>a.r - b.r).map((x)=>({
            p: x.p,
            sub: sub(x.p)
        }));
    const other = hits.filter((x)=>x.r === 2).map((x)=>({
            p: x.p,
            sub: [
                x.why,
                sub(x.p)
            ].filter(Boolean).join(" · ")
        }));
    if (names.length) out.push({
        title: `नाम (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(names.length)})`,
        rows: names
    });
    if (other.length) out.push({
        title: `अन्य विवरणमा (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["np"])(other.length)})`,
        rows: other
    });
    return out;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/stats.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Numbers for "पारिवारिक तथ्यांक". Pure functions of the people the viewer may see; every result keeps the ids behind it
// so a tap can open the member list, and says how many people it was worked out from (dates are often missing).
__turbopack_context__.s([
    "byGeneration",
    ()=>byGeneration,
    "dataHealth",
    ()=>dataHealth,
    "decadeSeries",
    ()=>decadeSeries,
    "educationLevels",
    ()=>educationLevels,
    "generationGap",
    ()=>generationGap,
    "householdSizes",
    ()=>householdSizes,
    "levelOf",
    ()=>levelOf,
    "livingByDecade",
    ()=>livingByDecade,
    "marriageAge",
    ()=>marriageAge,
    "notables",
    ()=>notables,
    "summary",
    ()=>summary,
    "topOccupations",
    ()=>topOccupations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/relations.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
;
;
const year = (s)=>parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(s)) || 0;
function summary(g, pool) {
    const ids = new Set(pool.map((p)=>p.id));
    const born = pool.filter((p)=>year(p.birth_bs)).sort((a, b)=>year(a.birth_bs) - year(b.birth_bs));
    const gens = new Set(pool.map((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["genNo"])(g, p.id)));
    const pairs = new Set();
    pool.forEach((p)=>g.spousesOf(p).forEach((s)=>ids.has(s) && pairs.add([
                p.id,
                s
            ].sort().join("|"))));
    const kids = pool.map((p)=>g.kidsOf(p).filter((c)=>ids.has(c.id)).length).filter((n)=>n > 0);
    return {
        total: pool.length,
        living: pool.filter((p)=>p.is_living).length,
        generations: gens.size,
        oldestBirth: born.length ? {
            year: year(born[0].birth_bs),
            id: born[0].id
        } : null,
        newestBirth: born.length ? {
            year: year(born[born.length - 1].birth_bs),
            id: born[born.length - 1].id
        } : null,
        couples: pairs.size,
        avgKids: kids.length ? kids.reduce((a, b)=>a + b, 0) / kids.length : null,
        withBirth: born.length
    };
}
function byGeneration(g, pool) {
    const m = new Map();
    pool.forEach((p)=>{
        const n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["genNo"])(g, p.id);
        (m.get(n) || m.set(n, []).get(n)).push(p.id);
    });
    return [
        ...m.entries()
    ].sort((a, b)=>a[0] - b[0]).map(([gen, ids])=>{
        const ys = ids.map((i)=>year(g.byId[i]?.birth_bs)).filter(Boolean);
        return {
            gen,
            ids,
            avgBirth: ys.length ? Math.round(ys.reduce((a, b)=>a + b, 0) / ys.length) : null,
            withBirth: ys.length
        };
    });
}
function generationGap(g, pool) {
    const ids = new Set(pool.map((p)=>p.id));
    const gaps = [];
    pool.forEach((c)=>{
        const f = c.father_id && ids.has(c.father_id) ? g.byId[c.father_id] : null;
        const a = year(f?.birth_bs);
        const b = year(c.birth_bs);
        if (a && b && b > a) gaps.push(b - a);
    });
    return gaps.length ? {
        years: Math.round(gaps.reduce((x, y)=>x + y, 0) / gaps.length * 10) / 10,
        pairs: gaps.length
    } : null;
}
function decadeSeries(pool) {
    const m = new Map();
    const row = (y)=>{
        const d = Math.floor(y / 10) * 10;
        return m.get(d) || m.set(d, {
            births: [],
            deaths: []
        }).get(d);
    };
    pool.forEach((p)=>{
        const b = year(p.birth_bs);
        if (b) row(b).births.push(p.id);
        const d = year(p.death_bs);
        if (d) row(d).deaths.push(p.id);
    });
    return [
        ...m.entries()
    ].sort((a, b)=>a[0] - b[0]).map(([decade, v])=>({
            decade,
            ...v
        }));
}
function householdSizes(g, pool) {
    const ids = new Set(pool.map((p)=>p.id));
    const B = {
        "०": [],
        "१": [],
        "२": [],
        "३": [],
        "४ वा बढी": []
    };
    const all = [];
    pool.forEach((p)=>{
        if (!g.spousesOf(p).length && !g.kidsOf(p).length) return; // unmarried without children: not a household
        const n = g.kidsOf(p).filter((c)=>ids.has(c.id)).length;
        B[n >= 4 ? "४ वा बढी" : [
            "०",
            "१",
            "२",
            "३"
        ][n]].push(p.id);
        all.push({
            id: p.id,
            n
        });
    });
    return {
        sizes: Object.entries(B),
        largest: all.sort((a, b)=>b.n - a.n).slice(0, 5).filter((x)=>x.n > 0)
    };
}
function dataHealth(pool) {
    const t = pool.length;
    const miss = (fn)=>pool.filter((p)=>!fn(p)).map((p)=>p.id);
    return [
        {
            label: "जन्म वर्ष",
            missing: miss((p)=>!!year(p.birth_bs)),
            total: t
        },
        {
            label: "जन्म मिति प्रमाणित",
            missing: miss((p)=>!!p.birth_exact),
            total: t
        },
        {
            label: "फोटो",
            missing: miss((p)=>!!p.photo_url),
            total: t
        },
        {
            label: "बुबा वा आमा जोडिएको",
            missing: miss((p)=>!!(p.father_id || p.mother_id)),
            total: t
        },
        {
            label: "ठेगाना / जन्मस्थान",
            missing: miss((p)=>!!(p.address || p.birth_place)),
            total: t
        },
        {
            label: "पेशा वा शिक्षा",
            missing: miss((p)=>!!(p.occupation || p.education)),
            total: t
        },
        {
            label: "दिवङ्गतको मृत्यु वर्ष",
            missing: pool.filter((p)=>!p.is_living && !year(p.death_bs)).map((p)=>p.id),
            total: pool.filter((p)=>!p.is_living).length
        }
    ];
}
function livingByDecade(pool) {
    const ys = pool.map((p)=>year(p.birth_bs)).filter(Boolean);
    if (!ys.length) return [];
    const lo = Math.floor(Math.min(...ys) / 10) * 10;
    const hi = Math.floor(Math.max(...ys, ...pool.map((p)=>year(p.death_bs))) / 10) * 10;
    const out = [];
    for(let d = lo; d <= hi; d += 10){
        const end = d + 9;
        out.push({
            decade: d,
            ids: pool.filter((p)=>{
                const b = year(p.birth_bs);
                const x = year(p.death_bs);
                return b && b <= end && (!x ? p.is_living !== false : x > end);
            }).map((p)=>p.id)
        });
    }
    return out;
}
// ---------------------------------------------------------------- work and learning
const LEVELS = [
    [
        "विद्यावारिधि (PhD)",
        /(पि\.?\s?एच|ph\.?\s?d|विद्यावारिधि|डक्टरेट)/i
    ],
    [
        "स्नातकोत्तर",
        /(स्नातकोत्तर|मास्टर|master|\bm\.?\s?(a|sc|ed|e|b\.?a|com|phil)\b|एम\.?\s?(ए|एस|एड|बी)|\bmba\b|emba)/i
    ],
    [
        "स्नातक",
        /(स्नातक|बैचलर|bachelor|\bb\.?\s?(a|sc|ed|e|b\.?s|b\.?a|com|tech)\b|बी\.?\s?(ए|एस|एड|ई|बी)|इन्जिनियर|engineer|mbbs|एमबीबीएस|डाक्टर|डाक्टर)/i
    ],
    [
        "उच्च माध्यमिक (+२)",
        /(\+\s?२|\+\s?2|प्लस\s?टु|११|१२|\b1[12]\b|उच्च माध्यमिक|intermediate|\ba\.?\s?level|प्रवीणता)/i
    ],
    [
        "माध्यमिक (SLC/SEE)",
        /(एस\.?\s?एल\.?\s?सी|slc|\bsee\b|एस\.?\s?ई\.?\s?ई|कक्षा\s?(८|९|१०|8|9|10)|दशौं|माध्यमिक)/i
    ],
    [
        "आधारभूत / प्राथमिक",
        /(कक्षा\s?[१-७1-7]|प्राथमिक|साक्षर|आधारभूत|primary)/i
    ]
];
function levelOf(text) {
    const t = (text || "").trim();
    if (!t) return null;
    return LEVELS.find(([, re])=>re.test(t))?.[0] ?? null;
}
function educationLevels(pool) {
    const m = new Map(LEVELS.map(([l])=>[
            l,
            []
        ]));
    const other = [];
    const empty = [];
    pool.forEach((p)=>{
        if (!(p.education || "").trim()) return void empty.push(p.id);
        const l = levelOf(p.education);
        if (l) m.get(l).push(p.id);
        else other.push(p.id);
    });
    return {
        levels: [
            ...m.entries()
        ].reverse().filter(([, v])=>v.length),
        other,
        empty
    };
}
const clean = (s)=>s.replace(/[.।]+$/g, "").replace(/\s+/g, " ").trim();
function topOccupations(pool, n = 8) {
    const m = new Map();
    pool.forEach((p)=>{
        (p.occupation || "").split(/[,;/\n]| र | and /).map(clean).filter(Boolean).forEach((o)=>{
            const k = o.toLowerCase();
            const e = m.get(k) || m.set(k, {
                label: o,
                ids: []
            }).get(k);
            if (!e.ids.includes(p.id)) e.ids.push(p.id);
        });
    });
    return [
        ...m.values()
    ].sort((a, b)=>b.ids.length - a.ids.length || a.label.localeCompare(b.label)).slice(0, n);
}
function marriageAge(pool) {
    const ages = {
        M: [],
        F: []
    };
    const dec = new Map();
    pool.forEach((p)=>{
        const m = year(p.marriage_bs);
        if (!m) return;
        (dec.get(Math.floor(m / 10) * 10) || dec.set(Math.floor(m / 10) * 10, []).get(Math.floor(m / 10) * 10)).push(p.id);
        const b = year(p.birth_bs);
        if (b && m > b + 10 && (p.gender === "M" || p.gender === "F")) ages[p.gender].push(m - b);
    });
    const avg = (a)=>a.length ? {
            avg: Math.round(a.reduce((x, y)=>x + y, 0) / a.length * 10) / 10,
            n: a.length
        } : null;
    return {
        male: avg(ages.M),
        female: avg(ages.F),
        byDecade: [
            ...dec.entries()
        ].sort((a, b)=>a[0] - b[0]).map(([decade, ids])=>({
                decade,
                ids
            }))
    };
}
function notables(pool, nowBs) {
    const out = [];
    const living = pool.filter((p)=>p.is_living !== false && year(p.birth_bs));
    const oldest = [
        ...living
    ].sort((a, b)=>year(a.birth_bs) - year(b.birth_bs))[0];
    if (oldest) out.push({
        label: "सबैभन्दा ठूला जीवित सदस्य",
        id: oldest.id,
        value: `जन्म ${year(oldest.birth_bs)} · करिब ${nowBs - year(oldest.birth_bs)} वर्ष`
    });
    const youngest = [
        ...living
    ].sort((a, b)=>year(b.birth_bs) - year(a.birth_bs))[0];
    if (youngest && youngest.id !== oldest?.id) out.push({
        label: "सबैभन्दा कान्छा सदस्य",
        id: youngest.id,
        value: `जन्म ${year(youngest.birth_bs)}`
    });
    const span = pool.filter((p)=>p.is_living === false && p.birth_exact && p.death_exact && year(p.birth_bs) && year(p.death_bs) > year(p.birth_bs)).sort((a, b)=>year(b.death_bs) - year(b.birth_bs) - (year(a.death_bs) - year(a.birth_bs)))[0];
    if (span) out.push({
        label: "सबैभन्दा लामो आयु (दुवै मिति प्रमाणित)",
        id: span.id,
        value: `${year(span.death_bs) - year(span.birth_bs)} वर्ष`
    });
    return out;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/template.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MAX_NEW_ROWS",
    ()=>MAX_NEW_ROWS,
    "SHEET",
    ()=>SHEET,
    "buildTemplate",
    ()=>buildTemplate,
    "parseTemplate",
    ()=>parseTemplate,
    "personLabels",
    ()=>personLabels,
    "templateName",
    ()=>templateName
]);
// Excel template: download pre-filled with the people the viewer may see, fill new rows, upload as add-requests.
// Excel's own protection and dropdowns are only guidance — every row is re-validated here and again at admin approval.
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/notice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/exporters.ts [app-client] (ecmascript)");
;
;
;
const SHEET = "वंशावली";
const LISTS = "Lists";
const MAX_NEW_ROWS = 300;
const BLANK_ROWS = 300;
const COLS = [
    "नाम",
    "लिङ्ग",
    "हजुरबुबा",
    "बुबा",
    "आमा",
    "जन्म मिति",
    "जन्म स्थान",
    "ठेगाना",
    "शिक्षा",
    "पेशा",
    "वैवाहिक अवस्था",
    "विवाह मिति",
    "पति/पत्नी",
    "सम्पर्क नम्बर",
    "अवस्था",
    "मृत्यु मिति",
    "मृत्यु स्थान",
    "email",
    "facebook link",
    "टिप्पणी",
    "id (नछुने)"
];
const C = Object.fromEntries(_c1 = COLS.map(_c = (c, i)=>[
        c,
        i + 1
    ]));
_c2 = C;
const WIDTH = {
    नाम: 24,
    हजुरबुबा: 22,
    बुबा: 34,
    आमा: 34,
    ठेगाना: 26,
    "पति/पत्नी": 24,
    "facebook link": 28,
    टिप्पणी: 30,
    "id (नछुने)": 10
};
const GENDER = [
    "पुरुष",
    "महिला",
    "अन्य"
];
const MARITAL = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARITAL_OPTIONS"].map(_c3 = (o)=>o.l); // विवाहित, अविवाहित, सम्बन्ध विच्छेद, थाहा नभएको
_c4 = MARITAL;
const STATE = [
    "जीवित",
    "दिवंगत"
];
function personLabels(g, ctx) {
    const label = {};
    const byLabel = {};
    const list = g.people.filter((p)=>ctx.can(p.id) && !p.name_only).sort((a, b)=>a.name.localeCompare(b.name, "ne") || a.id.localeCompare(b.id));
    for (const p of list){
        const f = p.father_id ? g.byId[p.father_id] : null;
        let l = `${p.name} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs) || "?"})${f ? " — बुबा: " + f.name : ""}`;
        if (byLabel[l]) {
            let n = 2;
            while(byLabel[`${l} #${n}`])n++;
            l = `${l} #${n}`;
        }
        label[p.id] = l;
        byLabel[l] = p.id;
    }
    return {
        label,
        byLabel
    };
}
const GNE = {
    M: "पुरुष",
    F: "महिला",
    O: "अन्य"
};
async function buildTemplate(g, ctx, signature) {
    const ExcelJS = (await __turbopack_context__.A("[project]/node_modules/exceljs/dist/exceljs.min.js [app-client] (ecmascript, async loader)")).default;
    const wb = new ExcelJS.Workbook();
    wb.creator = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"];
    wb.title = `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"]} — टेम्प्लेट`;
    wb.description = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"];
    const ws = wb.addWorksheet(SHEET, {
        views: [
            {
                state: "frozen",
                xSplit: 1,
                ySplit: 1
            }
        ]
    });
    const help = wb.addWorksheet("निर्देश");
    const ls = wb.addWorksheet(LISTS, {
        state: "hidden"
    });
    const { label } = personLabels(g, ctx);
    const people = g.people.filter((p)=>ctx.can(p.id) && !p.name_only).sort(g.byBirth);
    const ordered = Object.keys(label).sort((a, b)=>label[a].localeCompare(label[b], "ne"));
    // Lists sheet: A label, B id, C grandfather (paternal), F male labels, G female labels
    ls.getRow(1).values = [
        "label",
        "id",
        "grandfather",
        "",
        "",
        "male",
        "female"
    ];
    ordered.forEach((id, i)=>{
        const p = g.byId[id];
        const gf = p.father_id ? g.byId[p.father_id]?.father_id : null;
        const r = ls.getRow(i + 2);
        r.getCell(1).value = label[id];
        r.getCell(2).value = id;
        r.getCell(3).value = gf && ctx.can(gf) ? g.byId[gf]?.name || "" : "";
    });
    const males = ordered.filter((id)=>g.byId[id].gender === "M" || !g.byId[id].gender);
    const females = ordered.filter((id)=>g.byId[id].gender === "F" || !g.byId[id].gender);
    males.forEach((id, i)=>ls.getRow(i + 2).getCell(6).value = label[id]);
    females.forEach((id, i)=>ls.getRow(i + 2).getCell(7).value = label[id]);
    // header
    ws.columns = COLS.map((c)=>({
            header: c,
            width: WIDTH[c] ?? 16
        }));
    const head = ws.getRow(1);
    head.font = {
        bold: true,
        color: {
            argb: "FFFFFFFF"
        }
    };
    head.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: {
            argb: "FF1F6F78"
        }
    };
    head.alignment = {
        vertical: "middle",
        wrapText: true
    };
    head.height = 24;
    // existing people: read-only reference rows
    const textCols = [
        C["जन्म मिति"],
        C["विवाह मिति"],
        C["सम्पर्क नम्बर"],
        C["मृत्यु मिति"]
    ];
    const nameOf = (id)=>id && g.byId[id] && ctx.can(id) ? g.byId[id].name : "";
    let r = 2;
    for (const p of people){
        const private_ = ctx.isStaff || p.id === ctx.myPosId;
        const f = p.father_id ? g.byId[p.father_id] : null;
        const row = ws.getRow(r++);
        const vals = {
            नाम: p.name,
            लिङ्ग: GNE[p.gender || ""] || "",
            हजुरबुबा: f ? nameOf(f.father_id) : "",
            बुबा: nameOf(p.father_id),
            आमा: nameOf(p.mother_id),
            "जन्म मिति": p.birth_bs || "",
            "जन्म स्थान": p.birth_place || "",
            ठेगाना: p.address || "",
            शिक्षा: p.education || "",
            पेशा: p.occupation || "",
            "वैवाहिक अवस्था": (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["maritalLabel"])(p.marital_status) || (g.isMarriedP(p) ? "विवाहित" : "थाहा नभएको"),
            "विवाह मिति": p.marriage_bs || "",
            "पति/पत्नी": g.spousesOf(p).map(nameOf).filter(Boolean).join("; "),
            "सम्पर्क नम्बर": private_ ? p.phone || "" : "",
            अवस्था: p.is_living ? "जीवित" : "दिवंगत",
            "मृत्यु मिति": p.death_bs || "",
            "मृत्यु स्थान": p.death_place || "",
            email: private_ ? p.email || "" : "",
            "facebook link": p.facebook || "",
            टिप्पणी: p.notes || "",
            "id (नछुने)": p.id
        };
        COLS.forEach((c)=>{
            const cell = row.getCell(C[c]);
            cell.value = vals[c] ?? "";
            if (textCols.includes(C[c])) cell.numFmt = "@";
            cell.font = {
                color: {
                    argb: "FF5C6C70"
                }
            };
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: {
                    argb: "FFF1F4F4"
                }
            };
            cell.protection = {
                locked: true
            };
        });
    }
    const firstNew = r;
    const lastNew = r + BLANK_ROWS - 1;
    const lastMale = Math.max(2, males.length + 1);
    const lastFemale = Math.max(2, females.length + 1);
    for(; r <= lastNew; r++){
        const row = ws.getRow(r);
        COLS.forEach((c)=>{
            const cell = row.getCell(C[c]);
            cell.protection = {
                locked: c === "हजुरबुबा" || c === "email" || c === "id (नछुने)"
            };
            if (textCols.includes(C[c])) cell.numFmt = "@";
            if (c === "email") cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: {
                    argb: "FFE5E7E7"
                }
            };
        });
        const fcol = String.fromCharCode(64 + C["बुबा"]);
        row.getCell(C["हजुरबुबा"]).value = {
            formula: `IFERROR(VLOOKUP(${fcol}${r},${LISTS}!$A:$C,3,FALSE),"")`
        };
        const list = (col, items)=>ws.getCell(r, col).dataValidation = {
                type: "list",
                allowBlank: true,
                formulae: [
                    `"${items.join(",")}"`
                ],
                showErrorMessage: true,
                errorTitle: "गलत छनोट",
                error: "सूचीबाट छान्नुहोस्।"
            };
        list(C["लिङ्ग"], GENDER);
        list(C["वैवाहिक अवस्था"], MARITAL);
        list(C["अवस्था"], STATE);
        if (males.length) ws.getCell(r, C["बुबा"]).dataValidation = {
            type: "list",
            allowBlank: true,
            formulae: [
                `${LISTS}!$F$2:$F$${lastMale}`
            ],
            showErrorMessage: true,
            errorTitle: "बुबा",
            error: "सूचीबाट छान्नुहोस्। नभए खाली राखेर टिप्पणीमा लेख्नुहोस्।"
        };
        if (females.length) ws.getCell(r, C["आमा"]).dataValidation = {
            type: "list",
            allowBlank: true,
            formulae: [
                `${LISTS}!$G$2:$G$${lastFemale}`
            ],
            showErrorMessage: true,
            errorTitle: "आमा",
            error: "सूचीबाट छान्नुहोस्।"
        };
        for (const dc of [
            C["जन्म मिति"],
            C["विवाह मिति"],
            C["मृत्यु मिति"]
        ]){
            const L = String.fromCharCode(64 + dc);
            ws.getCell(r, dc).dataValidation = {
                type: "custom",
                allowBlank: true,
                formulae: [
                    `OR(${L}${r}="",AND(LEN(${L}${r})=10,MID(${L}${r},5,1)="-",MID(${L}${r},8,1)="-"))`
                ],
                showErrorMessage: true,
                errorTitle: "मिति",
                error: "वि.सं. मिति YYYY-MM-DD (जस्तै 2045-05-12; थाहा नभए 2045-00-00)।"
            };
        }
    }
    ws.getColumn(C["id (नछुने)"]).hidden = true;
    ws.autoFilter = {
        from: {
            row: 1,
            column: 1
        },
        to: {
            row: 1,
            column: COLS.length
        }
    };
    await ws.protect("", {
        selectLockedCells: true,
        selectUnlockedCells: true,
        formatColumns: true,
        formatRows: true,
        autoFilter: true,
        sort: false
    });
    help.getColumn(1).width = 120;
    [
        `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"]} — टेम्प्लेट`,
        "१. खैरो रङका माथिका पङ्क्ति तपाईंले हेर्न पाउने अहिलेका व्यक्ति हुन् — यी हेर्न मात्र हो (अहिले सच्याउन मिल्दैन)।",
        "२. नयाँ व्यक्ति थप्न सेतो खाली पङ्क्तिमा लेख्नुहोस्। नाम अनिवार्य छ।",
        "३. बुबा र आमा सूचीबाट छान्नुहोस् (नाम, जन्म साल र बुबाको नाम देखिन्छ)। हजुरबुबा आफैँ भरिन्छ।",
        "४. मिति वि.सं.मा YYYY-MM-DD ढाँचामा (थाहा नभए महिना/गते ०० राख्न मिल्छ, जस्तै 2045-00-00)।",
        "५. पति/पत्नी: नाम लेख्नुहोस्। एकभन्दा बढी भए ; ले छुट्याउनुहोस्। वैवाहिक अवस्था 'अविवाहित' भए यो खाली हुनुपर्छ। छोराछोरी, पति/पत्नी वा विवाह-चिन्ह भएकालाई 'विवाहित' मानिन्छ।",
        "६. 'id (नछुने)' स्तम्भ लुकेको छ — नछुनुहोस्, नमेट्नुहोस्।",
        "७. फाइल अपलोड गर्दा सीधै थपिँदैन: एडमिन बाहेकका सबैको लागि परिवर्तन-अनुरोध बन्छ र एडमिनले स्वीकृत गरेपछि मात्र लागू हुन्छ।",
        "८. Excel को सुरक्षा र सूची केवल मार्गदर्शन हो; अपलोडमा सबै कुरा फेरि जाँचिन्छ।",
        "९. email र (अरूको) फोन देखाइँदैन/आयात हुँदैन।",
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$notice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTICE"],
        ...signature ? [
            signature
        ] : []
    ].forEach((t, i)=>{
        const c = help.getRow(i + 1).getCell(1);
        c.value = t;
        c.alignment = {
            wrapText: true
        };
        if (i === 0) c.font = {
            bold: true,
            size: 14
        };
    });
    if (signature) wb.company = signature;
    void firstNew;
    const buf = await wb.xlsx.writeBuffer();
    return new Blob([
        buf
    ], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
}
const templateName = ()=>`baral-banshabrikshya-template-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stamp"])()}.xlsx`;
const txt = (v)=>{
    if (v == null) return "";
    if (v instanceof Date) return `${v.getUTCFullYear()}-${String(v.getUTCMonth() + 1).padStart(2, "0")}-${String(v.getUTCDate()).padStart(2, "0")}`;
    if (typeof v === "object") {
        const o = v;
        if (o.richText) return o.richText.map((t)=>t.text).join("").trim();
        if ("result" in o) return txt(o.result);
        if (o.text != null) return txt(o.text);
        if (o.hyperlink) return o.hyperlink;
        return "";
    }
    return String(v).trim();
};
async function parseTemplate(file, g, ctx) {
    const ExcelJS = (await __turbopack_context__.A("[project]/node_modules/exceljs/dist/exceljs.min.js [app-client] (ecmascript, async loader)")).default;
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(await file.arrayBuffer());
    const ws = wb.getWorksheet(SHEET);
    if (!ws) throw new Error(`'${SHEET}' शीट भेटिएन — साइटबाट डाउनलोड गरेको टेम्प्लेट प्रयोग गर्नुहोस्।`);
    const hdr = COLS.map((_, i)=>txt(ws.getRow(1).getCell(i + 1).value));
    if (hdr[C["नाम"] - 1] !== "नाम" || hdr[C["बुबा"] - 1] !== "बुबा" || hdr[COLS.length - 1] !== COLS[COLS.length - 1]) throw new Error("शीर्षक पङ्क्ति फेरिएको छ — टेम्प्लेटको पहिलो पङ्क्ति नबदल्नुहोस्।");
    const { byLabel } = personLabels(g, ctx);
    const drafts = [];
    const errors = [];
    let editedExisting = 0;
    const gmap = {
        पुरुष: "M",
        महिला: "F",
        अन्य: "O"
    };
    const seenNew = new Set();
    ws.eachRow({
        includeEmpty: false
    }, (row, n)=>{
        if (n === 1) return;
        const v = (c)=>txt(row.getCell(C[c]).value);
        const id = v("id (नछुने)");
        if (id) {
            const p = g.byId[id];
            if (p && ctx.can(id) && p.name !== v("नाम")) editedExisting++;
            return;
        }
        const name = v("नाम");
        const others = COLS.filter((c)=>c !== "नाम" && c !== "हजुरबुबा" && c !== "id (नछुने)" && c !== "email").some((c)=>v(c));
        if (!name) {
            if (others) errors.push({
                row: n,
                msg: "नाम खाली छ"
            });
            return;
        }
        const err = (m)=>errors.push({
                row: n,
                msg: `${name}: ${m}`
            });
        if (drafts.length + errors.length >= MAX_NEW_ROWS) return;
        const payload = {
            name: name.replace(/\s+/g, " ")
        };
        let bad = false;
        const gl = v("लिङ्ग");
        if (gl) {
            if (!gmap[gl]) {
                err(`लिङ्ग "${gl}" मान्य छैन`);
                bad = true;
            } else payload.gender = gmap[gl];
        }
        for (const [col, key, want] of [
            [
                "बुबा",
                "father_id",
                "M"
            ],
            [
                "आमा",
                "mother_id",
                "F"
            ]
        ]){
            const l = v(col);
            if (!l) continue;
            const pid = byLabel[l];
            if (!pid) {
                err(`${col} "${l}" सूचीमा छैन — सूचीबाट छान्नुहोस्`);
                bad = true;
                continue;
            }
            const q = g.byId[pid];
            if (q.gender && q.gender !== want) {
                err(`${col} को लिङ्ग मिलेन`);
                bad = true;
                continue;
            }
            payload[key] = pid;
        }
        for (const [col, key] of [
            [
                "जन्म मिति",
                "birth_bs"
            ],
            [
                "विवाह मिति",
                "marriage_bs"
            ],
            [
                "मृत्यु मिति",
                "death_bs"
            ]
        ]){
            const d = v(col);
            if (!d) continue;
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DATE_RE"].test(d)) {
                err(`${col} "${d}" YYYY-MM-DD हुनुपर्छ`);
                bad = true;
            } else payload[key] = d;
        }
        const state = v("अवस्था");
        const dead = state === "दिवंगत" || !state && !!payload.death_bs;
        payload.is_living = !dead;
        if (!dead && (payload.death_bs || v("मृत्यु स्थान"))) {
            err("जीवित व्यक्तिको मृत्यु विवरण राखिएको छ");
            bad = true;
        }
        const marital = v("वैवाहिक अवस्था");
        const sp = v("पति/पत्नी");
        if (marital === "अविवाहित" && sp) {
            err("अविवाहित भनेर पति/पत्नी लेखिएको छ");
            bad = true;
        }
        const ms = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARITAL_OPTIONS"].find((o)=>o.l === marital);
        if (marital && !ms) {
            err(`वैवाहिक अवस्था "${marital}" मान्य छैन`);
            bad = true;
        } else if (ms) payload.marital_status = ms.v;
        if (sp) payload.spouse_name = sp.split(/\s*[;|；]\s*/)[0];
        const fb = v("facebook link");
        if (fb && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fbOk"])(fb)) {
            err("Facebook लिंक https://facebook.com/… जस्तो हुनुपर्छ");
            bad = true;
        } else if (fb) payload.facebook = fb;
        const phone = v("सम्पर्क नम्बर");
        if (phone && !/^[0-9+\-\s()]{6,20}$/.test(phone)) {
            err("फोन नम्बर मिलेन");
            bad = true;
        } else if (phone) payload.phone = phone;
        for (const [col, key] of [
            [
                "जन्म स्थान",
                "birth_place"
            ],
            [
                "ठेगाना",
                "address"
            ],
            [
                "शिक्षा",
                "education"
            ],
            [
                "पेशा",
                "occupation"
            ],
            [
                "मृत्यु स्थान",
                "death_place"
            ],
            [
                "टिप्पणी",
                "notes"
            ]
        ]){
            const x = v(col);
            if (x.length > 500) {
                err(`${col} धेरै लामो छ`);
                bad = true;
            } else if (x) payload[key] = x;
        }
        const dup = `${name}|${payload.birth_bs || ""}|${payload.father_id || ""}`;
        if (seenNew.has(dup)) {
            err("यही व्यक्ति फाइलमा दोहोरिएको छ");
            bad = true;
        }
        seenNew.add(dup);
        const exists = g.people.some((p)=>ctx.can(p.id) && p.name === name && (p.birth_bs || "") === String(payload.birth_bs || "") && (p.father_id || "") === String(payload.father_id || ""));
        if (exists) {
            err("यही नाम, जन्म मिति र बुबा भएको व्यक्ति पहिले नै छ");
            bad = true;
        }
        if (bad) return;
        const f = payload.father_id ? g.byId[String(payload.father_id)] : null;
        const m = payload.mother_id ? g.byId[String(payload.mother_id)] : null;
        drafts.push({
            row: n,
            payload,
            brief: [
                f && "बुबा: " + f.name,
                m && "आमा: " + m.name,
                payload.spouse_name && "पति/पत्नी: " + payload.spouse_name,
                payload.birth_bs
            ].filter(Boolean).join(" · ") || "—"
        });
    });
    if (drafts.length + errors.length > MAX_NEW_ROWS) errors.push({
        row: 0,
        msg: `एकपटकमा अधिकतम ${MAX_NEW_ROWS} नयाँ व्यक्ति — बाँकी अर्को फाइलमा`
    });
    return {
        drafts,
        errors,
        editedExisting
    };
}
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "C$Object.fromEntries$COLS.map");
__turbopack_context__.k.register(_c1, "C$Object.fromEntries");
__turbopack_context__.k.register(_c2, "C");
__turbopack_context__.k.register(_c3, "MARITAL$MARITAL_OPTIONS.map");
__turbopack_context__.k.register(_c4, "MARITAL");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/text.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DATE_RE",
    ()=>DATE_RE,
    "FIELDS",
    ()=>FIELDS,
    "LABEL",
    ()=>LABEL,
    "MARITAL_OPTIONS",
    ()=>MARITAL_OPTIONS,
    "MONTHS_NE",
    ()=>MONTHS_NE,
    "XL",
    ()=>XL,
    "ageN",
    ()=>ageN,
    "autoMarital",
    ()=>autoMarital,
    "bsNow",
    ()=>bsNow,
    "bsYear",
    ()=>bsYear,
    "composeDate",
    ()=>composeDate,
    "dispName",
    ()=>dispName,
    "dropSharedSurname",
    ()=>dropSharedSurname,
    "fbOk",
    ()=>fbOk,
    "maritalLabel",
    ()=>maritalLabel,
    "match",
    ()=>match,
    "na",
    ()=>na,
    "np",
    ()=>np,
    "oppositeGender",
    ()=>oppositeGender,
    "skel",
    ()=>skel,
    "surnameOf",
    ()=>surnameOf,
    "wifeNames",
    ()=>wifeNames,
    "withFatherSurname",
    ()=>withFatherSurname,
    "yr",
    ()=>yr
]);
// Text, search and Bikram Sambat date helpers (ported from the original app.js).
const DEVA = "०१२३४५६७८९";
const np = (n)=>String(n).replace(/\d/g, (d)=>DEVA[+d]);
const na = (s)=>String(s ?? "").replace(/[०-९]/g, (d)=>String(DEVA.indexOf(d)));
const yr = (s)=>(s || "").slice(0, 4);
const LABEL = {
    name: "नाम ",
    gender: "लिङ्ग ",
    father_id: "बुबा ",
    mother_id: "आमा ",
    spouse_id: "पति/पत्नी ",
    father_name: "बुबा (नयाँ नाम) ",
    mother_name: "आमा (नयाँ नाम) ",
    spouse_name: "पति/पत्नी (नयाँ नाम) ",
    is_living: "जीवित ",
    birth_bs: "जन्म मिति (BS) ",
    death_bs: "मृत्यु मिति (BS) ",
    phone: "फोन ",
    address: "ठेगाना ",
    notes: "टिप्पणी ",
    maiden_name: "विवाहअघिको थर (Maiden) ",
    married_name: "विवाहपछिको थर (Married) ",
    birth_place: "जन्म स्थान ",
    death_place: "मृत्यु स्थान ",
    education: "शिक्षा ",
    occupation: "पेशा ",
    marriage_bs: "विवाह मिति (BS) ",
    birth_exact: "जन्म मिति प्रमाणित ",
    death_exact: "मृत्यु मिति प्रमाणित ",
    marriage_exact: "विवाह मिति प्रमाणित ",
    birth_time: "जन्म समय ",
    divorce_bs: "सम्बन्ध विच्छेद मिति ",
    divorce_exact: "सम्बन्ध विच्छेद मिति प्रमाणित ",
    death_tithi: "मृत्यु तिथि ",
    death_reason: "मृत्युको कारण ",
    marital_status: "बैवाहिक स्थिति ",
    organization: "कार्यरत संस्था ",
    photo_url: "प्रोफाइल फोटो "
};
const XL = {
    places: "ठेगाना",
    documents: "कागजात (PDF)",
    highlights: "जीवन-विवरण",
    facebook: "Facebook लिंक",
    add_spouse_id: "अर्को पति/पत्नी",
    add_spouse_name: "अर्को पति/पत्नी (नयाँ नाम)"
};
const FIELDS = Object.keys(LABEL).filter(_c = (k)=>k !== "photo_url");
_c1 = FIELDS;
const MARITAL_OPTIONS = [
    {
        v: "married",
        l: "विवाहित"
    },
    {
        v: "unmarried",
        l: "अविवाहित"
    },
    {
        v: "divorced",
        l: "सम्बन्ध विच्छेद"
    },
    {
        v: "unknown",
        l: "थाहा नभएको"
    }
];
function autoMarital(o) {
    const st = o.stored && o.stored !== "unknown" ? o.stored : "";
    if (o.hasSpouse) return st === "divorced" ? "divorced" : "married";
    if (st) return st;
    const a = ageN(o.birth, o.living === false ? o.death || null : null);
    return a != null && a < 18 ? "unmarried" : "unknown";
}
const maritalLabel = (v)=>MARITAL_OPTIONS.find((o)=>o.v === v)?.l || "";
const oppositeGender = (g)=>g === "M" ? "F" : g === "F" ? "M" : "";
// Devanagari → rough Latin skeleton so that "ram" matches "राम".
const DM = {
    "क": "k",
    "ख": "k",
    "ग": "g",
    "घ": "g",
    "ङ": "n",
    "च": "c",
    "छ": "c",
    "ज": "j",
    "झ": "j",
    "ञ": "n",
    "ट": "t",
    "ठ": "t",
    "ड": "d",
    "ढ": "d",
    "ण": "n",
    "त": "t",
    "थ": "t",
    "द": "d",
    "ध": "d",
    "न": "n",
    "प": "p",
    "फ": "p",
    "ब": "b",
    "भ": "b",
    "म": "m",
    "य": "y",
    "र": "r",
    "ल": "l",
    "व": "b",
    "श": "s",
    "ष": "s",
    "स": "s",
    "ह": "h",
    "ऋ": "r",
    "ृ": "r",
    "ळ": "l"
};
function skel(input) {
    const s = String(input || "").toLowerCase().replace(/ज्ञ/g, "gy");
    let o = "";
    for (const ch of s)o += DM[ch] ?? (/[a-z]/.test(ch) ? ch : "");
    return o.replace(/chh|ch/g, "c").replace(/([kgjtdpb])h/g, "$1").replace(/sh/g, "s").replace(/x/g, "ks").replace(/f/g, "p").replace(/[vw]/g, "b").replace(/z/g, "j").replace(/q/g, "k").replace(/[aeiou]/g, "");
}
function match(text, q) {
    const t = String(text || "").toLowerCase();
    if (t.includes(q)) return true;
    if (!/[a-z]/.test(q)) return false;
    const k = skel(q);
    return !!k && skel(t).includes(k);
}
const surnameOf = (n)=>{
    const w = String(n || "").trim().split(/\s+/).filter(Boolean);
    return w.length > 1 ? w[w.length - 1] : "";
};
const dropSharedSurname = (name, nextName)=>{
    const sn = surnameOf(name);
    return sn && sn === surnameOf(nextName) ? name.trim().slice(0, name.trim().length - sn.length).trim() : name;
};
const withFatherSurname = (name, fatherName)=>{
    const n = name.trim();
    const s = surnameOf(fatherName);
    return n && s && !/\s/.test(n) ? `${n} ${s}` : n;
};
function wifeNames(nameIn, maiden, marriedIn, hs) {
    const name = String(nameIn || "").trim();
    const married = String(marriedIn || "").trim();
    if (!name || !hs) return null;
    let base = name;
    if (married && base.endsWith(" " + married)) base = base.slice(0, -(married.length + 1)).trim();
    const w = base.split(/\s+/);
    if (w.length > 1 && w[w.length - 1] === hs) {
        return {
            name: base,
            maiden_name: maiden || (w.length > 2 ? w[w.length - 2] : ""),
            married_name: hs
        };
    }
    return {
        name: base + " " + hs,
        maiden_name: maiden || (w.length > 1 ? w[w.length - 1] : ""),
        married_name: hs
    };
}
const fbOk = (u)=>/^https:\/\/((www|m|web)\.)?(facebook|fb)\.com\//i.test(u || "");
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function bsNow(now = new Date()) {
    const y0 = now.getFullYear();
    const s0 = new Date(y0, 3, 14);
    const ok = now >= s0;
    const st = ok ? s0 : new Date(y0 - 1, 3, 14);
    const df = Math.floor((now.getTime() - st.getTime()) / 864e5);
    return [
        ok ? y0 + 57 : y0 + 56,
        Math.min(12, Math.floor(df / 30.4) + 1),
        Math.floor(df % 30.4) + 1
    ];
}
function bsYear(now = new Date()) {
    return now.getFullYear() + (now.getMonth() > 3 || now.getMonth() === 3 && now.getDate() >= 14 ? 57 : 56);
}
const parts = (x)=>String(x || "").split("-").map((v)=>parseInt(v) || 0);
function ageN(b, d, now) {
    const [y, m, g] = parts(b);
    if (!y) return null;
    const [ey, em, eg] = d ? parts(d) : bsNow(now);
    if (!ey || ey < y) return null;
    let a = ey - y;
    if (m && em && (em < m || em === m && g && eg && eg < g)) a--;
    return Math.max(0, a);
}
const MONTHS_NE = [
    "बैशाख",
    "जेठ",
    "असार",
    "श्रावण",
    "भदौ",
    "आश्विन",
    "कार्तिक",
    "मंसिर",
    "पौष",
    "माघ",
    "फागुन",
    "चैत"
];
function composeDate(y, m, d) {
    const yy = na(y).replace(/\D/g, "").slice(0, 4);
    const z = (n)=>String(n).padStart(2, "0");
    return yy ? `${yy}-${m ? z(m) : "00"}-${d ? z(d) : "00"}` : "";
}
function dispName(p, compact = false) {
    if (p.is_living !== false || /^(स्वर्गीय|स्व\.)\s/.test(p.name)) return p.name;
    return (compact ? "स्व. " : "स्वर्गीय ") + p.name;
}
var _c, _c1;
__turbopack_context__.k.register(_c, "FIELDS$Object.keys(LABEL).filter");
__turbopack_context__.k.register(_c1, "FIELDS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/tithi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "elongation",
    ()=>elongation,
    "moonLon",
    ()=>moonLon,
    "panchangAt",
    ()=>panchangAt,
    "panchangOn",
    ()=>panchangOn,
    "sameTithi",
    ()=>sameTithi,
    "sunLon",
    ()=>sunLon,
    "sunSidereal",
    ()=>sunSidereal,
    "sunrise",
    ()=>sunrise,
    "tithiLabel",
    ()=>tithiLabel
]);
// Lunar day (तिथि) and lunar month from astronomy — enough to find a श्राद्ध (death-anniversary) tithi every year.
//
// The day's tithi is the one running at sunrise (06:00 Nepal time). Sun and Moon positions use the low-precision
// formulas of the Astronomical Almanac (Moon ≈ 0.3°, i.e. about half an hour of tithi time), so a tithi that begins or
// ends within roughly an hour of sunrise can differ by one day from a printed पञ्चाङ्ग. The result is therefore shown
// as a reminder ("अनुमानित"), never as a ruling.
const RAD = Math.PI / 180;
const mod = (x, m)=>(x % m + m) % m;
/** Julian Day of a UTC instant. */ const jd = (t)=>t.getTime() / 864e5 + 2440587.5;
const T = (j)=>(j - 2451545.0) / 36525;
_c = T;
function sunLon(j) {
    const t = T(j);
    const L0 = 280.46 + 36000.77 * t;
    const M = (357.528 + 35999.05 * t) * RAD;
    return mod(L0 + 1.915 * Math.sin(M) + 0.02 * Math.sin(2 * M), 360);
}
function moonLon(j) {
    const t = T(j);
    const s = (a, b)=>Math.sin((a + b * t) * RAD);
    return mod(218.32 + 481267.881 * t + 6.29 * s(135.0, 477198.87) - 1.27 * s(259.3, -413335.36) + 0.66 * s(235.7, 890534.22) + 0.21 * s(269.9, 954397.74) - 0.19 * s(357.5, 35999.05) - 0.11 * s(186.5, 966404.03), 360);
}
/** Lahiri ayanamsa (degrees). */ const ayanamsa = (j)=>23.853 + 0.01397 * ((j - 2451545.0) / 365.25);
const sunSidereal = (j)=>mod(sunLon(j) - ayanamsa(j), 360);
const elongation = (j)=>mod(moonLon(j) - sunLon(j), 360);
/** Instant (Julian day) of the new moon at or before `j`. */ function newMoonBefore(j) {
    let x = j - elongation(j) / 360 * 29.53;
    for(let i = 0; i < 5; i++){
        const e = elongation(x);
        x -= (e > 180 ? e - 360 : e) / 12.19;
    }
    return x > j ? x - 29.53 : x;
}
const sunrise = (y, m, d)=>Date.UTC(y, m - 1, d, 0, 15) / 864e5 + 2440587.5;
function panchangAt(j) {
    const tithi = Math.floor(elongation(j) / 12) + 1;
    const nm = newMoonBefore(j);
    const month = Math.floor(sunSidereal(nm) / 30);
    const next = newMoonBefore(nm + 29.53 + 1.5); // the new moon that ends this lunar month
    return {
        tithi,
        month,
        adhik: Math.floor(sunSidereal(next) / 30) === month
    };
}
const panchangOn = (y, m, d)=>panchangAt(sunrise(y, m, d));
const MONTHS = [
    "वैशाख",
    "ज्येष्ठ",
    "आषाढ",
    "श्रावण",
    "भाद्र",
    "आश्विन",
    "कार्तिक",
    "मार्गशीर्ष",
    "पौष",
    "माघ",
    "फाल्गुन",
    "चैत्र"
];
const NAMES = [
    "प्रतिपदा",
    "द्वितीया",
    "तृतीया",
    "चतुर्थी",
    "पञ्चमी",
    "षष्ठी",
    "सप्तमी",
    "अष्टमी",
    "नवमी",
    "दशमी",
    "एकादशी",
    "द्वादशी",
    "त्रयोदशी",
    "चतुर्दशी"
];
function tithiLabel(p) {
    const krishna = p.tithi > 15;
    const n = (p.tithi - 1) % 15 + 1;
    const name = n === 15 ? krishna ? "औंसी" : "पूर्णिमा" : NAMES[n - 1];
    return `${MONTHS[(p.month + (krishna ? 1 : 0)) % 12]} ${krishna ? "कृष्ण" : "शुक्ल"} ${name}`;
}
const sameTithi = (a, b)=>!a.adhik && !b.adhik && a.tithi === b.tithi && a.month === b.month;
var _c;
__turbopack_context__.k.register(_c, "T");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/vansh/worldMap.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Land outline of the world for the "विदेश" map — Natural Earth 110m (public domain) via the `world-atlas` data set, simplified to ~1° steps.
// Plain equirectangular: x = lon + 180, y = 84 − lat (latitudes below −60 are cut, nobody lives there). viewBox is "0 0 360 144".
__turbopack_context__.s([
    "WORLD_H",
    ()=>WORLD_H,
    "WORLD_PATH",
    ()=>WORLD_PATH,
    "WORLD_W",
    ()=>WORLD_W,
    "worldXY",
    ()=>worldXY
]);
const WORLD_W = 360;
const WORLD_H = 144;
const worldXY = (lat, lon)=>[
        lon + 180,
        84 - lat
    ];
const WORLD_PATH = "M219 89L219 90L219 91L219 92L220 93L220 94L220 96L221 98L220 99L219 101L217 102L216 103L215 104L215 105L216 107L215 108L213 109L213 111L212 112L212 113L211 114L209 116L207 117L206 118L205 118L204 118L202 118L200 119L199 118L198 117L198 116L198 115L196 113L195 111L195 109L194 108L194 107L193 105L193 104L192 102L192 101L192 99L193 98L193 96L194 95L193 94L193 93L193 91L192 90L191 88L190 87L189 85L189 84L190 82L189 80L188 80L187 80L186 80L185 78L184 78L182 78L179 79L178 79L177 79L175 79L174 79L172 80L171 79L170 78L169 77L167 76L167 75L166 74L165 73L164 72L163 71L163 70L163 68L164 67L164 65L163 63L163 62L164 61L165 60L165 58L166 57L167 56L168 56L170 55L170 54L170 53L171 51L172 50L174 49L175 48L176 49L178 49L179 48L181 48L183 47L185 47L186 47L188 47L190 47L191 47L191 48L191 49L190 50L191 51L193 51L194 51L195 52L197 53L198 53L199 54L200 53L200 52L202 51L203 51L204 52L205 52L206 52L208 53L210 53L211 52L212 53L214 53L215 52L215 50L216 49L216 47L215 47L213 48L211 47L209 47L207 46L207 45L207 44L209 44L211 43L212 42L214 42L215 42L217 43L218 43L220 43L222 42L221 41L220 41L219 40L218 39L218 38L219 37L217 37L216 37L215 38L217 39L215 39L214 40L212 39L214 38L212 38L210 38L210 39L209 40L208 41L209 43L208 43L206 44L205 43L204 43L203 44L203 45L204 46L203 47L202 47L201 46L200 45L199 44L199 43L198 42L197 41L195 40L194 39L193 38L192 39L194 40L195 42L197 43L198 44L197 44L197 45L196 46L196 44L195 43L194 43L192 42L191 42L190 40L189 40L188 40L187 41L185 41L183 41L183 42L182 43L181 43L180 44L180 45L179 46L178 47L177 47L175 48L174 48L173 47L171 47L171 46L171 45L171 43L171 42L171 41L172 40L173 40L175 40L176 41L178 41L179 38L178 37L176 36L177 35L178 35L178 34L181 34L183 33L184 32L185 31L186 30L188 30L189 29L188 27L189 27L191 26L190 27L190 29L191 30L193 30L194 30L195 30L196 29L198 29L199 30L200 29L201 29L201 27L203 26L204 27L204 26L203 25L205 25L206 24L208 25L209 24L208 23L206 24L204 24L203 24L201 23L201 21L202 20L205 19L204 18L202 18L201 19L200 20L198 21L197 23L199 24L198 25L196 27L195 28L193 29L192 27L191 25L188 26L187 26L186 25L185 24L185 22L186 21L189 21L191 20L192 18L195 16L196 15L199 14L201 14L203 14L205 13L206 13L208 13L211 14L210 14L211 14L214 15L217 15L220 16L221 17L220 18L218 18L214 17L215 18L215 20L216 20L217 19L220 19L222 18L224 18L224 17L223 15L226 16L226 17L228 17L230 16L234 15L235 16L237 16L239 15L240 16L241 15L240 14L244 14L245 15L249 16L248 15L247 15L247 13L249 12L249 11L253 11L252 13L253 14L253 15L254 16L251 18L252 18L254 17L255 16L255 15L254 14L254 13L253 13L255 12L256 13L258 12L260 12L261 12L261 11L262 10L265 10L267 10L267 9L268 9L270 8L273 8L276 8L279 8L281 8L282 7L284 6L286 7L285 7L287 7L288 7L291 7L293 8L293 9L290 10L292 10L294 11L296 10L299 10L303 11L305 10L307 10L309 11L310 13L311 13L312 12L314 13L316 12L317 13L320 13L319 12L320 11L330 12L333 13L337 13L339 13L340 14L341 15L342 14L344 14L346 15L348 14L350 15L351 15L350 14L354 14L356 14L359 15L360 15L362 16L365 17L368 17L370 18L367 19L367 20L365 19L364 19L363 18L362 19L360 18L359 19L357 19L359 21L357 21L355 22L352 23L351 24L349 23L346 24L345 24L344 24L342 26L343 26L343 28L342 29L340 30L340 31L339 31L337 33L336 31L335 29L336 27L337 26L338 26L340 25L342 24L344 23L344 21L343 22L340 23L339 22L337 23L334 24L333 25L331 25L330 24L329 25L325 25L322 25L319 27L315 29L317 29L318 30L320 30L321 31L321 33L321 34L320 36L319 37L317 39L316 40L314 41L312 41L311 41L310 42L309 43L308 44L308 45L309 47L309 48L308 49L306 50L307 48L306 47L306 46L305 45L304 44L303 44L301 45L302 44L301 43L300 44L298 45L298 46L300 47L301 46L302 47L301 47L300 48L300 50L301 52L302 53L302 54L302 56L300 57L300 58L299 59L297 60L296 61L295 61L293 62L292 62L290 64L290 63L289 62L287 63L286 64L286 66L287 67L289 69L289 71L289 72L287 74L286 74L285 75L285 74L283 73L283 72L281 71L279 73L279 75L280 76L281 77L282 78L283 79L283 80L284 81L284 83L283 82L281 81L281 80L280 79L280 78L279 76L278 75L278 73L278 72L278 70L278 69L278 68L277 68L275 68L274 68L275 67L274 65L272 63L272 62L270 61L270 62L268 62L267 63L266 64L265 65L264 66L262 67L261 68L260 69L260 70L260 72L260 74L259 74L258 76L257 75L256 74L255 72L255 70L254 68L253 66L253 65L253 64L251 63L249 62L248 60L247 59L245 59L243 59L241 59L240 59L239 58L237 58L237 57L236 57L235 58L233 57L232 56L231 55L230 54L229 54L228 55L229 56L230 57L231 59L232 58L231 59L233 60L234 60L235 59L236 58L236 59L237 60L239 60L239 61L239 63L238 64L238 65L237 65L236 66L235 67L234 67L232 68L231 69L230 69L229 70L227 70L226 71L225 71L223 71L223 70L223 69L223 68L222 67L221 65L220 64L219 63L219 61L218 60L217 60L217 58L216 57L215 56L215 55L214 56L213 56L212 54L213 55L213 56L214 58L215 59L216 60L217 62L217 63L217 64L217 65L218 66L219 67L220 69L221 70L222 71L223 72L223 73L225 74L227 73L228 73L229 73L231 72L231 73L231 75L230 76L229 77L229 79L228 80L227 81L226 82L224 83L223 84L222 85L221 86L220 87L220 88ZM39 14L41 15L42 15L44 15L46 14L47 14L49 14L50 14L52 14L54 15L56 14L57 14L59 14L60 15L62 15L64 15L66 16L65 16L67 16L69 16L71 17L72 16L71 16L73 15L75 15L76 16L77 16L79 16L80 16L82 16L82 15L84 16L85 16L86 15L85 14L84 14L84 13L85 12L86 12L87 13L88 14L89 15L91 15L92 15L93 17L94 16L94 15L96 14L97 14L99 15L98 16L99 17L97 18L95 18L94 18L93 19L92 20L90 20L89 21L88 21L87 22L86 23L85 25L87 25L88 27L89 27L91 27L93 28L94 28L95 29L97 29L98 30L99 32L100 33L101 31L101 30L102 29L103 28L103 27L101 25L103 24L102 22L104 22L106 22L108 22L110 23L111 25L112 26L114 25L115 24L116 25L117 26L119 27L120 28L122 29L123 30L124 31L124 32L123 33L121 33L120 34L118 34L116 34L115 34L113 34L111 35L110 36L109 37L111 36L113 35L115 35L115 36L115 37L117 38L118 38L119 37L120 38L119 39L117 39L115 40L114 40L116 39L114 39L113 39L112 40L110 40L109 42L110 42L109 43L108 43L106 43L108 43L107 43L106 44L105 45L105 46L104 45L103 46L104 47L104 48L103 49L101 50L100 51L99 53L99 54L99 56L100 57L100 59L98 58L97 57L97 55L96 54L95 54L94 54L92 54L91 54L91 55L89 55L88 54L86 54L84 55L83 56L83 57L82 59L82 61L83 63L83 64L84 65L86 66L87 65L89 65L89 64L90 63L91 63L93 62L93 64L92 65L92 66L92 67L92 68L94 68L95 68L96 69L97 70L96 71L96 72L97 74L97 74L99 75L100 75L101 75L103 75L104 75L105 73L106 73L107 72L108 72L108 73L108 74L109 73L110 73L111 73L112 73L114 73L115 74L117 73L118 73L119 75L120 76L122 77L122 78L124 78L126 78L127 79L128 79L129 80L129 82L129 84L131 84L133 85L135 86L135 87L137 86L139 87L140 87L141 88L143 89L144 89L145 91L145 93L143 95L142 96L142 97L141 100L141 101L140 102L140 104L139 105L138 106L137 107L135 107L134 108L132 109L132 110L132 111L131 113L129 115L128 116L127 117L126 118L125 119L124 119L122 118L123 120L122 122L121 123L119 123L118 123L118 124L116 125L115 125L116 126L115 127L114 129L113 130L113 131L114 132L113 133L112 134L111 135L112 136L111 136L109 137L109 138L107 138L106 137L105 136L105 135L104 133L106 131L104 131L105 130L106 128L107 128L107 126L106 127L106 126L106 124L106 122L106 121L107 120L108 118L109 116L108 115L109 113L109 112L109 110L110 108L110 105L110 104L110 102L109 102L107 100L105 99L104 98L103 96L102 94L101 92L100 91L99 90L99 89L100 87L100 86L99 85L100 84L101 83L102 81L102 81L103 79L103 78L102 77L102 76L101 75L100 76L99 77L98 76L97 76L96 75L95 74L94 74L94 73L93 72L92 71L91 71L89 70L88 70L87 68L85 68L84 68L83 68L81 67L79 67L78 66L77 66L75 65L74 64L74 62L73 60L72 59L71 58L70 57L69 56L68 56L67 54L67 53L66 52L65 54L66 55L67 56L68 57L69 59L70 60L71 61L69 60L68 59L68 58L67 57L65 56L66 55L64 54L64 53L63 51L62 50L61 50L60 50L58 48L57 46L56 45L56 44L56 42L56 40L56 38L56 37L55 36L57 36L55 34L53 33L52 32L51 31L49 30L48 29L46 27L45 26L43 26L42 25L40 24L37 24L36 24L34 24L33 23L32 23L30 24L28 25L29 23L30 23L28 23L26 25L26 26L25 26L23 27L22 28L20 28L19 29L17 29L15 30L16 29L18 28L19 28L21 27L22 26L23 25L22 25L20 25L19 25L17 24L16 24L15 23L14 23L15 21L16 21L18 20L19 20L19 19L17 20L15 20L14 19L12 18L13 18L16 17L18 18L16 17L15 16L13 16L16 15L17 15L18 14L21 13L23 13L25 13L26 13L28 13L29 14L32 14L34 14L36 14L38 14ZM100 11L99 11L102 10L104 11L102 11L101 11ZM86 9L84 9L83 9L85 8L86 9ZM83 5L84 6L83 6L81 6L83 5ZM92 10L90 9L88 9L87 8L84 8L83 7L85 7L86 7L88 7L90 8L92 8L94 9L95 8L97 8L99 8L100 9L98 10L97 9L94 10L92 10ZM124 33L123 34L125 34L127 35L127 36L127 37L126 37L125 37L124 36L121 36L122 35L123 33L124 32ZM96 19L97 19L98 20L100 20L97 20L96 20L94 21L93 20L94 19L95 18L96 19ZM101 12L104 12L106 12L108 12L109 13L111 13L113 15L111 15L114 16L115 16L117 17L118 17L116 19L115 19L113 18L112 18L113 19L114 19L115 21L114 21L111 20L113 21L114 22L111 22L109 21L108 21L107 20L105 19L102 20L104 19L106 19L107 17L105 15L103 15L102 14L101 14L99 14L95 14L93 14L91 14L90 13L91 11L92 10L94 10L94 11L95 11L98 10L99 11L101 12ZM85 10L88 10L89 10L88 11L87 11L86 12L85 12L84 11L85 10ZM57 8L59 7L61 6L62 7L64 6L63 7L60 8L59 8L57 8ZM47 30L48 31L49 32L48 31L47 31ZM75 5L76 5L79 5L80 6L79 6L77 6L75 6ZM56 35L54 35L53 34L52 34L53 34L55 34L56 35ZM58 10L60 10L62 10L64 11L63 11L61 11L60 12L57 13L54 12L55 11L55 10L58 10ZM72 8L74 8L70 9L68 10L66 10L68 9L64 9L62 9L64 8L67 8L69 8L71 9L70 8L71 7L72 8ZM73 11L75 11L75 12L77 14L79 14L77 14L76 15L74 15L73 15L71 15L68 15L67 15L65 15L63 14L65 14L66 14L68 14L66 13L64 13L62 13L64 13L62 13L61 12L61 12L65 11L68 11L69 12L70 11L72 12L72 11L73 11ZM80 11L78 11L80 10L81 10L83 10L83 11L82 13L80 12L78 11L80 11ZM82 7L82 8L80 9L79 8L77 8L79 8L80 7L81 7ZM84 3L86 3L88 3L89 3L91 3L92 4L94 5L93 5L91 6L89 6L87 6L86 5L85 5L84 4ZM88 2L90 2L91 2L93 2L95 1L96 1L97 2L99 1L101 1L104 1L107 1L109 1L112 1L114 1L116 1L118 1L116 2L113 2L115 2L112 3L111 3L109 4L107 4L103 5L104 5L104 6L102 6L100 7L102 7L99 8L97 8L94 8L92 8L91 8L92 7L95 6L94 6L92 6L95 5L93 4L96 4L98 4L96 3L92 3L91 3L89 2ZM84 15L82 15L80 15L82 14L83 14ZM115 34L117 34L118 35L116 35ZM27 26L28 26L26 27L26 26ZM8 20L10 20L11 21L10 21L8 21ZM321 87L323 87L325 88L326 89L328 90L327 91L328 92L329 93L330 94L331 95L329 94L327 93L326 92L325 92L323 92L323 93L321 93L320 92L319 92L318 92L319 91L318 90L316 89L314 88L312 87L313 86L312 86L311 85L312 85L314 85L314 87L315 87L316 86L317 86L319 86L321 87ZM333 88L333 89L332 87L331 87L332 87ZM331 90L330 90L329 90L330 89L332 89L331 90ZM305 93L304 94L304 93L305 93L307 92L305 93ZM295 79L297 77L298 78L299 79L298 80L298 82L299 83L298 83L298 85L297 85L296 88L295 88L294 87L292 87L291 87L290 86L289 84L289 83L290 82L291 81L293 81L294 79L295 79ZM309 87L310 87L309 87L308 87L309 87ZM308 82L309 83L308 84L307 83L308 82ZM303 83L304 83L305 82L304 84L303 84L301 84L300 85L301 85L303 85L302 86L302 87L303 89L302 89L302 88L301 87L300 88L300 90L300 88L299 87L299 86L300 84L301 83L303 83ZM301 93L303 92L301 93L300 93L301 93ZM288 90L291 91L293 91L294 92L296 92L295 93L293 92L292 92L289 92L288 92L286 91L285 91L286 90L287 90L288 90ZM284 85L285 86L286 87L286 88L286 90L285 90L284 89L283 88L281 87L280 85L279 84L279 82L277 81L275 79L277 79L278 80L280 81L281 82L282 83L284 84L284 85ZM111 137L112 138L114 138L115 139L114 139L112 140L110 139L108 138L107 138L105 137L108 138L109 138L110 137L111 137ZM108 66L107 66L106 66L107 66L107 64L108 64L110 64L111 65L110 66L109 66ZM274 3L276 3L278 3L280 4L278 5L275 5L273 5L271 4L274 3ZM319 8L321 8L325 8L321 9L319 9L317 9L319 8ZM320 11L322 10L323 11L322 11L320 11ZM225 3L227 3L228 3L230 3L232 3L230 4L228 4L227 4L225 3ZM234 10L236 9L238 8L241 8L245 8L246 7L248 7L245 8L242 9L238 10L237 11L235 12L238 13L234 13L232 13L232 12L234 10ZM323 30L323 32L325 35L323 35L323 36L324 37L322 38L322 36L322 34L322 33L322 32L322 31L323 30ZM0 12L2 13L1 13L0 13L-1 13L0 12ZM119 136L120 135L121 135L121 136L119 136ZM195 4L197 4L198 4L202 5L199 5L198 6L196 7L194 7L191 5L190 4L193 4L195 4ZM207 4L206 4L203 5L200 4L198 4L197 4L200 3L202 4L205 4L207 4ZM205 6L202 7L201 6L203 6L205 6ZM133 1L137 1L140 1L141 0L145 0L153 0L159 1L157 2L153 2L148 2L152 2L155 2L157 2L159 2L164 2L167 2L164 3L160 4L162 4L161 5L160 6L162 7L160 7L158 7L160 8L159 9L161 10L158 10L160 10L158 11L156 11L158 11L156 11L158 13L156 14L154 13L154 14L156 14L158 14L155 15L152 16L149 16L148 16L147 16L146 17L144 18L142 18L140 19L139 20L137 21L137 23L137 24L135 24L134 23L132 23L131 23L130 22L128 20L128 19L126 18L126 17L127 16L129 15L129 14L128 14L127 15L125 14L126 13L129 13L127 13L125 13L125 11L124 10L123 9L121 9L119 8L117 8L114 8L111 8L110 8L109 7L111 7L113 7L109 6L107 6L111 5L114 5L112 4L116 3L118 3L120 2L123 2L126 2L127 2L130 2L132 2L133 2L135 2L133 2ZM249 133L251 133L249 134L249 133ZM98 61L99 61L101 62L102 62L103 63L105 63L104 64L102 64L102 63L100 62L98 62L97 62L95 62L96 61L97 61ZM230 96L230 98L230 99L230 100L229 101L229 103L229 104L228 106L228 108L227 109L225 110L224 109L224 108L223 106L224 105L224 103L224 102L224 101L226 100L227 99L228 98L229 97L229 96ZM206 49L205 49L204 49L205 49L206 49ZM174 30L173 32L171 32L170 32L171 31L170 30L172 29L173 29L174 29ZM346 105L347 106L345 106L344 104L345 105ZM357 124L356 125L355 125L355 124L354 124L355 122L354 121L353 119L354 119L355 121L357 122L358 122L358 123L357 124ZM350 128L351 127L352 126L353 124L354 125L354 126L353 127L351 128L351 130L349 131L348 130L347 130L348 128L350 128ZM328 125L328 126L328 127L327 128L325 127L325 125L326 125L328 125ZM306 116L305 117L304 117L303 118L301 118L300 118L299 119L297 119L296 118L296 117L296 116L295 115L295 113L294 112L293 111L294 109L294 108L294 106L295 106L296 105L297 105L299 104L301 104L302 103L302 102L303 100L304 100L305 99L306 98L307 98L308 99L310 99L310 98L311 97L312 96L312 95L314 96L315 96L316 96L317 96L316 97L315 99L316 100L318 100L319 101L320 102L321 101L322 99L322 98L322 96L322 95L323 96L324 97L324 99L325 99L325 100L326 102L326 103L327 103L329 104L330 106L331 107L332 108L333 109L333 111L334 112L333 113L333 115L332 117L331 118L331 119L330 120L329 122L328 122L327 123L325 123L324 122L324 123L322 122L321 122L320 121L319 120L318 118L317 119L318 118L318 117L317 118L316 119L315 118L314 117L313 116L311 115L310 116L308 116L307 116ZM262 76L261 78L260 77L260 76L260 74L261 75L262 76ZM289 66L289 65L290 64L290 65ZM302 60L301 61L300 60L301 59L301 59ZM195 46L195 47L194 47L192 46L194 46ZM189 43L190 43L190 45L188 45L188 44ZM177 31L176 29L175 29L174 28L174 26L175 25L177 25L176 26L178 26L177 28L178 28L179 29L180 31L182 31L181 32L181 33L179 33L178 34L176 34L175 34L176 33L175 32L175 31L177 31ZM165 18L166 19L165 20L162 20L160 20L157 20L156 19L158 19L156 18L158 18L159 18L161 18L162 18L164 17L165 18ZM306 76L307 77L305 77L305 78L304 78L304 77L303 77L303 75L305 75L305 74L306 75ZM299 75L297 76L298 74L300 73L299 74ZM302 66L303 67L302 68L302 70L304 70L304 71L303 70L301 70L301 69L300 68L300 66L301 65ZM306 72L306 73L305 74L304 73L305 71ZM322 45L321 46L321 48L320 49L319 49L317 49L316 51L315 49L313 50L312 50L311 50L312 51L311 53L310 53L310 51L310 50L312 49L315 48L317 47L319 46L320 45L320 43L321 43L322 44ZM325 40L326 41L324 41L323 42L322 41L321 42L320 42L320 41L322 39L323 39L325 40ZM312 51L313 50L315 50L313 51Z";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);})()

//# sourceMappingURL=lib_vansh_075j665mbu6s-._.js.map