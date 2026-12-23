module.exports = [
"[project]/components/vansh/PersonDialogs.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AddMenu",
    ()=>AddMenu,
    "AnchorDialog",
    ()=>AnchorDialog,
    "BranchPrintDialog",
    ()=>BranchPrintDialog,
    "DeleteDialog",
    ()=>DeleteDialog,
    "HideDialog",
    ()=>HideDialog,
    "InviteDialog",
    ()=>InviteDialog,
    "KidsDialog",
    ()=>KidsDialog,
    "LinkFamilyDialog",
    ()=>LinkFamilyDialog,
    "LinkRelationDialog",
    ()=>LinkRelationDialog,
    "MissingDialog",
    ()=>MissingDialog,
    "ParentDialog",
    ()=>ParentDialog,
    "PasswordDialog",
    ()=>PasswordDialog,
    "PersonForm",
    ()=>PersonForm,
    "SlotDialog",
    ()=>SlotDialog,
    "SpouseDialog",
    ()=>SpouseDialog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// Dialogs for adding / editing / deleting people and relations (ported from the original app.js: form, kidsForm,
// spouseForm, parentForm, addMenu, inviteForm).
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$completeness$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/completeness.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlacesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PlacesSection.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PhotoCrop$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PhotoCrop.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/graph.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/requests.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AudPick$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/AudPick.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$HighlightsEditor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/HighlightsEditor.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/highlights.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$generation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/generation.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$docs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/docs.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/relations.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/kinship.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$branchPrint$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/branchPrint.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/exporters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$DownloadPreview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/DownloadPreview.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/VanshContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$pwned$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/pwned.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/ui.tsx [app-ssr] (ecmascript)");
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
const siteUrl = ()=>`${location.origin}${location.pathname}`;
/** One collapsible part of the form: title, how much of it is filled, a one-line summary while closed. The body stays mounted (hidden), so nothing typed is lost. */ function Sec({ s, open, onToggle, children }) {
    const pct = s.total ? Math.round(s.filled / s.total * 100) : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "fsec" + (open ? " open" : "") + (s.total && s.filled >= s.total ? " done" : ""),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "fsec-h",
                "aria-expanded": open,
                onClick: onToggle,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fsec-t",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                children: s.icon
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 38,
                                columnNumber: 34
                            }, this),
                            " ",
                            s.title
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    !open && s.sum && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fsec-s",
                        children: s.sum
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 39,
                        columnNumber: 28
                    }, this),
                    s.total > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fsec-p",
                        "aria-label": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.filled)} / ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.total)} भरियो`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                style: {
                                    width: pct + "%"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 42,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: s.filled >= s.total ? "✓" : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.filled)}/${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.total)}`
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 43,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fsec-c",
                        "aria-hidden": true,
                        children: open ? "▾" : "▸"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fsec-b",
                hidden: !open,
                children: children
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
function Note({ label = "एडमिनलाई सन्देश", value, onChange }) {
    const { perms } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    if (perms.isAdm) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        children: [
            label,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                rows: 2,
                value: value,
                onChange: (e)=>onChange(e.target.value)
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
function HideDialog({ p }) {
    const { db, closeDialog, reload, toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const hide = !p.hidden;
    const go = async ()=>{
        setBusy(true);
        const { error } = await db.rpc("admin_set_hidden", {
            p_id: p.id,
            p_hidden: hide
        });
        setBusy(false);
        if (error) return setErr(error.message);
        closeDialog();
        await reload();
        toast(hide ? "🙈 लुकाइयो — अब एडमिनबाहेक कसैले देख्दैन" : "👁 फेरि देखिने भयो");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    p.name,
                    '" ',
                    hide ? "लुकाउने" : "फेरि देखाउने"
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            hide ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "mut",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: "एडमिन (एडमिन भूमिकामा) बाहेक कसैले यो व्यक्ति वंशवृक्ष, सूची, खोज वा नाता-गणनामा देख्दैन।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 85,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: "अरूका बुबा/आमा/जीवनसाथीका लिङ्कबाट पनि हटाइन्छ; यिनका सन्तान अर्का अभिभावकमा (नभए छुट्टै जरा) देखिन्छन्।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 86,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: "छाप्दा, PDF/पोस्टर/Excel/CSV मा र इमेल रिमाइन्डरमा यो व्यक्ति कतै आउँदैन — एडमिनले छाप्दा समेत।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: "पूर्ण JSON ब्याकअपमा भने डाटा सुरक्षित रहन्छ।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 84,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "यो व्यक्ति फेरि सबैले आफ्नो पहुँच अनुसार देख्न थाल्छन्।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 91,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: hide ? "bad" : "",
                        disabled: busy,
                        onClick: go,
                        children: hide ? "हो, लुकाउने" : "हो, देखाउने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
function DeleteDialog({ p }) {
    const { perms, send, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    p.name,
                    '" ',
                    perms.isAdm ? "हटाउने" : "हटाउन अनुरोध"
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            perms.isAdm ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "यो व्यक्ति स्थायी रूपमा हटाइनेछ। पक्का हुनुहुन्छ?"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 112,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "कारण",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        rows: 3,
                        value: note,
                        onChange: (e)=>setNote(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 116,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 114,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                id: "fm",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "bad",
                        onClick: async ()=>{
                            const e = await send("delete", p.id, {}, note);
                            if (e) setErr(e);
                            else closeDialog();
                        },
                        children: perms.isAdm ? "हो, हटाउने" : "अनुरोध पठाउने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
function PersonForm({ action, p = null, parent = null, pre = null, focus }) {
    const { db, g, perms, me, send, closeDialog, openDialog, toast, reload } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [v] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        const v = p ? {
            ...p
        } : {
            is_living: true
        };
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
    const [genderSel, setGender] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.gender || "");
    // बैवाहिक स्थिति: user's own choice (null until chosen); otherwise autoMarital() below
    const [mSel, setMSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.name || "");
    const [maiden, setMaiden] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.maiden_name || "");
    const [marriedName, setMarriedName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.married_name || "");
    const [living, setLiving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.is_living !== false);
    const [birth, setBirth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.birth_bs || "");
    const [death, setDeath] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.death_bs || "");
    const [birthExact, setBirthExact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(!!v.birth_exact);
    const [deathExact, setDeathExact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(!!v.death_exact);
    const [marriageExact, setMarriageExact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(!!v.marriage_exact);
    const [divorceBs, setDivorceBs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.divorce_bs || "");
    const [divorceExact, setDivorceExact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(!!v.divorce_exact);
    const [deathTithi, setDeathTithi] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.death_tithi || "");
    const [deathReason, setDeathReason] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.death_reason || "");
    const [birthTime, setBirthTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.birth_time || "");
    const [deathPlace, setDeathPlace] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.death_place || "");
    const [education, setEducation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.education || "");
    const [occupation, setOccupation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.occupation || "");
    const [organization, setOrganization] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.organization || "");
    const [docs, setDocs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.documents || []);
    const [hl, setHl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.highlights || []);
    const [newDocs, setNewDocs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [dragOver, setDragOver] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const addFiles = (fl)=>{
        if (!fl.length) return;
        const msg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$docs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checkNewDocs"])(docs.length + newDocs.length, fl);
        if (msg) return setErr(msg);
        setErr("");
        setNewDocs((l)=>[
                ...l,
                ...fl
            ]);
    };
    const [marriageBs, setMarriageBs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.marriage_bs || "");
    const [phone, setPhone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.phone || "");
    const [fb, setFb] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.facebook || "");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (focus === "places") setTimeout(()=>document.getElementById("pls")?.scrollIntoView({
                block: "start"
            }), 120);
    }, [
        focus
    ]);
    const own = action === "update" && !!p && p.id === me?.position_person_id;
    const [pv, setPv] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const pvBase = p?.privacy;
    const pick = (keys, label)=>own && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AudPick$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AudPick"], {
            keys: keys,
            label: label,
            base: pvBase,
            pv: pv,
            setPv: setPv
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 207,
            columnNumber: 90
        }, this);
    const pl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlacesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePlaces"])(p, v.address || "", v.birth_place || "");
    const address = pl.address;
    const birthPlace = pl.birthPlace;
    const [notes, setNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(v.notes || "");
    const [nt, setNt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [photo, setPhoto] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const cropRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [pickMenu, setPickMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [prevUrl, setPrevUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!photo) return setPrevUrl(null);
        const u = URL.createObjectURL(photo);
        setPrevUrl(u);
        return ()=>URL.revokeObjectURL(u);
    }, [
        photo
    ]);
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const lm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])((v.married_name || "").trim());
    const lab = (id)=>id ? byId[id]?.name || "" : "";
    const father = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({
        value: v.father_id,
        label: lab(v.father_id)
    });
    const mother = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({
        value: v.mother_id,
        label: lab(v.mother_id)
    });
    const spouse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({
        value: v.spouse_id,
        label: lab(v.spouse_id)
    });
    const opts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personOptions"])(g, perms);
    const marital = mSel ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["autoMarital"])({
        stored: v.marital_status,
        hasSpouse: !!(spouse.value || v.more_spouse_ids?.length || v.married_name || v.maiden_name),
        birth,
        death,
        living
    });
    const married = marital === "married" || marital === "divorced";
    // Save stays off until something is changed (a cropped / uploaded photo or a new PDF counts). The starting values are taken a
    // moment after opening, once the form has finished filling in its own defaults (surnames, spouse gender...).
    const curKey = JSON.stringify([
        genderSel,
        mSel,
        name,
        maiden,
        marriedName,
        living,
        birth,
        death,
        birthExact,
        deathExact,
        marriageExact,
        divorceBs,
        divorceExact,
        deathTithi,
        deathReason,
        birthTime,
        birthPlace,
        deathPlace,
        education,
        occupation,
        organization,
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hlKey"])(hl),
        docs.map((d)=>d.path),
        newDocs.map((f)=>f.name + f.size),
        marriageBs,
        phone,
        fb,
        pl.key,
        notes,
        nt,
        father.text,
        father.value,
        mother.text,
        mother.value,
        spouse.text,
        spouse.value,
        photo ? photo.size + photo.name : ""
    ]);
    const curRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(curKey);
    curRef.current = curKey;
    const [baseKey, setBaseKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const t = setTimeout(()=>setBaseKey(curRef.current), 400);
        return ()=>clearTimeout(t);
    }, []);
    const dirty = baseKey !== null && curKey !== baseKey;
    // ---- the form in parts: how much of each is filled, a one-line summary, which are open
    const effPlace = (x)=>!!(x.key || x.detail.trim());
    const placeBirth = pl.st.sameBirth ? pl.st.perm : pl.st.birth;
    const placeCur = pl.st.sameCur ? pl.st.perm : pl.st.cur;
    const cnt = (...x)=>x.filter(Boolean).length;
    const S = {
        person: {
            icon: "👤",
            title: "व्यक्तिगत",
            filled: cnt(name.trim(), genderSel),
            total: 2,
            sum: [
                name.trim(),
                genderSel === "M" ? "पुरुष" : genderSel === "F" ? "महिला" : ""
            ].filter(Boolean).join(" · ")
        },
        birth: {
            icon: "🎂",
            title: "जन्म",
            filled: cnt(birth, effPlace(placeBirth)),
            total: 2,
            sum: [
                birth && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(birth),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlacesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["compose"])(placeBirth)
            ].filter(Boolean).join(" · ")
        },
        marriage: {
            icon: "💍",
            title: "विवाह",
            filled: cnt(married || mSel !== null || v.marital_status && v.marital_status !== "unknown") + (married ? cnt(marriageBs) : 0),
            total: married ? 2 : 1,
            sum: [
                married ? "विवाहित" : "",
                marriageBs && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(marriageBs)
            ].filter(Boolean).join(" · ")
        },
        death: {
            icon: "🕯",
            title: "मृत्यु",
            filled: cnt(death, deathPlace.trim()),
            total: 2,
            sum: [
                death && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(death),
                deathPlace.trim()
            ].filter(Boolean).join(" · ")
        },
        edu: {
            icon: "🎓",
            title: "शिक्षा र पेशा",
            filled: cnt(education.trim(), occupation.trim()),
            total: 2,
            sum: [
                education.trim(),
                occupation.trim()
            ].filter(Boolean).join(" · ")
        },
        hl: {
            icon: "✨",
            title: "जीवन-विवरण",
            filled: cnt(hl.length),
            total: 1,
            sum: hl.length ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(hl.length)} विवरण` : ""
        },
        family: {
            icon: "👪",
            title: "परिवार",
            filled: cnt(father.value || father.newName, mother.value || mother.newName),
            total: 2,
            sum: [
                father.value ? byId[father.value]?.name : father.newName,
                mother.value ? byId[mother.value]?.name : mother.newName
            ].filter(Boolean).join(" · ")
        },
        contact: {
            icon: "☎️",
            title: "सम्पर्क",
            filled: cnt(phone.trim(), fb.trim()),
            total: 2,
            sum: [
                phone.trim() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(phone.trim()),
                fb.trim() && "Facebook"
            ].filter(Boolean).join(" · ")
        },
        addr: {
            icon: "📍",
            title: "ठेगाना र बसाइँसराइ",
            filled: cnt(effPlace(pl.st.perm), effPlace(placeCur)),
            total: 2,
            sum: [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlacesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["compose"])(pl.st.perm),
                pl.st.stays.length ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(pl.st.stays.length)} बसाइँसराइ` : ""
            ].filter(Boolean).join(" · ")
        },
        notes: {
            icon: "📝",
            title: "टिप्पणी",
            filled: 0,
            total: 0,
            sum: notes.trim().slice(0, 40)
        },
        docs: {
            icon: "📎",
            title: "थप कागजात (PDF)",
            filled: 0,
            total: 0,
            sum: docs.length + newDocs.length ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(docs.length + newDocs.length)} फाइल` : ""
        }
    };
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        const o = {
            person: true
        };
        if (focus === "places") o.addr = true;
        else {
            const first = Object.entries(S).find(([k, x])=>k !== "person" && x.total > 0 && x.filled < x.total && (k !== "death" || !living));
            if (first) o[first[0]] = true;
        }
        return o;
    });
    const sp = (k)=>({
            s: S[k],
            open: !!open[k],
            onToggle: ()=>setOpen((o)=>({
                        ...o,
                        [k]: !o[k]
                    }))
        });
    const counted = Object.entries(S).filter(([k, x])=>x.total > 0 && (k !== "death" || !living));
    const allDone = counted.reduce((a, [, x])=>a + x.filled, 0), allTotal = counted.reduce((a, [, x])=>a + x.total, 0);
    const allOpen = Object.keys(S).every((k)=>open[k]);
    // the same number the profile and "आजको प्रश्न" show (lib/vansh/completeness), computed on what is typed now
    const prof = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$completeness$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["completeness"])({
        id: "form",
        name,
        is_living: living,
        birth_bs: birth,
        birth_place: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlacesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["compose"])(placeBirth),
        address: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlacesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["compose"])(placeCur),
        death_bs: death,
        education,
        occupation
    });
    const spn = v.spouse_id && byId[v.spouse_id] ? byId[v.spouse_id].name : "";
    // a man marries a woman and a woman a man: while the gender is not chosen it follows the chosen spouse's
    const spG = spouse.value ? byId[spouse.value]?.gender : "";
    const gender = genderSel || (married && (spG === "M" || spG === "F") ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["oppositeGender"])(spG) : "");
    const sameGender = married && !!spouse.value && (gender === "M" || gender === "F") && spG === gender;
    /** A wife takes her husband's surname: keeps name / maiden / married names consistent. */ const marriedNames = ()=>{
        if (gender !== "F" || !married) return null;
        if (spouse.value && byId[spouse.value]?.gender === "F") return null;
        const hs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["surnameOf"])(spouse.value ? byId[spouse.value]?.name : spouse.newName);
        if (!hs) return null;
        const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["wifeNames"])(name, maiden.trim(), marriedName.trim(), hs);
        return r ? {
            name: r.name,
            maiden: r.maiden_name,
            married: r.married_name
        } : null;
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const r = marriedNames();
        if (!r) return;
        if (r.maiden !== maiden) setMaiden(r.maiden);
        if (r.married !== marriedName) setMarriedName(r.married);
        lm.current = r.married;
        if (r.name !== name) setName(r.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        gender,
        married,
        spouse.value,
        spouse.newName
    ]);
    const onMarriedName = (nv0)=>{
        const nv = nv0.trim();
        let n = name.trim();
        if (lm.current && n.endsWith(" " + lm.current)) n = n.slice(0, -(lm.current.length + 1));
        setName(nv ? n ? n + " " + nv : nv : n);
        lm.current = nv;
        setMarriedName(nv0);
    };
    const pickContact = async ()=>{
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const nav = navigator;
        if (!nav.contacts?.select) return toast("सम्पर्क छान्न Android Chrome (HTTPS) चाहिन्छ");
        try {
            const [c] = await nav.contacts.select([
                "name",
                "tel"
            ], {
                multiple: false
            });
            if (c?.tel?.[0]) setPhone(String(c.tel[0]).replace(/[^\d+]/g, ""));
            if (c?.name?.[0] && !name) setName(c.name[0]);
        } catch  {}
    };
    const title = action === "add" ? perms.isAdm ? "नयाँ व्यक्ति थप्ने" : "नयाँ व्यक्ति थप्ने अनुरोध" : `${p?.name} को प्रोफाइल ${perms.isAdm ? "सच्याउने" : "सच्याउने अनुरोध"}`;
    const submit = async ()=>{
        if (busy) return;
        if (father.pending || mother.pending || spouse.pending) return setErr(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SXMSG"]);
        if (pl.error) {
            setOpen((o)=>({
                    ...o,
                    addr: true
                }));
            return setErr(pl.error);
        }
        setBusy(true);
        setErr("");
        try {
            // use the surname-adjusted names exactly as the original did at submit time
            const mn = marriedNames();
            // a child added with a first name only takes the father's surname
            const fatherNm = father.value ? byId[father.value]?.name : father.newName;
            const finalName = mn?.name ?? (action === "add" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["withFatherSurname"])(name, fatherNm) : name);
            const finalMaiden = mn?.maiden ?? maiden;
            const finalMarried = mn?.married ?? marriedName;
            let photoUrl;
            let offlinePhoto;
            if (photo && navigator.onLine === false) {
                // no connection: the photo waits in the outbox and is uploaded together with the change
                offlinePhoto = {
                    blob: photo,
                    name: `${p?.id || "new"}-${Date.now()}.webp`
                };
            } else if (photo) {
                setErr("📸 फोटो अपलोड हुँदैछ...");
                const fileName = `${p?.id || "new"}-${Date.now()}.webp`;
                const { error: upErr } = await db.storage.from("profile-photos").upload(fileName, photo, {
                    contentType: photo.type || undefined
                });
                if (upErr) return setErr(`❌ फोटो अपलोड असफल: ${/row-level|policy/i.test(upErr.message) ? "तपाईंलाई फोटो राख्ने अनुमति छैन। एडमिनलाई भन्नुहोस्" : /size|large|payload/i.test(upErr.message) ? "फोटो धेरै ठूलो छ" : /network|fetch/i.test(upErr.message) ? "इन्टरनेट जडान जाँच्नुहोस्" : upErr.message}`);
                photoUrl = db.storage.from("profile-photos").getPublicUrl(fileName).data.publicUrl;
                setErr("");
            }
            const mk = (documents)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildPersonPayload"])({
                    action,
                    person: p,
                    married,
                    facebook: action === "update" ? fb : undefined,
                    photoUrl,
                    documents,
                    highlights: hl,
                    places: pl.payload(),
                    values: {
                        name: finalName,
                        gender,
                        father_id: father.value,
                        mother_id: mother.value,
                        spouse_id: spouse.value,
                        father_name: father.newName,
                        mother_name: mother.newName,
                        spouse_name: spouse.newName,
                        is_living: living,
                        birth_bs: birth,
                        death_bs: death,
                        phone,
                        address,
                        notes,
                        maiden_name: finalMaiden,
                        married_name: finalMarried,
                        birth_place: birthPlace,
                        death_place: deathPlace,
                        education,
                        occupation,
                        organization,
                        marital_status: marital,
                        marriage_bs: married ? marriageBs : "",
                        birth_exact: birthExact,
                        death_exact: deathExact,
                        marriage_exact: married && marriageExact,
                        birth_time: birthTime,
                        divorce_bs: marital === "divorced" ? divorceBs : "",
                        divorce_exact: marital === "divorced" && divorceExact,
                        death_tithi: living ? "" : deathTithi,
                        death_reason: living ? "" : deathReason
                    }
                }, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fbOk"]);
            // validate before any PDF is uploaded, so a typo does not leave orphan files in the bucket
            const probe = mk([
                ...docs,
                ...newDocs.map((f)=>({
                        path: "pending",
                        name: f.name,
                        size: f.size
                    }))
            ]);
            const savePv = async ()=>{
                if (!own || !Object.keys(pv).length) return null;
                const { error } = await db.rpc("set_my_privacy", {
                    p_privacy: {
                        ...pvBase || {},
                        ...pv
                    }
                });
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
                const up = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$docs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["uploadDocs"])(db, p?.id ?? null, newDocs);
                if (up.error || !up.docs) return setErr("❌ " + (up.error || "PDF अपलोड असफल"));
                allDocs = [
                    ...docs,
                    ...up.docs
                ];
                setErr("");
            }
            const res = newDocs.length ? mk(allDocs) : probe;
            if (res.error || !res.payload) return setErr(res.error || "");
            const payload = res.payload;
            const pe0 = await savePv();
            if (pe0) return setErr(pe0);
            if (res.facebookChanged && p) {
                if (perms.isAdm) {
                    const { error } = await db.rpc("set_facebook", {
                        pid: p.id,
                        url: res.facebook
                    });
                    if (error) return setErr(/fetch|network/i.test(error.message) ? "Facebook लिंक फेर्न इन्टरनेट चाहिन्छ; अरू परिवर्तन मात्र अहिले सुरक्षित गर्न सकिन्छ।" : error.message);
                    if (!Object.keys(payload).length) {
                        closeDialog();
                        toast("✅ सुरक्षित भयो");
                        await reload();
                        return;
                    }
                } else payload.facebook = res.facebook;
            }
            const e = await send(action, p?.id ?? null, payload, nt, offlinePhoto ? {
                photo: offlinePhoto
            } : undefined);
            if (e) setErr(e);
            else closeDialog();
        } finally{
            setBusy(false);
        }
    };
    const radio = (nmx, val, label, cur, set)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "radio",
                    name: nmx,
                    value: val,
                    checked: cur === val,
                    onChange: ()=>set(val)
                }, void 0, false, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 443,
                    columnNumber: 7
                }, this),
                label
            ]
        }, void 0, true, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 442,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "edw",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "eds",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "eds-pw",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `pp-av g${gender || "O"}`,
                                id: "eds-a",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                    g: gender,
                                    photo: prevUrl || v.photo_url,
                                    live: living
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 453,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 452,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "ghost pp-cam",
                                "aria-label": "फोटो अपलोड",
                                title: "फोटो अपलोड",
                                onClick: ()=>setPickMenu((x)=>!x),
                                children: "📷"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 455,
                                columnNumber: 11
                            }, this),
                            pickMenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "eds-pm",
                                role: "menu",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "menuitem",
                                        className: "ghost",
                                        onClick: ()=>{
                                            setPickMenu(false);
                                            cropRef.current?.openCamera();
                                        },
                                        children: "📷 क्यामेरा बाट"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 458,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "menuitem",
                                        className: "ghost",
                                        onClick: ()=>{
                                            setPickMenu(false);
                                            cropRef.current?.openGallery();
                                        },
                                        children: "🌄 ग्यालरी बाट"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 459,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 457,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 451,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        id: "eds-n",
                        children: name || "नयाँ व्यक्ति"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 463,
                        columnNumber: 9
                    }, this),
                    p && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "eds-i",
                        children: (()=>{
                            const rl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["relMap"])(g, me).R[p.id];
                            const age = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ageN"])(birth, living ? "" : death);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    rl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "💠 ",
                                            rl === "तपाईं" ? "तपाईं" : "तपाईंको " + rl
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 471,
                                        columnNumber: 26
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "🧬 पुस्ता# ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$generation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gnum"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["genNo"])(g, p.id)),
                                            age != null ? " · उमेर " + (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(age) + " वर्ष" : ""
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 472,
                                        columnNumber: 19
                                    }, this),
                                    address && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "📍 ",
                                            address
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 473,
                                        columnNumber: 31
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 470,
                                columnNumber: 17
                            }, this);
                        })()
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 465,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 450,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "edm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "edb",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 482,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "fprog",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "प्रोफाइल पूर्णता ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(prof ? prof.pct : allTotal ? Math.round(allDone / allTotal * 100) : 0),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 484,
                                                columnNumber: 36
                                            }, this),
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                children: "— जति थाहा छ त्यति भर्नुहोस्"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 484,
                                                columnNumber: 122
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 484,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("u", {
                                            style: {
                                                width: (prof ? prof.pct : allTotal ? Math.round(allDone / allTotal * 100) : 0) + "%"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 485,
                                            columnNumber: 16
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 485,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "ghost",
                                        onClick: ()=>setOpen(Object.fromEntries(Object.keys(S).map((k)=>[
                                                    k,
                                                    !allOpen
                                                ]))),
                                        children: allOpen ? "सबै बन्द" : "सबै खोल्ने"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 486,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 483,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("person"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "nrow",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "nm",
                                                children: [
                                                    "नाम",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        value: name,
                                                        onChange: (e)=>setName(e.target.value)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 492,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 490,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "fl",
                                                        children: "लिङ्ग"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 495,
                                                        columnNumber: 15
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rad seg",
                                                        children: [
                                                            radio("gx", "M", "पुरुष", gender, setGender),
                                                            radio("gx", "F", "महिला", gender, setGender),
                                                            radio("gx", "O", "अन्य", gender, setGender)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 496,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 494,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "fl",
                                                        children: "अवस्था"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 503,
                                                        columnNumber: 15
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rad seg",
                                                        children: [
                                                            radio("lv", "true", "जीवित", String(living), (x)=>setLiving(x === "true")),
                                                            radio("lv", "false", "दिवंगत", String(living), (x)=>setLiving(x === "true"))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 504,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 502,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 489,
                                        columnNumber: 11
                                    }, this),
                                    sameGender && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mut",
                                        style: {
                                            margin: ".4rem 0 0"
                                        },
                                        children: "⚠ दुवैको लिङ्ग एउटै छ — पति/पत्नीको लिङ्ग जाँच्नुहोस्।"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 510,
                                        columnNumber: 26
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pcw",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PhotoCrop$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            ref: cropRef,
                                            bare: true,
                                            onChange: setPhoto,
                                            current: v.photo_url
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 512,
                                            columnNumber: 13
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 511,
                                        columnNumber: 11
                                    }, this),
                                    pick([
                                        "photo_url"
                                    ], "फोटो")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 488,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("birth"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "edg",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "dtf wide",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "fl",
                                                    children: "जन्म मिति"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 519,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateField"], {
                                                    value: birth,
                                                    onChange: setBirth,
                                                    after: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProofBox"], {
                                                                checked: birthExact,
                                                                onChange: setBirthExact,
                                                                disabled: !birth
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 525,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "btime",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "समय"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                        lineNumber: 527,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        type: "time",
                                                                        value: birthTime,
                                                                        onChange: (e)=>setBirthTime(e.target.value),
                                                                        "aria-label": "जन्म समय (थाहा भए)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                        lineNumber: 528,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 526,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 524,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 520,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 518,
                                            columnNumber: 13
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 517,
                                        columnNumber: 11
                                    }, this),
                                    pick([
                                        "birth_bs"
                                    ], "जन्म मिति")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 516,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("marriage"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "बैवाहिक स्थिति",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                value: marital,
                                                onChange: (e)=>setMSel(e.target.value),
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MARITAL_OPTIONS"].map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: o.v,
                                                        children: o.l
                                                    }, o.v, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 542,
                                                        columnNumber: 17
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 540,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 538,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mbk",
                                        hidden: !married,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: [
                                                    "पति/पत्नी",
                                                    spn ? ": " + spn : "",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                                                        st: spouse,
                                                        options: opts,
                                                        allowNew: true
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 549,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 547,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "edg",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "dtf",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "fl",
                                                                children: "विवाह मिति"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 553,
                                                                columnNumber: 17
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateField"], {
                                                                value: marriageBs,
                                                                onChange: setMarriageBs,
                                                                after: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProofBox"], {
                                                                    checked: marriageExact,
                                                                    onChange: setMarriageExact,
                                                                    disabled: !marriageBs
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                    lineNumber: 554,
                                                                    columnNumber: 79
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 554,
                                                                columnNumber: 17
                                                            }, this),
                                                            v.more_spouse_ids?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                className: "mut",
                                                                children: "एकभन्दा बढी जोडी भएकाले यो मिति मुख्य जोडीको मात्र हो; अर्को जोडीसँग स्वतः मिल्दैन।"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 556,
                                                                columnNumber: 19
                                                            }, this) : spouse.value || spouse.newName ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                className: "mut",
                                                                children: "पति/पत्नी दुवैको विवाह मिति एउटै हुन्छ — एकमा राख्दा दुवैमा सच्चिन्छ।"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 558,
                                                                columnNumber: 19
                                                            }, this) : null
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 552,
                                                        columnNumber: 15
                                                    }, this),
                                                    marital === "divorced" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "dtf",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "fl",
                                                                children: "सम्बन्ध विच्छेद मिति"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 563,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateField"], {
                                                                value: divorceBs,
                                                                onChange: setDivorceBs,
                                                                after: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProofBox"], {
                                                                    checked: divorceExact,
                                                                    onChange: setDivorceExact,
                                                                    disabled: !divorceBs
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                    lineNumber: 564,
                                                                    columnNumber: 79
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 564,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 562,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 551,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                hidden: gender !== "F",
                                                children: [
                                                    "विवाहपछिको थर (पतिको थरबाट स्वतः)",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        value: marriedName,
                                                        onChange: (e)=>onMarriedName(e.target.value)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 570,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 568,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 546,
                                        columnNumber: 11
                                    }, this),
                                    married && pick([
                                        "marriage_bs",
                                        "divorce_bs"
                                    ], "विवाह र सम्बन्ध-विच्छेद मिति")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 537,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                hidden: living,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                    ...sp("death"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "edg",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "dtf",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fl",
                                                            children: "मृत्यु मिति"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 579,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateField"], {
                                                            value: death,
                                                            onChange: setDeath,
                                                            after: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProofBox"], {
                                                                checked: deathExact,
                                                                onChange: setDeathExact,
                                                                disabled: !death
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 580,
                                                                columnNumber: 69
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 580,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 578,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    children: [
                                                        "मृत्यु तिथि",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            value: deathTithi,
                                                            maxLength: 60,
                                                            onChange: (e)=>setDeathTithi(e.target.value),
                                                            placeholder: "जस्तै: भाद्र शुक्ल पञ्चमी"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 584,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 582,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 577,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "edg",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    children: [
                                                        "मृत्यु स्थान",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            value: deathPlace,
                                                            onChange: (e)=>setDeathPlace(e.target.value)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 590,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 588,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    children: [
                                                        "मृत्युको कारण",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            value: deathReason,
                                                            maxLength: 120,
                                                            onChange: (e)=>setDeathReason(e.target.value),
                                                            placeholder: "जस्तै: बिरामी, दुर्घटना"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 594,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 592,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 587,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 576,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 575,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("edu"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "edg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: [
                                                    "शिक्षा",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        value: education,
                                                        onChange: (e)=>setEducation(e.target.value),
                                                        placeholder: "जस्तै: स्नातक, SLC"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 603,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 601,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: [
                                                    "पेशा",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        value: occupation,
                                                        onChange: (e)=>setOccupation(e.target.value),
                                                        placeholder: "जस्तै: शिक्षक, किसान"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 607,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 605,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 600,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "कार्यरत संस्था",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                value: organization,
                                                onChange: (e)=>setOrganization(e.target.value),
                                                placeholder: "जस्तै: विद्यालय, बैंक, कार्यालयको नाम"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 612,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 610,
                                        columnNumber: 11
                                    }, this),
                                    pick([
                                        "education",
                                        "occupation",
                                        "organization"
                                    ], "शिक्षा र पेशा")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 599,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("hl"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$HighlightsEditor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HighlightsEditor"], {
                                        value: hl,
                                        onChange: setHl
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 617,
                                        columnNumber: 11
                                    }, this),
                                    pick([
                                        "highlights"
                                    ], "जीवन-विवरण")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 616,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("family"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "edg",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "बुबा",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                                                    st: father,
                                                    options: opts,
                                                    allowNew: true
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 624,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 622,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "आमा",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                                                    st: mother,
                                                    options: opts,
                                                    allowNew: true
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 628,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 626,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 621,
                                    columnNumber: 11
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 620,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("contact"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "edg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: [
                                                    "हालको फोन नम्बर",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            display: "flex",
                                                            gap: ".4rem"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NumInput"], {
                                                                value: phone,
                                                                onChange: setPhone,
                                                                inputMode: "tel"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 637,
                                                                columnNumber: 17
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                className: "ghost",
                                                                "aria-label": "सम्पर्कबाट छान्ने",
                                                                onClick: pickContact,
                                                                children: "📇"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                lineNumber: 638,
                                                                columnNumber: 17
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 636,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 634,
                                                columnNumber: 13
                                            }, this),
                                            action === "update" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: [
                                                    "Facebook लिंक",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        value: fb,
                                                        onChange: (e)=>setFb(e.target.value),
                                                        placeholder: "https://facebook.com/..."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 644,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 642,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 633,
                                        columnNumber: 11
                                    }, this),
                                    pick([
                                        "phone"
                                    ], "फोन नम्बर"),
                                    action === "update" && pick([
                                        "facebook"
                                    ], "Facebook")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 632,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("addr"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlacesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlacesSection"], {
                                        api: pl,
                                        direct: perms.isStaff || action === "update" && !!p && p.id === me?.position_person_id
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 652,
                                        columnNumber: 11
                                    }, this),
                                    pick([
                                        "address",
                                        "places"
                                    ], "ठेगाना र बसाइँसराइको बाटो"),
                                    pick([
                                        "birth_place"
                                    ], "जन्मस्थान")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 651,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("notes"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "टिप्पणी",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                            rows: 2,
                                            value: notes,
                                            onChange: (e)=>setNotes(e.target.value)
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 659,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 657,
                                    columnNumber: 11
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 656,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                ...sp("docs"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mut",
                                        style: {
                                            margin: ".3rem 0"
                                        },
                                        children: "नोटभन्दा बढी जानकारी, हस्तलेखन वा कृतिहरू। PDF मात्र, एउटा बढीमा १०MB, बढीमा १० फाइल।"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 663,
                                        columnNumber: 11
                                    }, this),
                                    (docs.length > 0 || newDocs.length > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "docs",
                                        children: [
                                            docs.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: "ghost",
                                                            title: "खोल्ने",
                                                            onClick: async ()=>{
                                                                const e = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$docs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["openDoc"])(db, d.path);
                                                                if (e) setErr(e);
                                                            },
                                                            children: [
                                                                "📄 ",
                                                                d.name
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 668,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: "ghost dx",
                                                            "aria-label": `${d.name} हटाउने`,
                                                            onClick: ()=>setDocs((l)=>l.filter((x)=>x.path !== d.path)),
                                                            children: "✕"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 669,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, d.path, true, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 667,
                                                    columnNumber: 17
                                                }, this)),
                                            newDocs.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                flex: 1,
                                                                minWidth: 0,
                                                                overflow: "hidden",
                                                                textOverflow: "ellipsis",
                                                                whiteSpace: "nowrap"
                                                            },
                                                            children: [
                                                                "📄 ",
                                                                f.name,
                                                                " ",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                    children: "(सुरक्षित गर्दा अपलोड हुन्छ)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                                    lineNumber: 674,
                                                                    columnNumber: 138
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 674,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: "ghost dx",
                                                            "aria-label": `${f.name} हटाउने`,
                                                            onClick: ()=>setNewDocs((l)=>l.filter((_, j)=>j !== i)),
                                                            children: "✕"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                            lineNumber: 675,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, f.name + i, true, {
                                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                    lineNumber: 673,
                                                    columnNumber: 17
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 665,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "dz" + (dragOver ? " over" : ""),
                                        onDragOver: (e)=>{
                                            e.preventDefault();
                                            setDragOver(true);
                                        },
                                        onDragLeave: ()=>setDragOver(false),
                                        onDrop: (e)=>{
                                            e.preventDefault();
                                            setDragOver(false);
                                            addFiles(Array.from(e.dataTransfer.files));
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "dz-i",
                                                "aria-hidden": "true",
                                                children: "📎"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 686,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "PDF यहाँ तान्नुहोस्"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 687,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "वा थिचेर फाइल छान्नुहोस्"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 688,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "file",
                                                accept: "application/pdf,.pdf",
                                                multiple: true,
                                                "aria-label": "PDF थप्ने",
                                                onChange: (e)=>{
                                                    const fl = Array.from(e.target.files || []);
                                                    e.target.value = "";
                                                    addFiles(fl);
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 689,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 680,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 662,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {
                                label: "एडमिनलाई सन्देश (स्रोत/प्रमाण)",
                                value: nt,
                                onChange: setNt
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 698,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "msg",
                                id: "fm",
                                children: err
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 699,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 481,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "edf",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                "data-save": true,
                                onClick: submit,
                                disabled: busy || !dirty,
                                title: dirty ? undefined : "कुनै परिवर्तन गरिएको छैन",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GOT"])(perms.isAdm)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 702,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: closeDialog,
                                children: "रद्द"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 703,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 701,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 480,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 449,
        columnNumber: 5
    }, this);
}
let kidKey = 0;
const newKid = ()=>({
        key: ++kidKey,
        name: "",
        gender: "M",
        is_living: true,
        birth_bs: "",
        birth_place: "",
        married: false,
        spouse: ""
    });
function KidsDialog({ parent }) {
    const { g, perms, me, submit, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const sp = g.spousesOf(parent);
    const [other, setOther] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(sp.length === 1 ? sp[0] : "");
    const [kids, setKids] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        newKid()
    ]);
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const upd = (key, patch)=>setKids((ks)=>ks.map((k)=>k.key === key ? {
                    ...k,
                    ...patch
                } : k));
    const otherList = sp.length ? sp.map((i)=>g.byId[i]) : g.people.filter((p)=>perms.can(p.id));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    parent.name,
                    '" का सन्तान थप्ने'
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 728,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "अर्को अभिभावक (",
                    parent.gender === "F" ? "बुबा" : "आमा",
                    ") — सूचीमा नभए पहिले उनको विवरण थप्नुहोस्",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: other,
                        onChange: (e)=>setOther(e.target.value),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "— छैन —"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 732,
                                columnNumber: 11
                            }, this),
                            otherList.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: p.id,
                                    children: p.name
                                }, p.id, false, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 734,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 731,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 729,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "krows",
                children: kids.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "kcard",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "edg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "नाम *",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                value: k.name,
                                                onChange: (e)=>upd(k.key, {
                                                        name: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 744,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 742,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "लिङ्ग",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                value: k.gender,
                                                onChange: (e)=>upd(k.key, {
                                                        gender: e.target.value
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "M",
                                                        children: "छोरा"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 749,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "F",
                                                        children: "छोरी"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 750,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "—"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 751,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 748,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 746,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 741,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "edg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: "जन्म मिति (BS)"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 757,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateField"], {
                                                value: k.birth_bs,
                                                onChange: (x)=>upd(k.key, {
                                                        birth_bs: x
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 758,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 756,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "जन्म स्थान",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                value: k.birth_place,
                                                onChange: (e)=>upd(k.key, {
                                                        birth_place: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 762,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 760,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 755,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "edg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "अवस्था",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                value: String(k.is_living),
                                                onChange: (e)=>upd(k.key, {
                                                        is_living: e.target.value === "true"
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "true",
                                                        children: "जीवित"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 769,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "false",
                                                        children: "दिवंगत"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                        lineNumber: 770,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 768,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 766,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "rcb",
                                        style: {
                                            marginTop: "1.8rem"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "checkbox",
                                                checked: k.married,
                                                onChange: (e)=>upd(k.key, {
                                                        married: e.target.checked
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                                lineNumber: 774,
                                                columnNumber: 17
                                            }, this),
                                            " विवाहित"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 773,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 765,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "k-sp",
                                hidden: !k.married,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: k.gender === "M" ? "पत्नीको नाम" : k.gender === "F" ? "पतिको नाम" : "पति/पत्नीको नाम"
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 779,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            value: k.spouse,
                                            onChange: (e)=>upd(k.key, {
                                                    spouse: e.target.value
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                            lineNumber: 780,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 778,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 777,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "bad k-x",
                                onClick: ()=>kids.length > 1 && setKids(kids.filter((x)=>x.key !== k.key)),
                                children: "× हटाउने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 783,
                                columnNumber: 13
                            }, this)
                        ]
                    }, k.key, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 740,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 738,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "ghost",
                    onClick: ()=>setKids([
                            ...kids,
                            newKid()
                        ]),
                    children: "+ अर्को सन्तान"
                }, void 0, false, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 790,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 789,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {
                value: note,
                onChange: setNote
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 792,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                id: "fm",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 793,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "data-save": true,
                        onClick: async ()=>{
                            if (!me) return;
                            if (!perms.canEdit(parent.id)) return setErr("यो व्यक्ति तपाईंको सम्पादन क्षेत्रमा हुनुहुन्न।");
                            const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildKidRequests"])(me, parent, other, kids, note, sp.length, parent.gender === "F" ? g.byId[other]?.name : parent.name);
                            if (r.error || !r.requests) return setErr(r.error || "");
                            const e = await submit(r.requests, `✅ ${r.requests.length} सन्तानको अनुरोध पठाइयो`);
                            if (e) setErr(e);
                            else closeDialog();
                        },
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GOT"])(perms.isAdm)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 795,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 809,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 794,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 727,
        columnNumber: 5
    }, this);
}
function SpouseDialog({ p }) {
    const { g, perms, me, send, submit, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const { byId } = g;
    const sx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({});
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const opts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personOptions"])(g, perms);
    const go = async ()=>{
        if (!me) return;
        if (sx.pending) return setErr(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SXMSG"]);
        const pl = {};
        const extra = [];
        const sw = sx.value ? byId[sx.value] : null;
        if (sx.value) {
            if (sx.value === p.id) return setErr("आफैंलाई छान्न मिल्दैन।");
            pl.add_spouse_id = sx.value;
        } else if (sx.newName.trim()) pl.add_spouse_name = sx.newName.trim();
        else return setErr("सूचीबाट छान्नुहोस् वा नाम लेख्नुहोस्।");
        const diff = (r, o)=>Object.fromEntries([
                "name",
                "maiden_name",
                "married_name"
            ].filter((k)=>r && String(r[k] || "") !== String(o[k] || "")).map((k)=>[
                    k,
                    r[k]
                ]));
        if (p.gender === "F") {
            Object.assign(pl, diff((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["wifeNames"])(p.name, p.maiden_name, p.married_name, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["surnameOf"])(sw ? sw.name : sx.newName)), p));
        } else if (p.gender === "M") {
            if (!sw) {
                const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["wifeNames"])(sx.newName.trim(), "", "", (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["surnameOf"])(p.name));
                if (r) pl.add_spouse_name = r.name;
            } else if (sw.gender === "F" && perms.canEdit(sw.id)) {
                const ch = diff((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["wifeNames"])(sw.name, sw.maiden_name, sw.married_name, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["surnameOf"])(p.name)), sw);
                if (Object.keys(ch).length) extra.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["makeRequest"])(me, "update", sw.id, ch, note));
            }
        }
        let e;
        if (!extra.length) e = await send("update", p.id, pl, note);
        else {
            if (!perms.isStaff && (perms.act !== "premium" || !perms.canEdit(p.id) || pl.add_spouse_id && !perms.canEdit(String(pl.add_spouse_id)))) return setErr("यो व्यक्ति तपाईंको सम्पादन क्षेत्रमा हुनुहुन्न।");
            e = await submit([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["makeRequest"])(me, "update", p.id, pl, note),
                ...extra
            ], "✅ अनुरोध पठाइयो — एडमिनको स्वीकृतिपछि देखिनेछ");
        }
        if (e) setErr(e);
        else closeDialog();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    p.name,
                    '" को अर्को पति/पत्नी'
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 866,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "सूचीबाट छान्नुहोस् वा नयाँ नाम लेख्नुहोस्",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                        st: sx,
                        options: opts,
                        allowNew: true
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 869,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 867,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: 'सन्तान थप्दा "अर्को अभिभावक" मा सम्बन्धित पत्नी/पति छान्नुहोस्, सन्तान आ-आफ्नी आमाको मुनि देखिन्छन्।'
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 871,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {
                value: note,
                onChange: setNote
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 872,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                id: "fm",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 873,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "data-save": true,
                        onClick: go,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GOT"])(perms.isAdm)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 875,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 876,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 874,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 865,
        columnNumber: 5
    }, this);
}
function ParentDialog({ p, k }) {
    const { g, perms, send, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const L = k === "father" ? "बुबा" : "आमा";
    const sx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({});
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    p.name,
                    '" का ',
                    L,
                    " थप्ने"
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 891,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    L,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                        st: sx,
                        options: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personOptions"])(g, perms),
                        allowNew: true
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 896,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 894,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "सूचीबाट छान्नुहोस् वा नयाँ नाम लेख्नुहोस्। बाँकी विवरण पछि Edit बाट भर्न सकिन्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 898,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {
                value: note,
                onChange: setNote
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 899,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                id: "fm",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 900,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "data-save": true,
                        onClick: async ()=>{
                            if (sx.pending) return setErr(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SXMSG"]);
                            const pl = {};
                            if (sx.value) pl[k + "_id"] = sx.value;
                            else if (sx.newName.trim()) pl[k + "_name"] = sx.newName.trim();
                            else return setErr("सूचीबाट छान्नुहोस् वा नाम लेख्नुहोस्।");
                            const e = await send("update", p.id, pl, note);
                            if (e) setErr(e);
                            else closeDialog();
                        },
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GOT"])(perms.isAdm)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 902,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 917,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 901,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 890,
        columnNumber: 5
    }, this);
}
function AddMenu({ p }) {
    const { openDialog, closeDialog, toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const hp = !!p.father_id;
    const hm = !!p.mother_id;
    const go = (r)=>{
        if (r === "kids") openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KidsDialog, {
            parent: p
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 929,
            columnNumber: 34
        }, this));
        else if (r === "spouse") openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SpouseDialog, {
            p: p
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 930,
            columnNumber: 41
        }, this));
        else if (r === "sib") {
            if (!hp && !hm) return toast("पहिले यो व्यक्तिको बुबा वा आमा थप्नुहोस्");
            openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PersonForm, {
                action: "add",
                pre: {
                    father_id: p.father_id || "",
                    mother_id: p.mother_id || ""
                }
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 933,
                columnNumber: 18
            }, this), true);
        } else openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ParentDialog, {
            p: p,
            k: r
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 934,
            columnNumber: 23
        }, this));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    p.name,
                    '" सँग को थप्ने?'
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 938,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "कुन नाता थप्ने छान्नुहोस्।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 939,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relg",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: hp,
                        onClick: ()=>go("father"),
                        children: [
                            " बुबा",
                            hp ? " (पहिले नै हुनुहुन्छ)" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 941,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: hm,
                        onClick: ()=>go("mother"),
                        children: [
                            " आमा",
                            hm ? " (पहिले नै हुनुहुन्छ)" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 942,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>go("spouse"),
                        children: " पति/पत्नी"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 943,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>go("kids"),
                        children: " छोरा/छोरी"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 944,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>go("sib"),
                        children: " दाजुभाइ/दिदीबहिनी"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 945,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 940,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "ghost",
                    onClick: closeDialog,
                    children: "रद्द"
                }, void 0, false, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 948,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 947,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 937,
        columnNumber: 5
    }, this);
}
function InviteDialog({ p }) {
    const { db, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [roles, setRoles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        "general"
    ]);
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [link, setLink] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const list = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ORDER"].slice().reverse().filter((r)=>r !== "admin");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    p.name,
                    '" का लागि निम्तो लिंक'
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 963,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "यो लिंक यिनै व्यक्तिको प्रोफाइलका लागि मात्र हो, एकपटक मात्र चल्छ र १४ दिनमा सकिन्छ। लिंक हात पर्ने जोसुकैले लगइन गरे यो प्रोफाइल पाउँछ, त्यसैले सही व्यक्तिलाई मात्र पठाउनुहोस्।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 964,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "roles",
                children: list.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "rcb",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: roles.includes(r),
                                onChange: (e)=>setRoles(e.target.checked ? [
                                        ...roles,
                                        r
                                    ] : roles.filter((x)=>x !== r))
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 970,
                                columnNumber: 13
                            }, this),
                            " ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ROLE_L"][r]
                        ]
                    }, r, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 969,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 967,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                id: "fm",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 979,
                columnNumber: 7
            }, this),
            link && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "ivo",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "लिंक",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                readOnly: true,
                                value: link,
                                onClick: (e)=>e.target.select()
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 984,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 982,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: "सन्देशसहित कपी भयो। पुरानो लिंक भएको भए रद्द भयो।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 986,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 981,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: async ()=>{
                            if (!roles.length) return setErr("कम्तिमा एक भूमिका छान्नुहोस्।");
                            const { data, error } = await db.rpc("create_invite", {
                                p_person: p.id,
                                p_roles: roles
                            });
                            if (error) return setErr(error.message);
                            const l = `${siteUrl()}?invite=${data}`;
                            navigator.clipboard?.writeText(`नमस्ते ${p.name}! हाम्रो वंशावलीमा तपाईंको प्रोफाइलमा जोडिन यो लिंक खोल्नुहोस्: ${l}`).catch(()=>{});
                            setErr("");
                            setLink(l);
                        },
                        children: "लिंक बनाउने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 990,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "बन्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1003,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 989,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 962,
        columnNumber: 5
    }, this);
}
// ---------------- kinship reference ("म फलानाको … हुँ") ----------------
const ANCHOR_LABEL = [
    [
        "son",
        "छोरा"
    ],
    [
        "daughter",
        "छोरी"
    ],
    [
        "father",
        "बुबा"
    ],
    [
        "mother",
        "आमा"
    ],
    [
        "husband",
        "पति"
    ],
    [
        "wife",
        "पत्नी"
    ],
    [
        "brother",
        "दाजु / भाइ"
    ],
    [
        "sister",
        "दिदी / बहिनी"
    ]
];
function AnchorDialog({ userId, current, onDone }) {
    const { db, g, perms, me, closeDialog, toast, boot } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    // admin opening it from the tree can pick which member the sentence is about ("" = me)
    const [subj, setSubj] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [members, setMembers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (userId || !perms.isAdm) return;
        db.from("profiles").select("id,full_name,email,custom_anchor").order("full_name").then(({ data })=>setMembers(data || []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        db,
        userId,
        perms.isAdm
    ]);
    const uid = userId || subj;
    const direct = !!uid || perms.isAdm;
    const cur = userId ? current : subj ? members.find((m)=>m.id === subj)?.custom_anchor : me?.custom_anchor;
    const [rel, setRel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(cur?.relation_type || "");
    const sx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({
        value: cur?.target_id,
        label: cur?.target_id ? g.byId[cur.target_id]?.name || "" : ""
    });
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mine, setMine] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (direct) return;
        db.rpc("my_anchor_request").then(({ data })=>setMine(data || null));
    }, [
        db,
        direct
    ]);
    const opts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personOptions"])(g, perms, (p)=>{
        const f = p.father_id ? g.byId[p.father_id] : null;
        return (f ? " (बुबा: " + f.name + ")" : "") + (p.birth_bs ? " · " + String(p.birth_bs).slice(0, 4) : "");
    });
    const target = sx.value ? g.byId[sx.value] : undefined;
    const relT = ANCHOR_LABEL.find(([v])=>v === rel)?.[1];
    const subjM = members.find((m)=>m.id === subj);
    const who = userId ? "यो सदस्य" : subj ? subjM?.full_name || subjM?.email || "सदस्य" : "म";
    const verb = uid ? "हुनुहुन्छ" : "हुँ";
    const pickSubj = (id)=>{
        setSubj(id);
        const a = id ? members.find((m)=>m.id === id)?.custom_anchor : me?.custom_anchor;
        setRel(a?.relation_type || "");
        if (a?.target_id) sx.pickValue(a.target_id, g.byId[a.target_id]?.name || "");
        else sx.setText("");
        setErr("");
    };
    // what the choice means for the family: the "me" the kinship terms will be counted from
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!target || !rel) return null;
        const v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["withAnchor"])(g.people, {
            position_person_id: null,
            position_parent_id: null,
            custom_anchor: {
                target_id: target.id,
                relation_type: rel
            }
        });
        const list = v.people;
        const by = {};
        list.forEach((x)=>by[x.id] = x);
        const m = by[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VIRTUAL_ME"]];
        if (!m) return null;
        const nm = (id)=>id && by[id] ? perms.nm(by[id]) : "";
        const sibs = list.filter((x)=>x.id !== m.id && (m.father_id && x.father_id === m.father_id || m.mother_id && x.mother_id === m.mother_id)).map((x)=>perms.nm(x));
        const kids = list.filter((x)=>x.father_id === m.id || x.mother_id === m.id).map((x)=>perms.nm(x));
        return {
            father: nm(m.father_id),
            mother: nm(m.mother_id),
            spouse: nm(m.spouse_id),
            sibs,
            kids
        };
    }, [
        g,
        target,
        rel,
        perms
    ]);
    const warn = target && (rel === "husband" && target.gender === "M" || rel === "wife" && target.gender === "F") ? "सावधान: दुवै एउटै लिङ्गका देखिन्छन् — नाता फेरि जाँच्नुहोस्।" : "";
    const save = async (clear)=>{
        if (!clear && !sx.value) return setErr("पहिलो ठाउँमा सूचीबाट व्यक्ति छान्नुहोस्।");
        if (!clear && !rel) return setErr("दोस्रो ठाउँमा नाता छान्नुहोस्।");
        setBusy(true);
        setErr("");
        let error;
        if (!clear && !direct) ({ error } = await db.rpc("request_anchor", {
            p_target: sx.value,
            p_rel: rel
        }));
        else {
            const args = clear ? {
                p_target: null,
                p_rel: null
            } : {
                p_target: sx.value,
                p_rel: rel
            };
            ({ error } = uid ? await db.rpc("admin_set_anchor", {
                p_user: uid,
                ...args
            }) : await db.rpc("set_my_anchor", args));
        }
        setBusy(false);
        if (error) return setErr(error.message);
        toast(clear ? "सन्दर्भ हटाइयो" : direct ? "✅ सन्दर्भ सुरक्षित भयो" : "✅ अनुरोध एडमिनलाई पठाइयो — स्वीकृत भएपछि लागू हुन्छ");
        closeDialog();
        if (!uid || uid === me?.id) await boot();
        onDone?.();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dlw",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: "🧭 नाता गणनाको सन्दर्भ"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1094,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: [
                    "नाताका शब्द (काका, भतिजा, भिनाजु…) यहाँबाट गनिन्छन्। खाली ठाउँ भर्नुहोस्।",
                    direct ? "" : " तपाईंको छनोट एडमिनले स्वीकृत गरेपछि मात्र लागू हुन्छ।"
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1095,
                columnNumber: 7
            }, this),
            !direct && mine?.status === "pending" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "msg",
                style: {
                    color: "#7d5a1e"
                },
                children: [
                    "⏳ पर्खाइमा: “म ",
                    mine.target_name,
                    " को ",
                    ANCHOR_LABEL.find(([v])=>v === mine.relation_type)?.[1],
                    " हुँ”। नयाँ अनुरोध पठाएमा यो बदलिन्छ।"
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1099,
                columnNumber: 9
            }, this),
            !direct && mine?.status === "rejected" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "msg",
                children: "पछिल्लो अनुरोध एडमिनले स्वीकार गरेनन्। ठीक नाता छानेर फेरि पठाउन सक्नुहुन्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1101,
                columnNumber: 50
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "anc-sent",
                children: [
                    !userId && perms.isAdm ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: subj,
                        onChange: (e)=>pickSubj(e.target.value),
                        "aria-label": "सदस्य",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "म"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1105,
                                columnNumber: 13
                            }, this),
                            members.filter((m)=>m.id !== me?.id).map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: m.id,
                                    children: m.full_name || m.email
                                }, m.id, false, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 1107,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1104,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: who
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1111,
                        columnNumber: 11
                    }, this),
                    !userId && perms.isAdm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "सदस्य"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1113,
                        columnNumber: 36
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "anc-blank",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                            st: sx,
                            options: opts
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                            lineNumber: 1114,
                            columnNumber: 36
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1114,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "को"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: rel,
                        onChange: (e)=>setRel(e.target.value),
                        "aria-label": "नाता",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "— नाता छान्नुहोस् —"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1117,
                                columnNumber: 11
                            }, this),
                            ANCHOR_LABEL.map(([v, t])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: v,
                                    children: t
                                }, v, false, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 1119,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            uid ? "हुनुहुन्छ" : "हुँ",
                            "।"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1102,
                columnNumber: 7
            }, this),
            target && relT ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "anc-confirm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "anc-full",
                        children: [
                            "“",
                            who,
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: target.name
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1126,
                                columnNumber: 44
                            }, this),
                            " को ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: relT
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1126,
                                columnNumber: 68
                            }, this),
                            " ",
                            verb,
                            "।”"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1126,
                        columnNumber: 11
                    }, this),
                    result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: [
                            result.father && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    "बुबा: ",
                                    result.father
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1129,
                                columnNumber: 33
                            }, this),
                            result.mother && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    "आमा: ",
                                    result.mother
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1130,
                                columnNumber: 33
                            }, this),
                            result.spouse && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    "जीवनसाथी: ",
                                    result.spouse
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1131,
                                columnNumber: 33
                            }, this),
                            result.sibs.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    "दाजुभाइ/दिदीबहिनी: ",
                                    result.sibs.slice(0, 6).join(", "),
                                    result.sibs.length > 6 ? " …" : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1132,
                                columnNumber: 42
                            }, this),
                            result.kids.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    "सन्तान: ",
                                    result.kids.slice(0, 6).join(", "),
                                    result.kids.length > 6 ? " …" : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1133,
                                columnNumber: 42
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1128,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        style: {
                            margin: ".2rem 0 0"
                        },
                        children: "माथिको वाक्य र विवरण सही छ भने मात्र पठाउनुहोस्।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1136,
                        columnNumber: 11
                    }, this),
                    warn && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "msg",
                        children: warn
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1137,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1125,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "व्यक्ति र नाता दुवै छानेपछि पूरा वाक्य यहाँ देखिन्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1140,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                style: {
                    fontSize: ".82rem"
                },
                children: "यहाँ सीधा नाता मात्र छान्न मिल्छ (छोरा/छोरी, बुबा/आमा, पति/पत्नी, दाजुभाइ/दिदीबहिनी)। भतिजा, भान्जा, नाति आदि भए त्यसको सीधा अभिभावक वा दाजुभाइलाई छानेर आफ्नो नाता भन्नुहोस् — जस्तै भतिजा भए आफ्नो बुबालाई छानेर “छोरा”।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: busy || !target || !rel,
                        onClick: ()=>save(false),
                        children: direct ? "सुरक्षित गर्ने" : "एडमिनलाई पठाउने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1145,
                        columnNumber: 9
                    }, this),
                    cur && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "bad",
                        onClick: ()=>save(true),
                        children: "सन्दर्भ हटाउने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1146,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1147,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1144,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 1093,
        columnNumber: 5
    }, this);
}
function PasswordDialog() {
    const { db, closeDialog, toast, me } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [a, setA] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [b, setB] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // signed in with Google/Facebook only: this adds a password; otherwise it changes the existing one
    const [adding, setAdding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        db.auth.getUser().then(({ data })=>{
            const ids = (data.user?.identities || []).map((i)=>i.provider);
            setAdding(ids.length > 0 && !ids.includes("email"));
        });
    }, [
        db
    ]);
    const save = async ()=>{
        if (a.length < 8) return setErr("पासवर्ड कम्तिमा ८ अक्षरको हुनुपर्छ।");
        if (a !== b) return setErr("दुई पासवर्ड मिलेन।");
        if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$pwned$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pwnedCount"])(a)) return setErr(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$pwned$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PWNED_MSG"]);
        const { error } = await db.auth.updateUser({
            password: a
        });
        if (error) return setErr(error.message);
        toast(adding ? "✅ अब इमेल र पासवर्डले पनि लगइन गर्न सकिन्छ" : "✅ पासवर्ड परिवर्तन भयो");
        closeDialog();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    "🔑 ",
                    adding ? "इमेल / पासवर्ड जोड्ने" : "पासवर्ड परिवर्तन"
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1178,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: adding ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        "तपाईं Google/Facebook बाट लगइन हुनुभएको छ। पासवर्ड राखेपछि ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: me?.email
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                            lineNumber: 1181,
                            columnNumber: 72
                        }, this),
                        " र यो पासवर्डले पनि लगइन गर्न सकिन्छ।"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 1181,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: me?.email
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                            lineNumber: 1183,
                            columnNumber: 13
                        }, this),
                        " को नयाँ पासवर्ड राख्नुहोस्। अर्को पटकदेखि यही पासवर्डले लगइन गर्नुपर्छ।"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 1183,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1179,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PasswordField"], {
                label: "नयाँ पासवर्ड",
                value: a,
                onChange: setA,
                autoComplete: "new-password"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PasswordField"], {
                label: "पासवर्ड फेरि लेख्नुहोस्",
                value: b,
                onChange: setB,
                autoComplete: "new-password",
                onEnter: save
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "data-save": true,
                        onClick: save,
                        children: "सुरक्षित गर्ने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1190,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1191,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1189,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 1177,
        columnNumber: 5
    }, this);
}
function BranchPrintDialog({ p }) {
    const { gPrint: g, perms, openDialog, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const mkStamp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$DownloadPreview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStampMaker"])();
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const run = async ()=>{
        setBusy(true);
        setErr("");
        try {
            const st = await mkStamp(`branch|${p.id}`);
            if (p.hidden || !g.byId[p.id]) throw new Error("लुकाइएको सदस्य वा उनको शाखा छापिँदैन।");
            const out = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$branchPrint$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["branchPrint"])(g, p.id, {
                can: perms.can,
                nm: perms.nm
            }, "a3", st, (ps)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$exporters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadPhotos"])(ps, perms.can));
            openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$DownloadPreview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DownloadPreview"], {
                data: {
                    blob: out.blob,
                    fileName: `baral-banshabrikshya-${p.name.replace(/\s+/g, "-")}-shakha-A3.pdf`,
                    images: out.pages.map((x)=>({
                            src: x.thumb,
                            label: x.label
                        })),
                    note: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(out.cascadePages)} झरना पृष्ठ + ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(out.chartPages)} चार्ट पृष्ठ · हस्ताक्षर ID ${st.id}`
                },
                onCancel: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(BranchPrintDialog, {
                        p: p
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1218,
                        columnNumber: 38
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1211,
                columnNumber: 9
            }, this));
        } catch (e) {
            setErr(e.message || "PDF बनाउन सकिएन");
        } finally{
            setBusy(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    "🖨 शाखा प्रिन्ट — ",
                    p.name
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    "यहाँ बाट तपाईले आफ्नो सबै भन्दा तल बाट ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$branchPrint$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRANCH_LEVELS"]),
                    " पुस्ता माथि सम्म मात्र प्रिन्ट गर्न सक्नुहुन्छ। A3 पेपरमा ठाडो (portrait) झरना ढाँचाका पृष्ठ र त्यसपछि चार्टका पृष्ठ भएको PDF बन्छ — डाउनलोड अघि हेर्न पाइन्छ।"
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1230,
                columnNumber: 7
            }, this),
            err && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                role: "alert",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1231,
                columnNumber: 15
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                style: {
                    marginTop: ".9rem"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: busy,
                        onClick: run,
                        children: busy ? "बन्दैछ…" : "👁 हेर्ने / डाउनलोड"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        disabled: busy,
                        onClick: ()=>{
                            closeDialog();
                            setTimeout(()=>window.dispatchEvent(new Event("vv-open-download")), 50);
                        },
                        children: "मुख्य डाउनलोड मेनुमा जाने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1234,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1232,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 1228,
        columnNumber: 5
    }, this);
}
const REL_L = {
    father: "बुबा",
    mother: "आमा",
    spouse: "पति/पत्नी",
    kid: "छोरा/छोरी",
    sib: "दाजुभाइ/दिदीबहिनी"
};
/** every ancestor of id (through father / mother) */ function ancestorsOf(byId, id) {
    const seen = new Set();
    const up = (x)=>{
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
function LinkRelationDialog({ p, initRel, said }) {
    const { g, perms, send, openDialog, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [rel, setRel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initRel || "");
    const sx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({});
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // same name, same relation: the father's name and the birth year tell them apart
    const opts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personOptions"])(g, perms, (x)=>{
        const f = x.father_id ? g.byId[x.father_id]?.name : "";
        const by = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(x.birth_bs);
        return f || by ? ` — ${[
            f && `${f} का सन्तान`,
            by && `जन्म ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(by)}`
        ].filter(Boolean).join(", ")}` : "";
    }).filter((o)=>o.v !== p.id && (rel !== "father" || g.byId[o.v]?.gender !== "F") && (rel !== "mother" || g.byId[o.v]?.gender !== "M"));
    const addNew = ()=>{
        if (rel === "father" || rel === "mother") openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ParentDialog, {
            p: p,
            k: rel
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 1282,
            columnNumber: 58
        }, this));
        else if (rel === "spouse") openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SpouseDialog, {
            p: p
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 1283,
            columnNumber: 43
        }, this));
        else if (rel === "kid") openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KidsDialog, {
            parent: p
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 1284,
            columnNumber: 40
        }, this));
        else if (rel === "sib") openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PersonForm, {
            action: "add",
            pre: {
                father_id: p.father_id || "",
                mother_id: p.mother_id || ""
            }
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 1285,
            columnNumber: 40
        }, this), true);
        else openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AddMenu, {
            p: p
        }, void 0, false, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 1286,
            columnNumber: 21
        }, this));
    };
    const link = async ()=>{
        if (!rel) return setErr("पहिले नाता छान्नुहोस्।");
        if (sx.pending) return setErr(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SXMSG"]);
        const c = sx.value ? g.byId[sx.value] : null;
        if (!c) return setErr("सूचीबाट व्यक्ति छान्नुहोस् (नाम लेखेर खोज्नुहोस्)।");
        if (c.id === p.id) return setErr("आफैंलाई छान्न मिल्दैन।");
        let target = p.id;
        const pl = {};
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
            for (const k of [
                "father_id",
                "mother_id"
            ]){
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: initRel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        '"',
                        p.name,
                        '" का ',
                        said || REL_L[initRel],
                        " थप्ने"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 1331,
                    columnNumber: 22
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        '"',
                        p.name,
                        '" सँग वंश-सम्बन्ध जोड्ने'
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 1331,
                    columnNumber: 84
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1331,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "वंशावलीमा पहिल्यै भएको व्यक्तिलाई बुबा/आमा/पति-पत्नी/सन्तान/दाजुभाइको रूपमा जोड्ने। कुन नाता हो छान्नुहोस्, अनि नाम लेखेर खोज्नुहोस्।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1332,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relg",
                role: "group",
                "aria-label": "नाता",
                children: Object.keys(REL_L).map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: rel === r ? "on" : "",
                        "aria-pressed": rel === r,
                        onClick: ()=>{
                            setRel(r);
                            setErr("");
                        },
                        children: REL_L[r]
                    }, r, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1335,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1333,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    rel ? `${REL_L[rel]} — नामले खोज्नुहोस्` : "नामले खोज्नुहोस्",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                        st: sx,
                        options: opts
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1342,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1340,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "एउटै नामका धेरै भए नामको छेउमा बुबाको नाम र जन्म वर्ष हेरेर छान्नुहोस्।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1344,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {
                value: note,
                onChange: setNote
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1345,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                id: "fm",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1346,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "data-save": true,
                        disabled: busy,
                        onClick: link,
                        children: busy ? "पठाउँदै…" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GOT"])(perms.isAdm)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1348,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: addNew,
                        children: "सूचीमा छैन? नयाँ व्यक्ति थप्ने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1349,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1350,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1347,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 1330,
        columnNumber: 5
    }, this);
}
function LinkFamilyDialog({ p }) {
    const { g, perms, famLinks, setFamilyLink, openDialog, closeDialog, toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const sx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({});
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const opts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personOptions"])(g, perms, (x)=>{
        const f = x.father_id ? g.byId[x.father_id]?.name : "";
        const by = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(x.birth_bs);
        return f || by ? ` — ${[
            f && `${f} का सन्तान`,
            by && `जन्म ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(by)}`
        ].filter(Boolean).join(", ")}` : "";
    }).filter((o)=>o.v !== p.id);
    const c = sx.value ? g.byId[sx.value] : null;
    const word = c ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["kinshipBetween"])(g, p.id, c.id) : null;
    const add = async ()=>{
        if (sx.pending) return setErr(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SXMSG"]);
        if (!c) return setErr("सूचीबाट व्यक्ति छान्नुहोस् (नाम लेखेर खोज्नुहोस्)।");
        if (famLinks.some((l)=>l.a === p.id && l.b === c.id || l.a === c.id && l.b === p.id)) return setErr("यो व्यक्ति पहिले नै परिवारमा हुनुहुन्छ।");
        setBusy(true);
        const e = await setFamilyLink(p.id, c.id, true);
        setBusy(false);
        if (e) return setErr(e);
        toast("✅ परिवारमा थपियो");
        closeDialog();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    p.name,
                    '" को परिवारमा सदस्य थप्ने'
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1382,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "नाम मात्र छान्नुहोस् — हजुरबुबा, फुपू वा एउटै घरमा बस्ने जोसुकै। साइनो वंशावलीबाट आफैँ देखिन्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1383,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "नामले खोज्नुहोस्",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                        st: sx,
                        options: opts
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1386,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1384,
                columnNumber: 7
            }, this),
            c && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dispName"])(c),
                    ": ",
                    word ? `तपाईंको ${word}` : "साइनो अहिले तोकिएको छैन"
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1388,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "एउटै नामका धेरै भए नामको छेउमा बुबाको नाम र जन्म वर्ष हेरेर छान्नुहोस्।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1389,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                id: "fm",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1390,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "data-save": true,
                        disabled: busy,
                        onClick: add,
                        children: busy ? "थप्दै…" : "परिवारमा थप्ने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1392,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LinkRelationDialog, {
                                p: p
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1393,
                                columnNumber: 61
                            }, this)),
                        children: "बुबा/आमा/सन्तान जस्तो वंश-सम्बन्ध जोड्ने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1393,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AddMenu, {
                                p: p
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1394,
                                columnNumber: 61
                            }, this)),
                        children: "सूचीमा छैन? नयाँ व्यक्ति थप्ने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1394,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1395,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1391,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 1381,
        columnNumber: 5
    }, this);
}
const SLOT_L = {
    father: "बुबा",
    mother: "आमा",
    gf: "हजुरबुबा",
    gm: "हजुरआमा",
    spouse: "पति/पत्नी",
    kid: "छोरा/छोरी",
    sib: "दाजुभाइ/दिदीबहिनी"
};
/** whom the new relative hangs from, and which relation it is. `broken`: the branch above is missing, so this one cannot be attached yet. */ function slotTarget(g, me, k) {
    const at = (i)=>i ? g.byId[i] : undefined;
    if (k === "father" || k === "mother") return {
        anchor: me,
        rel: k
    };
    if (k === "spouse" || k === "kid") return {
        anchor: me,
        rel: k
    };
    if (k === "sib") {
        if (me.father_id || me.mother_id) return {
            anchor: me,
            rel: "sib"
        };
        return {
            broken: `${me.name} को बुबा वा आमा रेकर्डमा छैन, त्यसैले दाजुभाइ-दिदीबहिनी जोड्न मिल्दैन — हाँगा टुटेको छ। पहिले बुबा वा आमा थप्नुहोस्।`,
            fix: {
                anchor: me,
                rel: "father"
            }
        };
    }
    const par = at(me.father_id) ?? at(me.mother_id);
    if (!par) return {
        broken: `${me.name} को बुबा-आमा रेकर्डमा छैनन्, त्यसैले ${SLOT_L[k]} जोड्न मिल्दैन — हाँगा टुटेको छ। पहिले बुबा वा आमा थप्नुहोस्।`,
        fix: {
            anchor: me,
            rel: "father"
        }
    };
    return {
        anchor: par,
        rel: k === "gf" ? "father" : "mother"
    };
}
function SlotDialog({ me: who, slot }) {
    const { g, openDialog, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const t = slotTarget(g, who, slot);
    if ("broken" in t) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    children: "🌿 हाँगा टुटेको छ"
                }, void 0, false, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 1426,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: t.broken
                }, void 0, false, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 1427,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "row",
                    children: [
                        t.fix && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LinkRelationDialog, {
                                    p: t.fix.anchor,
                                    initRel: t.fix.rel
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 1429,
                                    columnNumber: 55
                                }, this)),
                            children: "पहिले बुबा थप्ने"
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                            lineNumber: 1429,
                            columnNumber: 21
                        }, this),
                        t.fix && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "ghost",
                            onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LinkRelationDialog, {
                                    p: t.fix.anchor,
                                    initRel: "mother"
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 1430,
                                    columnNumber: 73
                                }, this)),
                            children: "वा आमा थप्ने"
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                            lineNumber: 1430,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "ghost",
                            onClick: closeDialog,
                            children: "बन्द"
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/PersonDialogs.tsx",
                            lineNumber: 1431,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                    lineNumber: 1428,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/vansh/PersonDialogs.tsx",
            lineNumber: 1425,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LinkRelationDialog, {
        p: t.anchor,
        initRel: t.rel,
        said: SLOT_L[slot]
    }, void 0, false, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 1436,
        columnNumber: 10
    }, this);
}
function MissingDialog({ p }) {
    const { g, perms, openDialog, closeDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const at = (i)=>i ? g.byId[i] : undefined;
    const par = at(p.father_id) ?? at(p.mother_id);
    const nm = (x)=>x ? perms.nm(x) : "";
    const kids = g.kidsOf(p);
    const sibs = g.sibsOf(p);
    const sps = g.spousesOf(p).map((i)=>g.byId[i]).filter(Boolean);
    const rows = [
        {
            k: "gf",
            have: [
                nm(at(par?.father_id))
            ].filter(Boolean),
            need: !at(par?.father_id)
        },
        {
            k: "gm",
            have: [
                nm(at(par?.mother_id))
            ].filter(Boolean),
            need: !at(par?.mother_id)
        },
        {
            k: "father",
            have: [
                nm(at(p.father_id))
            ].filter(Boolean),
            need: !at(p.father_id)
        },
        {
            k: "mother",
            have: [
                nm(at(p.mother_id))
            ].filter(Boolean),
            need: !at(p.mother_id)
        },
        {
            k: "spouse",
            have: sps.map(nm),
            need: sps.length === 0
        },
        {
            k: "sib",
            have: sibs.map(nm),
            need: false
        },
        {
            k: "kid",
            have: kids.map(nm),
            need: false
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    '"',
                    p.name,
                    '" — नपुगेको विवरण'
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1459,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "रेकर्डमा भएका व्यक्ति नामसहित देखिन्छन्। खाली ठाउँमा पहिल्यै वंशावलीमा भएको व्यक्ति जोड्न वा नयाँ थप्न सकिन्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1460,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "miss",
                children: rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: SLOT_L[r.k]
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1464,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: r.have.length ? r.have.join(", ") : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                    className: "mut",
                                    children: "रेकर्डमा छैन"
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                    lineNumber: 1465,
                                    columnNumber: 56
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1465,
                                columnNumber: 13
                            }, this),
                            (r.need || r.k === "sib" || r.k === "kid") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SlotDialog, {
                                        me: p,
                                        slot: r.k
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                        lineNumber: 1467,
                                        columnNumber: 67
                                    }, this)),
                                children: "+ थप्ने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1467,
                                columnNumber: 15
                            }, this)
                        ]
                    }, r.k, true, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1463,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1461,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PersonForm, {
                                action: "update",
                                p: p
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                                lineNumber: 1473,
                                columnNumber: 61
                            }, this), true),
                        children: "✏ अरू विवरण सच्याउने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1473,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: closeDialog,
                        children: "बन्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/PersonDialogs.tsx",
                        lineNumber: 1474,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/PersonDialogs.tsx",
                lineNumber: 1472,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/PersonDialogs.tsx",
        lineNumber: 1458,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=components_vansh_PersonDialogs_tsx_0-2rii7ywz876._.js.map