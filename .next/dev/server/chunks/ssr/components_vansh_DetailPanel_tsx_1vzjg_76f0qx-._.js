module.exports = [
"[project]/components/vansh/DetailPanel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DetailPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// Profile side panel (FamilySearch-style) — ported from the original app.js detail().
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/relations.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/kinship.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$chartGoto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/chartGoto.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/bs.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$aiSummary$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/aiSummary.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/highlights.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$generation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/generation.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$docs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/docs.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/VanshContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PersonDialogs.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonRoute$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PersonRoute.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$FieldAccess$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/FieldAccess.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AccountDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/AccountDialogs.tsx [app-ssr] (ecmascript)");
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
function Box({ c, ic, l, children, mg, lock, ask }) {
    if (!children && !lock) return null;
    if (!children) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `ib w lockd${mg ? " mgl" : ""}`,
        style: {
            ["--c"]: mg ? "var(--mg)" : c
        },
        title: "यो विवरण मालिकले वा साइटको नियमले लुकाएको छ",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "ii",
                children: "🔒"
            }, void 0, false, {
                fileName: "[project]/components/vansh/DetailPanel.tsx",
                lineNumber: 27,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: l
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: "गोप्य"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this),
                    ask && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "fa-ask",
                        onClick: ask,
                        children: "अनुमति माग्ने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 32,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/DetailPanel.tsx",
                lineNumber: 28,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/DetailPanel.tsx",
        lineNumber: 26,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `ib w${mg ? " mgl" : ""}`,
        style: {
            ["--c"]: mg ? "var(--mg)" : c
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "ii",
                children: ic
            }, void 0, false, {
                fileName: "[project]/components/vansh/DetailPanel.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: l
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/DetailPanel.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/DetailPanel.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
/** Section heading that folds / unfolds its content. */ function Sec({ id, title, col, toggle, children }) {
    const shut = !!col[id];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `pp-h pp-tg ${shut ? "shut" : ""}`,
                id: id === "pi" ? "pi" : undefined,
                role: "button",
                tabIndex: 0,
                "aria-expanded": !shut,
                onClick: ()=>toggle(id),
                onKeyDown: (e)=>{
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggle(id);
                    }
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        "aria-hidden": true,
                        children: "▾"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/DetailPanel.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            !shut && children
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/DetailPanel.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
function DetailPanel({ depthOf, onGo, onPrint, top }) {
    const { db, g, me, sel, perms, pick, unpick, openDialog, toast, reload, setTab, openProfile } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [more, setMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // desktop: the panel can be folded to a small tab so the chart is fully visible (remembered on this device)
    const [folded, setFolded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        try {
            return localStorage.getItem("vv_det_fold") === "1";
        } catch  {
            return false;
        }
    });
    const fold = (v)=>{
        setFolded(v);
        try {
            localStorage.setItem("vv_det_fold", v ? "1" : "0");
        } catch  {}
    };
    const [famAll, setFamAll] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const asideRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const moreRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // folded sections are remembered on this device
    const [col, setCol] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            setCol(JSON.parse(localStorage.getItem("vv_pp_col") || "{}") || {});
        } catch  {}
    }, []);
    const toggle = (id)=>setCol((c)=>{
            const n = {
                ...c,
                [id]: !c[id]
            };
            try {
                localStorage.setItem("vv_pp_col", JSON.stringify(n));
            } catch  {}
            return n;
        });
    // the "More" dropdown closes on an outside click or Esc
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!more) return;
        const down = (e)=>{
            if (!moreRef.current?.contains(e.target)) setMore(false);
        };
        const key = (e)=>e.key === "Escape" && setMore(false);
        document.addEventListener("pointerdown", down);
        document.addEventListener("keydown", key);
        return ()=>{
            document.removeEventListener("pointerdown", down);
            document.removeEventListener("keydown", key);
        };
    }, [
        more
    ]);
    // desktop: remembered width, set by dragging the right edge
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const w = parseInt(localStorage.getItem("vv_det_w") || "", 10);
            if (w >= 300 && w <= 680) document.documentElement.style.setProperty("--det-w", w + "px");
        } catch  {}
    }, []);
    const startResize = (e)=>{
        e.preventDefault();
        const left = asideRef.current?.getBoundingClientRect().left || 0;
        let w = 0;
        const move = (ev)=>{
            w = Math.max(300, Math.min(680, Math.round(ev.clientX - left)));
            document.documentElement.style.setProperty("--det-w", w + "px");
        };
        const up = ()=>{
            removeEventListener("pointermove", move);
            removeEventListener("pointerup", up);
            if (w) try {
                localStorage.setItem("vv_det_w", String(w));
            } catch  {}
        };
        addEventListener("pointermove", move);
        addEventListener("pointerup", up);
    };
    // Esc closes the panel (not while a dialog or a text field has focus)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const k = (e)=>{
            if (e.key !== "Escape" || e.defaultPrevented) return;
            if (document.querySelector("dialog[open]")) return;
            const t = e.target;
            if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
            unpick();
        };
        addEventListener("keydown", k);
        return ()=>removeEventListener("keydown", k);
    }, [
        unpick
    ]);
    // phone bottom sheet: three snap heights; swipe up = taller, swipe down = shorter (then close)
    const [snap, setSnap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const swipe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const onTouchStart = (e)=>{
        if (innerWidth > 640) return;
        swipe.current = {
            y: e.touches[0].clientY,
            dy: 0
        };
    };
    const onTouchMove = (e)=>{
        const s = swipe.current;
        if (!s || !asideRef.current) return;
        s.dy = e.touches[0].clientY - s.y;
        if (s.dy > 0) {
            asideRef.current.style.transform = `translateY(${s.dy}px)`;
            asideRef.current.style.transition = "none";
        }
    };
    const onTouchEnd = ()=>{
        const s = swipe.current;
        swipe.current = null;
        const el = asideRef.current;
        if (!s || !el) return;
        el.style.transition = "";
        el.style.transform = "";
        if (s.dy > 80) {
            if (snap === 0) unpick();
            else setSnap(snap - 1);
        } else if (s.dy < -60 && snap < 2) setSnap(snap + 1);
    };
    const [busyAi, setBusyAi] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // root ancestor → … → this person, following the father (the mother when no father is recorded)
    const lineage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const out = [];
        let cur = sel ? g.byId[sel] : undefined;
        const seen = new Set();
        while(cur && !seen.has(cur.id)){
            seen.add(cur.id);
            out.unshift(cur);
            const nxt = cur.father_id || cur.mother_id;
            cur = nxt ? g.byId[nxt] : undefined;
        }
        return out;
    }, [
        g.byId,
        sel
    ]);
    const p = sel ? g.byId[sel] : undefined;
    if (!p) return null;
    const { can, canEdit, isAdm, isStaff, nm } = perms;
    const ce = canEdit(p.id);
    const lim = !!p.name_only;
    const rl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["relMap"])(g, me).R[p.id];
    const ord = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$kinship$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ordinalOf"])(g, p.id);
    const RL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["relsOf"])(g, p);
    RL.splice(RL.filter((x)=>x.l === "बुबा" || x.l === "आमा").length, 0, {
        q: p,
        l: "यही प्रोफाइल",
        self: true
    });
    const age = p.is_living !== false ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ageLabel"])(p) : "";
    const gone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deceasedLine"])(p);
    const showInChart = ()=>{
        if (!p) return;
        if (onGo) onGo(p.id);
        else {
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$chartGoto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["chartGoto"].id = p.id;
            setTab("tree");
        }
    };
    // the full profile page of this person (the same page they see for themselves, minus what the server hides from this viewer)
    const lk = (k)=>!!p.locked_fields?.includes(k);
    const askFn = (k)=>me?.position_person_id && p.id !== me.position_person_id ? ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$FieldAccess$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FieldRequestDialog"], {
                personId: p.id,
                fields: [
                    k
                ],
                name: p.name
            }, void 0, false, {
                fileName: "[project]/components/vansh/DetailPanel.tsx",
                lineNumber: 229,
                columnNumber: 109
            }, this)) : undefined;
    const goProfile = ()=>{
        setMore(false);
        openProfile(p.id);
    };
    const aiSummary = async ()=>{
        setBusyAi(true);
        toast("विश्लेषण गर्दै...");
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$aiSummary$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generateAiSummary"])(db, g, p);
            toast("✅ सारांश सुरक्षित भयो!");
            await reload();
        } catch (err) {
            toast("पुन: प्रयास गर्नुहोस् " + err.message);
        } finally{
            setBusyAi(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                id: "det",
                ref: asideRef,
                "data-snap": snap,
                className: folded ? "folded" : "",
                style: top ? {
                    top
                } : undefined,
                children: [
                    folded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "det-tab",
                        onClick: ()=>fold(false),
                        "aria-label": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dispName"])(p)} — पैनल खोल्नुहोस्`,
                        title: "पैनल खोल्नुहोस्",
                        "aria-expanded": false,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `pp-av g${p.gender || "O"}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                    g: p.gender,
                                    photo: p.photo_url,
                                    live: p.is_living
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                    lineNumber: 254,
                                    columnNumber: 57
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 254,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                "aria-hidden": "true",
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 253,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pp-fix",
                        hidden: folded,
                        onTouchStart: onTouchStart,
                        onTouchMove: onTouchMove,
                        onTouchEnd: onTouchEnd,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "sheet-handle",
                                "aria-label": "उचाइ बदल्नुहोस्",
                                onClick: ()=>setSnap((snap + 1) % 3)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 259,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost pp-fold",
                                "aria-label": "पैनल लुकाउने",
                                "aria-expanded": true,
                                title: "पैनल लुकाउने (चार्ट पूरा देखिन्छ)",
                                onClick: ()=>fold(true),
                                children: "‹"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 260,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost pp-x",
                                id: "dx",
                                "aria-label": "बन्द",
                                onClick: unpick,
                                children: "×"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 261,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pp-top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pp-avw",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `pp-av g${p.gender || "O"}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                                g: p.gender,
                                                photo: p.photo_url,
                                                live: p.is_living
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 265,
                                                columnNumber: 15
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 264,
                                            columnNumber: 13
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 263,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pp-info",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dispName"])(p)
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 269,
                                                columnNumber: 13
                                            }, this),
                                            p.hidden && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pp-l hid",
                                                children: "🙈 लुकाइएको — एडमिनले मात्र देख्छ; छाप्दा/डाउनलोडमा आउँदैन"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 270,
                                                columnNumber: 26
                                            }, this),
                                            rl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pp-l",
                                                children: [
                                                    "💠 ",
                                                    rl === "तपाईं" ? "तपाईं" : "तपाईंको " + rl
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 271,
                                                columnNumber: 20
                                            }, this),
                                            ord && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pp-l",
                                                children: [
                                                    "🔢 ",
                                                    ord,
                                                    " ",
                                                    p.gender === "F" ? "छोरी" : "छोरा"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 272,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pp-l",
                                                children: [
                                                    "🧬 पुस्ता# ",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$generation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gnum"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["genNo"])(g, p.id, depthOf)),
                                                    age ? " · उमेर " + age : "",
                                                    age && p.birth_exact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VerifiedBadge"], {
                                                        size: 15
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 276,
                                                        columnNumber: 40
                                                    }, this),
                                                    gone ? " · दिवङ्गत: " + gone : "",
                                                    gone && p.birth_exact && p.death_exact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VerifiedBadge"], {
                                                        size: 15
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 278,
                                                        columnNumber: 58
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 273,
                                                columnNumber: 13
                                            }, this),
                                            g.addrOf(p) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pp-l",
                                                children: [
                                                    "📍 ",
                                                    g.addrOf(p)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 280,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 268,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 262,
                                columnNumber: 9
                            }, this),
                            !lim && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pp-act",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "ghost on",
                                        onClick: goProfile,
                                        title: "पूरा प्रोफाइल पेज",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: "🪪"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 286,
                                                columnNumber: 15
                                            }, this),
                                            "प्रोफाइल"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 285,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "ghost",
                                        onClick: showInChart,
                                        title: "चार्टमा हेर्नुहोस्",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: "🌳"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 289,
                                                columnNumber: 15
                                            }, this),
                                            "चार्ट"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 288,
                                        columnNumber: 13
                                    }, this),
                                    ce && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "ghost",
                                        onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PersonForm"], {
                                                action: "update",
                                                p: p
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 292,
                                                columnNumber: 67
                                            }, this), true),
                                        title: isAdm ? "सच्याउने" : "सच्याउने (अनुरोध)",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: "✏️"
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 293,
                                                columnNumber: 17
                                            }, this),
                                            "सच्याउने"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 292,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pp-moreW",
                                        ref: moreRef,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: `ghost ${more ? "on" : ""}`,
                                                "aria-haspopup": "menu",
                                                "aria-expanded": more,
                                                "aria-label": "थप विकल्प",
                                                title: "थप विकल्प",
                                                onClick: ()=>setMore((m)=>!m),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        children: "⋯"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 298,
                                                        columnNumber: 17
                                                    }, this),
                                                    "थप"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 297,
                                                columnNumber: 15
                                            }, this),
                                            more && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pp-menu",
                                                role: "menu",
                                                children: [
                                                    ce && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        role: "menuitem",
                                                        onClick: ()=>{
                                                            setMore(false);
                                                            openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AddMenu"], {
                                                                p: p
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                                lineNumber: 302,
                                                                columnNumber: 94
                                                            }, this));
                                                        },
                                                        children: "➕ सदस्य जोड्ने"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 302,
                                                        columnNumber: 26
                                                    }, this),
                                                    perms.isStaff && me?.position_person_id !== p.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        role: "menuitem",
                                                        onClick: ()=>{
                                                            setMore(false);
                                                            openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AccountDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PrivacyDialog"], {
                                                                personId: p.id
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                                lineNumber: 304,
                                                                columnNumber: 89
                                                            }, this));
                                                        },
                                                        children: "🔒 गोपनीयता सेटिङ"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 304,
                                                        columnNumber: 21
                                                    }, this),
                                                    isAdm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        role: "menuitem",
                                                        disabled: busyAi,
                                                        onClick: ()=>{
                                                            setMore(false);
                                                            aiSummary();
                                                        },
                                                        children: "📖 AI सारांश"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 306,
                                                        columnNumber: 29
                                                    }, this),
                                                    onPrint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        role: "menuitem",
                                                        onClick: ()=>{
                                                            setMore(false);
                                                            onPrint(p.id);
                                                        },
                                                        children: "🖨️ प्रिन्ट"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 31
                                                    }, this),
                                                    ce && isAdm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        role: "menuitem",
                                                        onClick: ()=>{
                                                            setMore(false);
                                                            openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["InviteDialog"], {
                                                                p: p
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                                lineNumber: 308,
                                                                columnNumber: 103
                                                            }, this));
                                                        },
                                                        children: "🔗 निम्तो पठाउने"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 308,
                                                        columnNumber: 35
                                                    }, this),
                                                    isAdm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        role: "menuitem",
                                                        onClick: ()=>{
                                                            setMore(false);
                                                            openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HideDialog"], {
                                                                p: p
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                                lineNumber: 310,
                                                                columnNumber: 89
                                                            }, this));
                                                        },
                                                        children: p.hidden ? "👁 फेरि देखाउने" : "🙈 सदस्य लुकाउने"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 310,
                                                        columnNumber: 21
                                                    }, this),
                                                    ce && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        role: "menuitem",
                                                        className: "bad",
                                                        onClick: ()=>{
                                                            setMore(false);
                                                            openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DeleteDialog"], {
                                                                p: p
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                                lineNumber: 315,
                                                                columnNumber: 105
                                                            }, this));
                                                        },
                                                        children: isAdm ? "🗑 हटाउने" : "🗑 हटाउने अनुरोध"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                        lineNumber: 315,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 301,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 296,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 284,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 258,
                        columnNumber: 7
                    }, this),
                    folded ? null : lim ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        style: {
                            marginTop: "1rem"
                        },
                        children: "यो शाखाको नाम मात्र हेर्न मिल्छ।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 326,
                        columnNumber: 9
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            p.ai_summary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                id: "ai",
                                title: "सारांश",
                                col: col,
                                toggle: toggle,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ib w",
                                    style: {
                                        ["--c"]: "#8B5CF6"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "ii",
                                            children: "📖"
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 332,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: "विश्लेषण"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 334,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    style: {
                                                        margin: "0.5rem 0 0",
                                                        lineHeight: 1.5,
                                                        fontSize: "0.9rem"
                                                    },
                                                    children: p.ai_summary
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 335,
                                                    columnNumber: 19
                                                }, this),
                                                !!p.ai_tags?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        marginTop: "0.5rem",
                                                        display: "flex",
                                                        gap: "0.5rem",
                                                        flexWrap: "wrap"
                                                    },
                                                    children: p.ai_tags.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                background: "var(--acc-glow)",
                                                                color: "var(--acc)",
                                                                padding: "0.2rem 0.6rem",
                                                                borderRadius: 99,
                                                                fontSize: "0.75rem",
                                                                fontWeight: 600
                                                            },
                                                            children: [
                                                                "#",
                                                                t
                                                            ]
                                                        }, t, true, {
                                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                            lineNumber: 339,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 337,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 333,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                    lineNumber: 331,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 330,
                                columnNumber: 13
                            }, this),
                            lineage.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                id: "lin",
                                title: "वंश परम्परा",
                                col: col,
                                toggle: toggle,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "kpt",
                                    children: lineage.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                            children: [
                                                i > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ka",
                                                    "aria-hidden": "true",
                                                    children: ">"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 354,
                                                    columnNumber: 31
                                                }, this),
                                                can(x.id) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: `kl ${x.id === p.id ? "ke" : ""}`,
                                                    onClick: ()=>x.id !== p.id && pick(x.id),
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dropSharedSurname"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dispName"])(x, true), lineage[i + 1]?.name)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 356,
                                                    columnNumber: 23
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dropSharedSurname"])(nm(x), lineage[i + 1]?.name)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 358,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, x.id, true, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 353,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                    lineNumber: 351,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 350,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                id: "fam",
                                title: "परिवार",
                                col: col,
                                toggle: toggle,
                                children: [
                                    RL.length ? (famAll ? RL : RL.slice(0, 8)).map(({ q, l, self })=>{
                                        const ok = can(q.id);
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `fr ${ok ? "" : "locked"} ${self ? "hl" : ""}`,
                                            onClick: ()=>{
                                                if (!ok || self) return;
                                                if (onGo) onGo(q.id);
                                                pick(q.id);
                                            },
                                            children: [
                                                ok ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: `st ${q.is_living ? "live" : "gone"}`,
                                                    title: q.is_living ? "जीवित" : "दिवंगत"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 379,
                                                    columnNumber: 25
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "🔒"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 379,
                                                    columnNumber: 124
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "fn",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                            children: ok ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dispName"])(q) : nm(q)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                            lineNumber: 381,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                            children: [
                                                                l,
                                                                ok && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(q.birth_bs) ? " · " + (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(q.birth_bs)) : ""
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                            lineNumber: 382,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 380,
                                                    columnNumber: 19
                                                }, this),
                                                ok && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KidCount"], {
                                                    kids: g.kidsOf(q),
                                                    onPick: openProfile
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 387,
                                                    columnNumber: 26
                                                }, this)
                                            ]
                                        }, q.id + l, true, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 370,
                                            columnNumber: 17
                                        }, this);
                                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mut",
                                        children: "कुनै नाता जोडिएको छैन।"
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 392,
                                        columnNumber: 13
                                    }, this),
                                    RL.length > 8 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "ghost fam-more",
                                        "aria-expanded": famAll,
                                        onClick: ()=>setFamAll((v)=>!v),
                                        children: famAll ? "कम देखाउने" : `+${RL.length - 8} थप देखाउने`
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 395,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 365,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sec, {
                                id: "pi",
                                title: "व्यक्तिगत विवरण",
                                col: col,
                                toggle: toggle,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#F59E0B",
                                        ic: "🎂",
                                        l: "जन्म मिति",
                                        lock: lk("birth_bs"),
                                        ask: askFn("birth_bs"),
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["neDate"])(p.birth_bs) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProofDate"], {
                                            date: p.birth_bs,
                                            exact: p.birth_exact
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 401,
                                            columnNumber: 118
                                        }, this) : ""
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 401,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#F59E0B",
                                        ic: "🕰",
                                        l: "जन्म समय",
                                        mg: true,
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["neTime"])(p.birth_time)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 402,
                                        columnNumber: 11
                                    }, this),
                                    !p.is_living && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#6B7280",
                                        ic: "🕊",
                                        l: "मृत्यु मिति",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["neDate"])(p.death_bs) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProofDate"], {
                                            date: p.death_bs,
                                            exact: p.death_exact
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 403,
                                            columnNumber: 91
                                        }, this) : ""
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 403,
                                        columnNumber: 28
                                    }, this),
                                    !p.is_living && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#6B7280",
                                        ic: "🌙",
                                        l: "मृत्यु तिथि",
                                        mg: true,
                                        children: p.death_tithi
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 404,
                                        columnNumber: 28
                                    }, this),
                                    !p.is_living && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#6B7280",
                                        ic: "🩺",
                                        l: "मृत्युको कारण",
                                        mg: true,
                                        children: p.death_reason
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 405,
                                        columnNumber: 28
                                    }, this),
                                    !p.is_living && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#6B7280",
                                        ic: "🪦",
                                        l: "मृत्यु स्थान",
                                        mg: true,
                                        children: p.death_place
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 406,
                                        columnNumber: 28
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "",
                                        ic: "🎓",
                                        l: "शिक्षा",
                                        mg: true,
                                        lock: lk("education"),
                                        ask: askFn("education"),
                                        children: p.education
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 407,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "",
                                        ic: "💼",
                                        l: "पेशा",
                                        mg: true,
                                        lock: lk("occupation"),
                                        ask: askFn("occupation"),
                                        children: p.occupation
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 408,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "",
                                        ic: "🏢",
                                        l: "कार्यरत संस्था",
                                        mg: true,
                                        lock: lk("organization"),
                                        ask: askFn("organization"),
                                        children: p.organization
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 409,
                                        columnNumber: 11
                                    }, this),
                                    !!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cleanHighlights"])(p.highlights).length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "",
                                        ic: "✨",
                                        l: "जीवन-विवरण",
                                        mg: true,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "hl-list",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cleanHighlights"])(p.highlights).map((h, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "hl-item",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$highlights$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hlLabel"])(h.k)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                            lineNumber: 415,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                            children: h.u ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: h.u,
                                                                target: "_blank",
                                                                rel: "noopener noreferrer",
                                                                children: h.t
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                                lineNumber: 416,
                                                                columnNumber: 31
                                                            }, this) : h.t
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                            lineNumber: 416,
                                                            columnNumber: 21
                                                        }, this),
                                                        h.d && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "hl-d",
                                                            children: h.d
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                            lineNumber: 417,
                                                            columnNumber: 29
                                                        }, this)
                                                    ]
                                                }, i, true, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 414,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 412,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 411,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "",
                                        ic: "👫",
                                        l: "बैवाहिक स्थिति",
                                        mg: true,
                                        children: (()=>{
                                            const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["autoMarital"])({
                                                stored: p.marital_status,
                                                hasSpouse: g.spousesOf(p).length > 0,
                                                birth: p.birth_bs,
                                                death: p.death_bs,
                                                living: p.is_living !== false
                                            });
                                            return m !== "unknown" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["maritalLabel"])(m) : null;
                                        })()
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 423,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "",
                                        ic: "💒",
                                        l: "विवाह मिति",
                                        mg: true,
                                        lock: lk("marriage_bs"),
                                        ask: askFn("marriage_bs"),
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["neDate"])(p.marriage_bs) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProofDate"], {
                                            date: p.marriage_bs,
                                            exact: p.marriage_exact
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 424,
                                            columnNumber: 124
                                        }, this) : ""
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 424,
                                        columnNumber: 11
                                    }, this),
                                    p.marital_status === "divorced" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "",
                                        ic: "💔",
                                        l: "सम्बन्ध विच्छेद मिति",
                                        mg: true,
                                        lock: lk("divorce_bs"),
                                        ask: askFn("divorce_bs"),
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$bs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["neDate"])(p.divorce_bs) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProofDate"], {
                                            date: p.divorce_bs,
                                            exact: p.divorce_exact
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 425,
                                            columnNumber: 167
                                        }, this) : ""
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 425,
                                        columnNumber: 47
                                    }, this),
                                    p.gender === "F" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                                c: "#EC4899",
                                                ic: "👰",
                                                l: "विवाहअघिको थर",
                                                children: p.maiden_name
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 428,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                                c: "#EF4444",
                                                ic: "💍",
                                                l: "विवाहपछिको थर",
                                                children: p.married_name
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                lineNumber: 429,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 427,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#F59E0B",
                                        ic: "📌",
                                        l: "जन्म स्थान",
                                        lock: lk("birth_place"),
                                        ask: askFn("birth_place"),
                                        children: p.birth_place
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 432,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#14B8A6",
                                        ic: "📞",
                                        l: "फोन",
                                        lock: lk("phone"),
                                        ask: askFn("phone"),
                                        children: p.phone ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(p.phone) : p.phone
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 433,
                                        columnNumber: 11
                                    }, this),
                                    (isStaff || p.id === me?.position_person_id) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#3B82F6",
                                        ic: "✉️",
                                        l: "इमेल (लगइन)",
                                        children: p.email
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 434,
                                        columnNumber: 60
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#8B5CF6",
                                        ic: "📍",
                                        l: "ठेगाना",
                                        lock: lk("address") && p.is_living !== false,
                                        ask: askFn("address"),
                                        children: g.addrOf(p)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 435,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "ib w plc-edit",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "ghost",
                                            onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonRoute$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PersonRoute"], {
                                                    p: p
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 437,
                                                    columnNumber: 79
                                                }, this), true),
                                            children: "🧭 बसाइँसराइको बाटो (नक्सामा)"
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 437,
                                            columnNumber: 13
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 436,
                                        columnNumber: 11
                                    }, this),
                                    (isStaff || p.id === me?.position_person_id) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "ib w plc-edit",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "ghost",
                                            onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PersonForm"], {
                                                    action: "update",
                                                    p: p,
                                                    focus: "places"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 441,
                                                    columnNumber: 81
                                                }, this), true),
                                            children: "📍 ठेगाना र बसाइँसराइ (स्थायी · हाल · जन्मस्थान)"
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 441,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 440,
                                        columnNumber: 13
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fbOk"])(p.facebook) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#1877F2",
                                        ic: "🔗",
                                        l: "Facebook",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: p.facebook,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            children: "प्रोफाइल खोल्नुहोस्"
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 446,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 445,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#D97706",
                                        ic: "📝",
                                        l: "टिप्पणी",
                                        children: p.notes
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 449,
                                        columnNumber: 11
                                    }, this),
                                    !!p.documents?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                                        c: "#0EA5E9",
                                        ic: "📎",
                                        l: "कागजात (PDF)",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "dl",
                                            children: p.documents.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "ghost",
                                                    onClick: async ()=>{
                                                        const e = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$docs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["openDoc"])(db, d.path);
                                                        if (e) toast(e);
                                                    },
                                                    children: [
                                                        "📄 ",
                                                        d.name
                                                    ]
                                                }, d.path, true, {
                                                    fileName: "[project]/components/vansh/DetailPanel.tsx",
                                                    lineNumber: 454,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/DetailPanel.tsx",
                                            lineNumber: 452,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                                        lineNumber: 451,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/DetailPanel.tsx",
                                lineNumber: 400,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/DetailPanel.tsx",
                        lineNumber: 328,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/DetailPanel.tsx",
                lineNumber: 251,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "det-grip",
                style: top ? {
                    top
                } : undefined,
                role: "separator",
                "aria-orientation": "vertical",
                "aria-label": "चौडाइ मिलाउनुहोस्",
                onPointerDown: startResize
            }, void 0, false, {
                fileName: "[project]/components/vansh/DetailPanel.tsx",
                lineNumber: 463,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/DetailPanel.tsx",
        lineNumber: 250,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=components_vansh_DetailPanel_tsx_1vzjg_76f0qx-._.js.map