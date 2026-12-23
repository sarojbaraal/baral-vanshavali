module.exports = [
"[project]/components/vansh/ProfileView.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProfileView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// "प्रोफाइल": the signed-in person's own page — facts, biography (AI-written from recorded facts, editable),
// the lineage from the grandfather, the common family facts, and a printable life-sheet.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$intro$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/intro.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$aiSummary$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/aiSummary.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$chartGoto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/chartGoto.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$lineage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/lineage.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$descendants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/descendants.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$fan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/fan.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/exporters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$face$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/face.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$avatars$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/avatars.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$lifesheet$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/lifesheet.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$householdPoster$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/householdPoster.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$gotra$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/gotra.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$profileFacts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/profileFacts.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/relations.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$generation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/generation.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$completeness$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/completeness.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$Wildcard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/Wildcard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonRoute$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PersonRoute.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/bs.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PdfViewer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PdfViewer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/VanshContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$RequestViews$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/RequestViews.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/kinship.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PersonDialogs.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$HeroAi$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/HeroAi.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$DownloadPreview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/DownloadPreview.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ChartMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/ChartMenu.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$FitBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/FitBox.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$FieldAccess$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/FieldAccess.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const KIN_REL = {
    father: "बुबा",
    mother: "आमा",
    brother: "दाजुभाइ",
    sister: "दिदीबहिनी",
    sibling: "दाजुभाइ/दिदीबहिनी"
};
// profiles already tried in this browser session (the server also limits to one try per person per hour)
const triedBio = new Set();
function ProfileView({ pid }) {
    const { db, me, g, gPrint, perms, toast, reload, openDialog, closeDialog, setTab, pick, openProfile, closeProfile, famLinks, setFamilyLink } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$HeroAi$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTodayLabel"])();
    // pid → someone's page opened from the side panel / lists; without it, the signed-in person's own page.
    // Same layout either way; the server has already removed whatever this viewer may not see.
    const ownId = me?.position_person_id || undefined;
    const p = pid ? g.byId[pid] : ownId ? g.byId[ownId] : undefined;
    const other = !!pid && pid !== ownId;
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editing, setEditing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [draft, setDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [zoom, setZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0.8);
    const [ctab, setCtab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("royal");
    const [viewDoc, setViewDoc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const site = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$avatars$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["subscribeSiteAvatars"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$avatars$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSiteAvatars"], ()=>({}));
    const chart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>p ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$lineage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lineageSvg"])(g, p, {
            selfLabel: other ? "यही व्यक्ति" : "म",
            nm: perms.nm
        }) : null, [
        g,
        p,
        perms.nm,
        other
    ]);
    // the on-screen poster: grandparents, parents, the person with brothers and sisters, children and nephews/nieces
    const royal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!p) return null;
        const photos = {};
        g.people.forEach((x)=>x.photo_url && perms.can(x.id) && !x.name_only && (photos[x.id] = x.photo_url));
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$householdPoster$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["householdPosterSvg"])(g, p.id, {
            nm: perms.nm,
            photos,
            rel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$householdPoster$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["posterRel"])(g, p.id, other ? "यही व्यक्ति" : "म"),
            title: `${p.name} को वंशवृक्ष`,
            screen: true,
            slots: !other || perms.canEdit(p.id)
        });
    }, [
        g,
        p,
        perms,
        other
    ]);
    const desc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>p ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$descendants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["descendantsSvg"])(g, p, {
            nm: perms.nm,
            avatars: site
        }) : null, [
        g,
        p,
        perms.nm,
        site
    ]);
    const fan = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>p ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$fan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanSvg"])(g, p, {
            nm: perms.nm,
            avatars: site
        }) : null, [
        g,
        p,
        perms.nm,
        site
    ]);
    const tabs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const t = [
            {
                k: "royal",
                l: "वंशवृक्ष"
            }
        ];
        if (desc && desc.count > 1) t.push({
            k: "desc",
            l: "वंश-विस्तार"
        });
        if (fan && fan.known > 0) t.push({
            k: "fan",
            l: "पुर्खा-चक्र"
        });
        return t;
    }, [
        desc,
        fan
    ]);
    const tab = tabs.some((t)=>t.k === ctab) ? ctab : "royal";
    const tabKey = (e)=>{
        const i = tabs.findIndex((t)=>t.k === tab);
        const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
        if (n < 0) return;
        e.preventDefault();
        const t = tabs[(n + tabs.length) % tabs.length];
        setCtab(t.k);
        requestAnimationFrame(()=>document.getElementById(`ct-${t.k}`)?.focus());
    };
    const mkStamp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$DownloadPreview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStampMaker"])();
    const [fanBusy, setFanBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // first view: the whole chart fits the screen (never larger than 80%)
    const descW = desc?.width || 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (descW) setZoom(Math.max(0.35, Math.min(0.8, (Math.min(window.innerWidth, 1100) - 64) / descW)));
    }, [
        descW
    ]);
    // a profile with no biography gets one written automatically the first time it is opened
    const autoId = p && !p.is_locked && !p.bio?.trim() && !p.bio_draft?.trim() ? p.id : null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!autoId || triedBio.has(autoId) || !me) return;
        triedBio.add(autoId);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$aiSummary$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["autoBio"])(db, autoId).then((ok)=>{
            if (ok) void reload();
        }).catch(()=>{});
    }, [
        autoId,
        db,
        me,
        reload
    ]);
    if (!p && other) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "prof",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "card prof-empty",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "यो प्रोफाइल देखिएन"
                }, void 0, false, {
                    fileName: "[project]/components/vansh/ProfileView.tsx",
                    lineNumber: 109,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "यो व्यक्ति सूचीमा छैन वा तपाईंलाई देखाउन मिल्दैन।"
                }, void 0, false, {
                    fileName: "[project]/components/vansh/ProfileView.tsx",
                    lineNumber: 110,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: closeProfile,
                    children: "← फर्कनुहोस्"
                }, void 0, false, {
                    fileName: "[project]/components/vansh/ProfileView.tsx",
                    lineNumber: 111,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/vansh/ProfileView.tsx",
            lineNumber: 108,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/vansh/ProfileView.tsx",
        lineNumber: 107,
        columnNumber: 7
    }, this);
    if (!p) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "prof",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card prof-empty",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "आफ्नो स्थान छान्नुहोस्"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 119,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "वंशवृक्षमा आफू को हुनुहुन्छ भनेर छानेपछि यहाँ तपाईंको प्रोफाइल, जीवनी र हजुरबुबादेखिको वंशवृक्ष बन्छ।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 120,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnchorDialog"], {}, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 121,
                                columnNumber: 45
                            }, this)),
                        children: "आफ्नो स्थान छान्ने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 121,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 118,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "prof-h",
                children: "मैले पठाएका सुझाव"
            }, void 0, false, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 123,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$RequestViews$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MineView"], {}, void 0, false, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 124,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/ProfileView.tsx",
        lineNumber: 117,
        columnNumber: 7
    }, this);
    const facts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$profileFacts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profileFacts"])(g, p, {
        showEmail: !other,
        nm: perms.nm
    });
    const gen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["genNo"])(g, p.id);
    const direct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["relsOf"])(g, p).filter((x)=>perms.can(x.q.id));
    // people added to this household by name only (हजुरबुबा, फुपू …): the word comes from the kinship engine
    const household = famLinks.filter((l)=>l.a === p.id || l.b === p.id).map((l)=>g.byId[l.a === p.id ? l.b : l.a]).filter((q)=>!!q && !direct.some((x)=>x.q.id === q.id) && perms.can(q.id)).map((q)=>({
            q,
            l: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kinshipBetween"])(g, p.id, q.id) || "परिवारका सदस्य",
            extra: true
        }));
    const family = [
        ...direct,
        ...household
    ];
    // names-only families the viewer cannot open: a woman's own home (माइत); for a man, his wife's home (ससुराली)
    const kinBlocks = (()=>{
        const out = [];
        if (p.kin_names?.length) out.push({
            key: "own",
            title: p.gender === "F" ? "माइत (नाम मात्र)" : "परिवारका अन्य सदस्य (नाम मात्र)",
            items: p.kin_names
        });
        if (p.gender !== "F") {
            for (const sid of g.spousesOf(p)){
                const s = g.byId[sid];
                if (s?.kin_names?.length) out.push({
                    key: "sp" + sid,
                    title: "ससुराली (नाम मात्र)",
                    items: s.kin_names
                });
            }
        }
        return out;
    })();
    const age = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ageLabel"])(p);
    const kin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$profileFacts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fatherLine"])(g, p, perms.nm);
    const baral = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$gotra$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isBaralByBirth"])(g, p);
    // the owner writes their own biography; an admin may write / correct anyone's (the server checks the same rule)
    const canBio = !other || perms.isAdm;
    const write = async ()=>{
        setBusy(true);
        try {
            const asDraft = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$aiSummary$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generateBio"])(db, p.id);
            await reload();
            toast(asDraft ? "✅ तपाईंको जीवनी जस्ताको तस्तै छ — नयाँ मस्यौदा तल राखिएको छ" : "✅ जीवनी तयार भयो");
        } catch (e) {
            toast("⚠ " + e.message);
        }
        setBusy(false);
    };
    const resolveDraft = async (action)=>{
        setBusy(true);
        const { error } = await db.rpc("resolve_bio_draft", {
            p_person: p.id,
            p_action: action
        });
        setBusy(false);
        if (error) return toast("⚠ " + error.message);
        await reload();
        toast(action === "discard" ? "मस्यौदा हटाइयो" : "✅ जीवनी अद्यावधिक भयो");
    };
    const saveDraft = async ()=>{
        setBusy(true);
        const { error } = await db.rpc("set_bio", {
            p_person: p.id,
            p_bio: draft
        });
        setBusy(false);
        if (error) return toast("⚠ " + error.message);
        setEditing(false);
        await reload();
        toast("✅ जीवनी सुरक्षित भयो");
    };
    const print = async ()=>{
        // printed from the graph without hidden people: a hidden relative is not named anywhere on the sheet
        const pp = gPrint.byId[p.id];
        if (p.hidden || !pp) return toast("⚠ लुकाइएको सदस्यको पाना छापिँदैन");
        // opened now, filled once the photos are ready — otherwise the pop-up blocker stops it
        const win = window.open("", "_blank");
        if (win) win.document.write("<p style='font:16px sans-serif;padding:2rem'>पाना तयार हुँदैछ…</p>");
        // every photo is fetched first and embedded in the page: a photo that fails to load (deleted file, slow network) falls back to
        // the default avatar instead of printing the browser's broken-image icon
        const first = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$householdPoster$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["householdPosterSvg"])(gPrint, pp.id, {
            nm: perms.nm
        });
        const shown = [
            pp,
            ...first.ids.map((i)=>gPrint.byId[i]).filter(Boolean)
        ];
        const photos = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadPhotos"])(shown, perms.can).catch(()=>({}));
        const mural = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$householdPoster$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["householdPosterSvg"])(gPrint, pp.id, {
            nm: perms.nm,
            photos,
            rel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$householdPoster$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["posterRel"])(gPrint, pp.id, other ? "यही व्यक्ति" : "म"),
            title: `${pp.name} को वंशवृक्ष`
        });
        const html = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$lifesheet$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lifeSheetHtml"])({
            name: perms.nm(pp),
            photoUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$face$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faceSrc"])(pp, {
                photos,
                avatars: site
            }) || "",
            initial: Array.from(pp.name.trim())[0] || "•",
            line: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$profileFacts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fatherLine"])(gPrint, pp, perms.nm),
            facts: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$profileFacts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profileFacts"])(gPrint, pp, {
                showEmail: true,
                nm: perms.nm
            }),
            bio: pp.bio || "",
            bioAi: !!pp.bio_ai,
            chart: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$lineage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lineageSvg"])(gPrint, pp, {
                selfLabel: "म",
                nm: perms.nm
            }).svg,
            mural: mural.count > 1 ? mural.svg : undefined,
            today,
            baral
        });
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$lifesheet$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["openLifeSheet"])(html, win)) toast("⚠ नयाँ विन्डो खुल्न दिइएन; ब्राउजरमा पप-अप अनुमति दिनुहोस्");
    };
    // every chart download: the site's default avatar (or the person's photo) is embedded, so the file stands alone;
    // PDF / SVG only, previewed before saving, with the usage notice and signature on the poster-type charts
    const saveChart = async (kind, fmt)=>{
        const pp = gPrint.byId[p.id];
        if (!pp) return toast("⚠ लुकाइएको सदस्यको चार्ट डाउनलोड हुँदैन");
        if (perms.act === "general") return toast("⚠ डाउनलोडको अनुमति छैन");
        setFanBusy(kind);
        try {
            const st = await mkStamp(`${kind}|${pp.id}|${fmt}`);
            const photos = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadPhotos"])(gPrint.people.filter((x)=>x.photo_url), perms.can);
            const o = {
                nm: perms.nm,
                photos,
                avatars: site
            };
            const out = kind === "royal" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$householdPoster$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["householdPosterSvg"])(gPrint, pp.id, {
                nm: perms.nm,
                photos,
                stamp: st,
                rel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$householdPoster$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["posterRel"])(gPrint, pp.id, other ? "यही व्यक्ति" : "म"),
                title: `${pp.name} को वंशवृक्ष`
            }) : kind === "desc" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$descendants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["descendantsSvg"])(gPrint, pp, o) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$fan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fanSvg"])(gPrint, pp, {
                ...o,
                stamp: st
            });
            const n = "ids" in out ? out.ids.length : "count" in out ? out.count : out.known;
            db.rpc("log_print", {
                p_scope: `${kind}-${fmt}|${perms.act}|${n}`
            }).then(()=>{}, ()=>{});
            const blob = fmt === "pdf" ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pdfBlob"])(out.svg, out.width, out.height) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["svgBlob"])(out.svg);
            const names = {
                royal: "vanshavriksha",
                desc: "vanshavistar",
                fan: "purkha-chakra"
            };
            const data = {
                blob,
                fileName: `${names[kind]}-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stamp"])()}.${fmt}`,
                images: [
                    {
                        src: URL.createObjectURL((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["svgBlob"])(out.svg))
                    }
                ],
                note: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(n)} सदस्य · हस्ताक्षर ID ${st.id}`
            };
            openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$DownloadPreview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DownloadPreview"], {
                data: data,
                onCancel: closeDialog
            }, void 0, false, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 234,
                columnNumber: 18
            }, this));
        } catch (e) {
            toast("⚠ " + (e.message || "चित्र बनाउन सकिएन"));
        } finally{
            setFanBusy("");
        }
    };
    const seeInTree = ()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$chartGoto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartGoto"].id = p.id;
        setTab("tree");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "prof",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "prof-hero",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "prof-av",
                        "data-tip": p.id,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                            g: p.gender,
                            photo: p.photo_url
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/ProfileView.tsx",
                            lineNumber: 249,
                            columnNumber: 51
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 249,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "prof-id",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: [
                                    p.is_living === false ? "स्व. " : "",
                                    p.name
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 251,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "prof-kin",
                                children: kin.length > 1 ? kin.join(" → ") : "वंश-क्रम पूरा भइसकेको छैन"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 252,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "prof-chips",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "gen",
                                        children: gen > 0 ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(gen)} औँ पुस्ता` : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$generation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gnum"])(gen)} पुस्ता`
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 254,
                                        columnNumber: 13
                                    }, this),
                                    age && p.is_living !== false && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        title: age,
                                        children: [
                                            "उमेर ",
                                            age.split(" ").slice(0, 2).join(" "),
                                            p.birth_exact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VerifiedBadge"], {
                                                size: 15,
                                                title: "जन्म मिति प्रमाणित"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 258,
                                                columnNumber: 35
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 256,
                                        columnNumber: 15
                                    }, this),
                                    p.is_living === false && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "दिवङ्गत",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deceasedLine"])(p) ? ": " + (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deceasedLine"])(p) : "",
                                            p.birth_exact && p.death_exact && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deceasedLine"])(p) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VerifiedBadge"], {
                                                size: 15,
                                                title: "मिति प्रमाणित"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 262,
                                                columnNumber: 129
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 262,
                                        columnNumber: 15
                                    }, this),
                                    (()=>{
                                        const c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$completeness$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["completeness"])(p);
                                        // a bar only while something is missing — a "complete" label would claim more than we know
                                        if (!c || c.pct === 100) return null;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "pct",
                                            title: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(c.done)} / ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(c.total)} जानकारी भरिएको`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    style: {
                                                        width: `${c.pct}%`
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/ProfileView.tsx",
                                                    lineNumber: 270,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: [
                                                        "जानकारी ",
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(c.pct),
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/vansh/ProfileView.tsx",
                                                    lineNumber: 271,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/ProfileView.tsx",
                                            lineNumber: 269,
                                            columnNumber: 17
                                        }, this);
                                    })()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 253,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 250,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "prof-act" + (((other ? 1 : 0) + (!other || perms.canEdit(p.id) ? 1 : 0) + 1 + (!other ? 2 : 0)) % 2 ? " odd" : ""),
                        children: [
                            other && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: closeProfile,
                                children: "← फर्कनुहोस्"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 278,
                                columnNumber: 21
                            }, this),
                            (!other || perms.canEdit(p.id)) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "prof-main",
                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PersonForm"], {
                                        action: "update",
                                        p: p
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 279,
                                        columnNumber: 103
                                    }, this), true),
                                children: "✏ विवरण सच्याउने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 279,
                                columnNumber: 47
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: seeInTree,
                                children: "🌳 वृक्षमा हेर्ने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 280,
                                columnNumber: 11
                            }, this),
                            !other && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: print,
                                children: "🖨 छाप्ने पाना"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 281,
                                columnNumber: 22
                            }, this),
                            !other && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnchorDialog"], {}, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 283,
                                        columnNumber: 65
                                    }, this)),
                                title: "वंशवृक्षमा तपाईं को हुनुहुन्छ भनेर छान्नुहोस्",
                                children: [
                                    "🧭 ",
                                    me?.position_person_id ? "मेरो स्थान बदल्ने" : "म को हुँ?"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 283,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 277,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            me && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$completeness$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["completeness"])(p)?.pct !== 100 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$Wildcard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                people: g.people,
                meId: ownId || null,
                uid: me.id,
                staff: perms.isStaff,
                focusId: p.id
            }, void 0, false, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 289,
                columnNumber: 46
            }, this),
            me && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonRoute$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PersonRoute"], {
                    p: p,
                    inline: true
                }, void 0, false, {
                    fileName: "[project]/components/vansh/ProfileView.tsx",
                    lineNumber: 291,
                    columnNumber: 40
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 291,
                columnNumber: 14
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "prof-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "जीवनी"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 295,
                                columnNumber: 11
                            }, this),
                            editing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        rows: 12,
                                        value: draft,
                                        maxLength: 4000,
                                        onChange: (e)=>setDraft(e.target.value)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 298,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                disabled: busy,
                                                onClick: saveDraft,
                                                children: "सुरक्षित गर्ने"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 300,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "ghost",
                                                onClick: ()=>setEditing(false),
                                                children: "रद्द"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 301,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 299,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 297,
                                columnNumber: 13
                            }, this) : p.bio ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bio",
                                        children: p.bio.split(/\n{2,}/).map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: x
                                            }, i, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 306,
                                                columnNumber: 73
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 306,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mut bio-src",
                                        children: [
                                            p.bio_ai ? "रेकर्डमा भएका तथ्यबाट लेखिएको हो, गलत भए आफैँ सच्याउनुहोस्।" : "✍ आफैँले लेखेको / सच्याएको। लेखेको जानकारी आफै मेटिदैन।",
                                            !p.bio_ai && " अर्को मस्यौदामा यो पूरै जीवनीका सबै तथ्य समावेश गरिनेछ।"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 307,
                                        columnNumber: 15
                                    }, this),
                                    canBio && p.bio_draft && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bio-draft",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "नयाँ मस्यौदा"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 313,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bio",
                                                children: p.bio_draft.split(/\n{2,}/).map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        children: x
                                                    }, i, false, {
                                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 83
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 314,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "row",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        disabled: busy,
                                                        onClick: ()=>resolveDraft("append"),
                                                        children: "आफ्नो जीवनीमा थप्ने"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                                        lineNumber: 316,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "ghost",
                                                        disabled: busy,
                                                        onClick: ()=>resolveDraft("replace"),
                                                        children: "यसैले बदल्ने"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                                        lineNumber: 317,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "ghost",
                                                        disabled: busy,
                                                        onClick: ()=>resolveDraft("discard"),
                                                        children: "हटाउने"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                                        lineNumber: 318,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 315,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 312,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 305,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mut",
                                children: other && !perms.isAdm ? "जीवनी अहिलेसम्म लेखिएको छैन।" : "जीवनी अहिलेसम्म लेखिएको छैन। रेकर्डमा भएको विवरण (जन्म, परिवार, शिक्षा, पेशा) बाट जीवनी लेखिन्छ।"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 324,
                                columnNumber: 13
                            }, this),
                            !editing && canBio && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: busy,
                                        onClick: write,
                                        children: busy ? "लेख्दै…" : p.bio ? p.bio_ai ? "फेरि लेख्ने" : "मस्यौदा बनाउने" : "बाट जीवनी लेख्ने"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 330,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "ghost",
                                        onClick: ()=>{
                                            setDraft(p.bio || "");
                                            setEditing(true);
                                        },
                                        children: p.bio ? "आफैँ सच्याउने" : "आफैँ लेख्ने"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 331,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 329,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 294,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "prof-side",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "विवरण"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 338,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                        className: "facts",
                                        children: facts.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: f.k
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                                        lineNumber: 342,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        className: f.locked ? "lockd" : undefined,
                                                        title: f.locked ? "यो विवरण मालिकले वा साइटको नियमले लुकाएको छ" : undefined,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FactValue"], {
                                                                v: f.v
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                                lineNumber: 343,
                                                                columnNumber: 141
                                                            }, this),
                                                            f.locked && f.key && other && me?.position_person_id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                className: "fa-ask",
                                                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$FieldAccess$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FieldRequestDialog"], {
                                                                        personId: p.id,
                                                                        fields: [
                                                                            f.key
                                                                        ],
                                                                        name: p.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                                                        lineNumber: 345,
                                                                        columnNumber: 88
                                                                    }, this)),
                                                                children: "अनुमति माग्ने"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                                lineNumber: 345,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                                        lineNumber: 343,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, f.k, true, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 341,
                                                columnNumber: 15
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 339,
                                        columnNumber: 11
                                    }, this),
                                    !facts.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mut",
                                        children: "थप विवरण राखिएको छैन।"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 353,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 337,
                                columnNumber: 9
                            }, this),
                            !!p.documents?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "card docs-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "कृति र कागजात"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 357,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "docs",
                                        children: p.documents.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "doc",
                                                    onClick: ()=>setViewDoc(d),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "doc-ic",
                                                            "aria-hidden": "true",
                                                            children: "PDF"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/ProfileView.tsx",
                                                            lineNumber: 362,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "doc-t",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                    children: d.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/vansh/ProfileView.tsx",
                                                                    lineNumber: 363,
                                                                    columnNumber: 45
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                    children: d.size ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])((d.size / 1048576).toFixed(1)) + " MB" : "PDF"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/vansh/ProfileView.tsx",
                                                                    lineNumber: 363,
                                                                    columnNumber: 60
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/vansh/ProfileView.tsx",
                                                            lineNumber: 363,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            "aria-hidden": "true",
                                                            children: "›"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/ProfileView.tsx",
                                                            lineNumber: 364,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/vansh/ProfileView.tsx",
                                                    lineNumber: 361,
                                                    columnNumber: 19
                                                }, this)
                                            }, d.path, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 360,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 358,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 356,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 336,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "prof-bar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: other ? "परिवार" : "मेरो परिवार"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 376,
                                columnNumber: 11
                            }, this),
                            !other && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LinkFamilyDialog"], {
                                        p: p
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 377,
                                        columnNumber: 74
                                    }, this)),
                                children: "+ परिवारमा सदस्य थप्ने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 377,
                                columnNumber: 22
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 375,
                        columnNumber: 9
                    }, this),
                    family.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "kin-grid",
                        children: family.map(({ q, l, extra })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "kin-w",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: `kin g${q.gender || "O"} ${q.is_living === false ? "dead" : ""}`,
                                        onClick: ()=>other ? openProfile(q.id) : pick(q.id),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "kin-av",
                                                "data-tip": q.id,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                                    g: q.gender,
                                                    photo: q.photo_url,
                                                    live: q.is_living
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/ProfileView.tsx",
                                                    lineNumber: 384,
                                                    columnNumber: 60
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 384,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: perms.nm(q)
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 385,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: l
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 386,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 383,
                                        columnNumber: 17
                                    }, this),
                                    extra && !other && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "kin-x",
                                        "aria-label": `${q.name} लाई परिवार सूचीबाट हटाउने`,
                                        title: "परिवार सूचीबाट हटाउने",
                                        onClick: async ()=>{
                                            if (!confirm(`"${q.name}" लाई परिवार सूचीबाट हटाउने? (वंशावलीबाट होइन)`)) return;
                                            const e = await setFamilyLink(p.id, q.id, false);
                                            toast(e ? "⚠ " + e : "✅ सूचीबाट हटाइयो");
                                        },
                                        children: "×"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 389,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, q.id, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 382,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 380,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: "बुबा-आमा, जीवनसाथी, दाजुभाइ-दिदीबहिनी वा सन्तान अहिलेसम्म जोडिएका छैनन्।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 399,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 374,
                columnNumber: 7
            }, this),
            kinBlocks.map((kb)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "prof-bar",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: kb.title
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 405,
                                columnNumber: 37
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/ProfileView.tsx",
                            lineNumber: 405,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "kin-names",
                            children: kb.items.map((k, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: `g${k.g || "O"}`,
                                    title: "नाम मात्र देखिन्छ; पूरा प्रोफाइल हेर्न अनुमति चाहिन्छ",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: k.n
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/ProfileView.tsx",
                                            lineNumber: 409,
                                            columnNumber: 17
                                        }, this),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: KIN_REL[k.r] || "आफन्त"
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/ProfileView.tsx",
                                            lineNumber: 409,
                                            columnNumber: 30
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/components/vansh/ProfileView.tsx",
                                    lineNumber: 408,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/ProfileView.tsx",
                            lineNumber: 406,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mut",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "यी व्यक्तिको नाम मात्र देखिन्छ। पूरा प्रोफाइल हेर्न अनुमति चाहिन्छ।"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 413,
                                columnNumber: 30
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/ProfileView.tsx",
                            lineNumber: 413,
                            columnNumber: 11
                        }, this)
                    ]
                }, kb.key, true, {
                    fileName: "[project]/components/vansh/ProfileView.tsx",
                    lineNumber: 404,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card chart-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "prof-bar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ctabs",
                                role: "tablist",
                                "aria-label": "वंश चार्ट",
                                children: tabs.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "tab",
                                        id: `ct-${t.k}`,
                                        "aria-selected": tab === t.k,
                                        "aria-controls": "ct-panel",
                                        tabIndex: tab === t.k ? 0 : -1,
                                        className: tab === t.k ? "on" : "",
                                        onClick: ()=>setCtab(t.k),
                                        onKeyDown: tabKey,
                                        children: t.l
                                    }, t.k, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 421,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 419,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "chart-tools",
                                children: [
                                    tab === "desc" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ChartMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ZoomPill"], {
                                        zoom: zoom,
                                        set: setZoom
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 427,
                                        columnNumber: 32
                                    }, this),
                                    perms.act !== "general" && (tab !== "royal" || royal && royal.count > 1) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ChartMenu$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChartMenu"], {
                                        busy: fanBusy === tab ? tab : "",
                                        onPick: (f)=>saveChart(tab, f)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 429,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 426,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 418,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: "ct-panel",
                        role: "tabpanel",
                        "aria-labelledby": `ct-${tab}`,
                        className: "ct-panel",
                        children: [
                            tab === "royal" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "ct-sub",
                                        children: [
                                            "वंशवृक्ष ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "— हजुरबुबा-हजुरआमा, बुबा-आमा, दाजुभाइ-दिदीबहिनी, सन्तान र भतिजा-भतिजी"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 436,
                                                columnNumber: 46
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 436,
                                        columnNumber: 15
                                    }, this),
                                    royal && royal.count > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$FitBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FitBox"], {
                                        svg: royal.svg,
                                        label: `${p.name} — हजुरबुबादेखिको वंशवृक्ष`,
                                        openBtn: false,
                                        onSlot: (k)=>p && openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SlotDialog"], {
                                                me: p,
                                                slot: k.replace(/^x-/, "")
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 438,
                                                columnNumber: 134
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 438,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$FitBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FitBox"], {
                                        svg: chart?.svg || "",
                                        label: `${p.name} — वंशवृक्ष`
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 440,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "ct-note",
                                        children: [
                                            "बुबा-आमाको नाम रेकर्डमा भए मात्र माथिल्ला पुस्ता देखिन्छन्।",
                                            " ",
                                            (!other || perms.canEdit(p.id)) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "lnk",
                                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MissingDialog"], {
                                                        p: p
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                                        lineNumber: 445,
                                                        columnNumber: 83
                                                    }, this)),
                                                children: "+ नपुगेको विवरण थप्नुहोस्"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 445,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 442,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 435,
                                columnNumber: 13
                            }, this),
                            tab === "desc" && desc && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "ct-sub",
                                        children: [
                                            desc.root.id === p.id ? other ? "यहाँदेखि तल" : "तपाईंदेखि तल" : "हजुरबुबादेखि तलका सबै",
                                            " · ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(desc.count),
                                            " जना"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 452,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "desc-wrap",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "desc",
                                            style: {
                                                width: desc.width * zoom
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: desc.svg
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/ProfileView.tsx",
                                            lineNumber: 454,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 453,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mut",
                                        children: [
                                            "सुनौलो बाटोले ",
                                            other ? "यहाँसम्मको" : "तपाईंसम्मको",
                                            " वंश-क्रम देखाउँछ। चार्ट ठूलो भए दायाँ-बायाँ वा माथि-तल सार्नुहोस्।"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 456,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 451,
                                columnNumber: 13
                            }, this),
                            tab === "fan" && fan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "ct-sub",
                                        children: [
                                            "५ पुस्तासम्मका पुर्खा ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "— बायाँ बुबाको पक्ष, दायाँ आमाको पक्ष"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 461,
                                                columnNumber: 59
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 461,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "fan-wrap",
                                        dangerouslySetInnerHTML: {
                                            __html: fan.svg
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 462,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mut",
                                        children: "बायाँ भाग बुबाको पक्ष, दायाँ भाग आमाको पक्ष। भित्रबाट बाहिर एक-एक पुस्ता माथि जान्छ।"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 463,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 460,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 433,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 417,
                columnNumber: 7
            }, this),
            baral ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "prof-bar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "साझा वंश-जानकारी"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 472,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/history",
                                children: "पूरा इतिहास पढ्नुहोस्"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 473,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 471,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                        className: "facts",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$intro$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["IDENTITY"].filter((x)=>[
                                "गोत्र",
                                "वेद",
                                "प्रवर",
                                "थरको स्रोत"
                            ].includes(x.k)).map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: x.k
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 478,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: [
                                            x.v.replace(/\s*\(परम्परागत\)\s*$/, ""),
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ev b-" + x.b,
                                                title: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$intro$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BASIS"][x.b].t,
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$intro$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BASIS"][x.b].l
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                                lineNumber: 480,
                                                columnNumber: 61
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/ProfileView.tsx",
                                        lineNumber: 479,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, x.k, true, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 477,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 475,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 470,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "prof-bar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "गोत्र र प्रवर"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 489,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/history",
                                children: "बराल वंशको इतिहास"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/ProfileView.tsx",
                                lineNumber: 490,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 488,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: other ? "साइटमा देखाइएको गोत्र, वेद र प्रवर बराल थरको हो। यो व्यक्ति अर्को थरमा जन्मिएकाले गोत्र र प्रवर फरक हुन सक्छ; यहाँ अनुमान गरेर राखिएको छैन।" : "साइटमा देखाइएको गोत्र, वेद र प्रवर बराल थरको हो। तपाईं अर्को थरमा जन्मनुभएकाले तपाईंको गोत्र र प्रवर फरक हुन सक्छ; यहाँ अनुमान गरेर राखिएको छैन।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 492,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 487,
                columnNumber: 9
            }, this),
            !other && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "prof-h",
                        children: "मैले पठाएका सुझाव"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 498,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$RequestViews$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MineView"], {}, void 0, false, {
                        fileName: "[project]/components/vansh/ProfileView.tsx",
                        lineNumber: 499,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 497,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PdfViewer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                doc: viewDoc,
                onClose: ()=>setViewDoc(null)
            }, void 0, false, {
                fileName: "[project]/components/vansh/ProfileView.tsx",
                lineNumber: 502,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/ProfileView.tsx",
        lineNumber: 247,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=components_vansh_ProfileView_tsx_0rvpr694izfoh._.js.map