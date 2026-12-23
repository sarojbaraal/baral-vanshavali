module.exports = [
"[project]/components/vansh/RequestViews.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminView",
    ()=>AdminView,
    "MineView",
    ()=>MineView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// "अनुरोध" (my requests) and "एडमिन" (admin) tabs — ported from the original app.js mineView / adminView.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/graph.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/requests.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/VanshContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AdminDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/AdminDialogs.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PersonDialogs.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ReviewPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/ReviewPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AccessScopes$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/AccessScopes.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$BranchStaff$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/BranchStaff.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ActivityPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/ActivityPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$GenerationPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/GenerationPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$KinRulesPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/KinRulesPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlaceCleanup$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PlaceCleanup.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$DownloadRequests$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/DownloadRequests.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ViewAccess$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/ViewAccess.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$review$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/review.ts [app-ssr] (ecmascript)");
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
function Req({ r, byId }) {
    const d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["describeRequest"])(r, byId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                children: d.action
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            d.who ? ` — ${d.who}` : "",
            d.lines.map((l, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/components/vansh/RequestViews.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this),
                        l
                    ]
                }, i, true, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this)),
            d.note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mut",
                        children: [
                            "सन्देश: ",
                            d.note
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 36,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
function MineView() {
    const { db, me, g } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [rows, setRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!me) return;
        db.from("change_requests").select("*").eq("requested_by", me.id).order("created_at", {
            ascending: false
        }).then(({ data })=>setRows(data || []));
    }, [
        db,
        me
    ]);
    const by = {};
    (rows || []).forEach((r)=>(by[r.status] ||= []).push(r));
    const keys = [
        "pending",
        "approved",
        "rejected"
    ].filter((s)=>by[s]);
    if (rows === null) return null;
    if (!keys.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card",
        children: "अझै कुनै अनुरोध छैन।"
    }, void 0, false, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 60,
        columnNumber: 28
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: keys.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                className: "hcat",
                open: s === "pending",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS"][s]
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 66,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "cnt",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(by[s].length)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 67,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 65,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "reqgrid hscroll",
                        children: by[s].map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Req, {
                                        r: r,
                                        byId: g.byId
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                        lineNumber: 72,
                                        columnNumber: 17
                                    }, this),
                                    r.reject_reason && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mut",
                                        children: [
                                            "कारण: ",
                                            r.reject_reason
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                        lineNumber: 73,
                                        columnNumber: 37
                                    }, this)
                                ]
                            }, r.id, true, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 71,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 69,
                        columnNumber: 11
                    }, this)
                ]
            }, s, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 64,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
// ---------------- admin ----------------
/** sidebar groups: what needs a decision, who the members are, and the rest */ const GROUPS = [
    [
        "काम बाँकी",
        [
            "req",
            "msg",
            "view",
            "dl",
            "new"
        ]
    ],
    [
        "सदस्य र पहुँच",
        [
            "mem",
            "scope",
            "hid",
            "act"
        ]
    ],
    [
        "डाटा र नियम",
        [
            "rev",
            "hist",
            "rules",
            "gen",
            "kin",
            "plc",
            "as"
        ]
    ]
];
const ATTN = [
    "req",
    "msg",
    "view",
    "dl",
    "new",
    "rev"
]; // a count here means something is waiting
/** One reply box under a message: written here, e-mailed to the sender by the reply-message function. */ function ReplyBox({ m, onSent }) {
    const { db, toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const send = async ()=>{
        if (!text.trim()) return setErr("जवाफ लेख्नुहोस्");
        setBusy(true);
        setErr("");
        const { data, error } = await db.functions.invoke("reply-message", {
            body: {
                ...m.inbound ? {
                    inbound_id: m.id
                } : {
                    message_id: m.id
                },
                body: text
            }
        });
        setBusy(false);
        let msg = data?.error || "";
        if (!msg && error) {
            try {
                msg = (await error.context?.json?.())?.error || "";
            } catch  {}
            msg = msg || "जवाफ पठाउन सकिएन";
        }
        if (msg) return setErr(msg);
        toast("✅ जवाफ इमेलबाट पठाइयो");
        setText("");
        setOpen(false);
        onSent();
    };
    if (!m.email) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "mut",
        children: "यो सन्देशमा इमेल ठेगाना छैन, त्यसैले इमेलबाट जवाफ दिन मिल्दैन।"
    }, void 0, false, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 118,
        columnNumber: 24
    }, this);
    if (!open) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: ()=>setOpen(true),
        children: "↩ जवाफ लेख्ने"
    }, void 0, false, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 119,
        columnNumber: 21
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ml-compose ml",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    m.email,
                    " लाई जवाफ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        value: text,
                        rows: 5,
                        maxLength: 5000,
                        onChange: (e)=>setText(e.target.value),
                        autoFocus: true
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 124,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut ml-hint",
                children: "यो इमेलबाट जान्छ; पठाउनेले जवाफ दिए परिवारको इमेल बक्समा पुग्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg",
                children: err
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: busy,
                        onClick: send,
                        children: busy ? "पठाउँदै…" : "इमेल पठाउने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        disabled: busy,
                        onClick: ()=>setOpen(false),
                        children: "रद्द"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
/** Messages from the contact form and "समस्या रिपोर्ट" (admin and moderator): a compact list, click a row to read, answer by e-mail, mark done. Admin can delete. */ function MsgRow({ m, onSet, onSent, onDelete }) {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const toggle = ()=>{
        if (!open && m.status === "new") onSet(m.id, "read");
        setOpen(!open);
    };
    const who = [
        m.name || m.sender,
        m.email
    ].filter(Boolean).join(" · ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `card msgc ${m.status}${open ? " open" : ""}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "msg-head",
                "aria-expanded": open,
                onClick: toggle,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "msg-ico",
                        "aria-hidden": "true",
                        children: m.kind === "problem" ? "⚠" : "✉"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "msg-sub",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: m.subject || (m.kind === "problem" ? "समस्या रिपोर्ट" : "सन्देश")
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: [
                                    who || "—",
                                    " · ",
                                    new Date(m.created_at).toLocaleDateString("ne-NP")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this),
                    m.status === "new" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "msg-tag new",
                        children: "नयाँ"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 152,
                        columnNumber: 32
                    }, this),
                    m.status === "done" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "msg-tag",
                        children: "सकियो"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 153,
                        columnNumber: 33
                    }, this),
                    !!m.replies?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "msg-tag",
                        children: [
                            "↩ ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(m.replies.length)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 154,
                        columnNumber: 33
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "msg-car",
                        "aria-hidden": "true",
                        children: open ? "▴" : "▾"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "msg-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: [
                            m.kind === "problem" ? "समस्या" : "सम्पर्क",
                            " · ",
                            new Date(m.created_at).toLocaleString("ne-NP"),
                            m.page ? ` · पृष्ठ: ${m.page}` : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 159,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            whiteSpace: "pre-wrap"
                        },
                        children: m.body
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 160,
                        columnNumber: 11
                    }, this),
                    (m.replies || []).map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-msg mine" + (r.status === "failed" ? " failed" : ""),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ml-meta",
                                    children: [
                                        r.by,
                                        " · ",
                                        new Date(r.at).toLocaleString("ne-NP"),
                                        r.status === "failed" ? " · ⚠ पठाउन सकिएन" : " · इमेलबाट पठाइयो"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                    lineNumber: 163,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: r.body
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                    lineNumber: 164,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, r.id, true, {
                            fileName: "[project]/components/vansh/RequestViews.tsx",
                            lineNumber: 162,
                            columnNumber: 13
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ReplyBox, {
                                m: m,
                                onSent: onSent
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 168,
                                columnNumber: 13
                            }, this),
                            m.status !== "done" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: ()=>onSet(m.id, "done"),
                                children: "सकियो"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 169,
                                columnNumber: 36
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: ()=>onSet(m.id, "new"),
                                children: "फेरि खोल्ने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 169,
                                columnNumber: 115
                            }, this),
                            onDelete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "bad",
                                onClick: ()=>confirm("यो सन्देश र यसका जवाफ स्थायी रूपमा मेट्ने?") && onDelete([
                                        m.id
                                    ]),
                                children: "🗑 मेट्ने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 170,
                                columnNumber: 26
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 167,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 158,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, this);
}
function InboxPanel({ rows, onSet, onSent, onDelete }) {
    if (!rows.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card",
        children: "अहिलेसम्म कुनै सन्देश आएको छैन।"
    }, void 0, false, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 179,
        columnNumber: 28
    }, this);
    const done = rows.filter((m)=>m.status === "done");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            onDelete && done.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                style: {
                    margin: "0 0 .8rem"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "bad",
                    onClick: ()=>confirm(`सकिएका ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(done.length)} सन्देश स्थायी रूपमा मेट्ने?`) && onDelete(done.map((m)=>m.id)),
                    children: [
                        "🗑 सकिएका सबै मेट्ने (",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(done.length),
                        ")"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 185,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 184,
                columnNumber: 9
            }, this),
            rows.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MsgRow, {
                    m: m,
                    onSet: onSet,
                    onSent: onSent,
                    onDelete: onDelete
                }, m.id, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 188,
                    columnNumber: 24
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 182,
        columnNumber: 5
    }, this);
}
const REQ_SEL = "*, profiles!change_requests_requested_by_fkey(full_name,email)";
function RoleBoxes({ roles, onChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "roles",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ORDER"].slice().reverse().map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "rcb",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "checkbox",
                        checked: roles.includes(r),
                        onChange: (e)=>onChange(e.target.checked ? [
                                ...roles,
                                r
                            ] : roles.filter((x)=>x !== r))
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 199,
                        columnNumber: 11
                    }, this),
                    " ",
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ROLE_L"][r]
                ]
            }, r, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 198,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 196,
        columnNumber: 5
    }, this);
}
const initialRoles = (u)=>{
    const base = u.roles || (u.role === "admin" ? [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ORDER"]
    ] : u.role === "member" ? [
        "general"
    ] : []);
    return !u.roles?.length && u.role === "pending" ? [
        "general"
    ] : base;
};
function UserCard({ u, isNew, onSave, onAnchor, onSuspend, onDelete }) {
    const { g, perms, me } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const self = me?.id === u.id;
    const [roles, setRoles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>initialRoles(u));
    const sx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSx"])({
        value: u.position_person_id,
        label: u.position_person_id ? g.byId[u.position_person_id]?.name || "" : ""
    });
    const opts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personOptions"])(g, perms, (p)=>{
            const f = p.father_id ? g.byId[p.father_id] : null;
            return (f ? " (बुबा: " + f.name + ")" : "") + (p.birth_bs ? " · " + String(p.birth_bs).slice(0, 4) : "");
        }), [
        g,
        perms
    ]);
    const c = u.position_person_id ? g.byId[u.position_person_id] : null;
    const q = u.position_parent_id ? g.byId[u.position_parent_id] : null;
    const gr = u.position_grand_id ? g.byId[u.position_grand_id] : null;
    // new sign-ups need a decision and the signed-in admin's own card are open; the rest are a one-line row until clicked
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(isNew || self);
    const head = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "ucard-head",
        "aria-expanded": open,
        onClick: ()=>setOpen(!open),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "ucard-name",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: [
                            u.full_name || "—",
                            self ? " (तपाईं)" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 237,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        className: isNew ? "" : "mut",
                        children: u.email
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 238,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "ucard-roles",
                children: [
                    roles.slice().sort((a, b)=>__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ORDER"].indexOf(a) - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ORDER"].indexOf(b)).slice(0, 1).map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "msg-tag",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ROLE_L"][r] || r
                        }, r, false, {
                            fileName: "[project]/components/vansh/RequestViews.tsx",
                            lineNumber: 241,
                            columnNumber: 117
                        }, this)),
                    u.suspended_at && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "msg-tag bad",
                        children: "⏸ निलम्बित"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 242,
                        columnNumber: 28
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "msg-car",
                "aria-hidden": "true",
                children: open ? "▴" : "▾"
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 244,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 235,
        columnNumber: 5
    }, this);
    if (!open) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card ucard",
        children: head
    }, void 0, false, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 247,
        columnNumber: 21
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card ucard open",
        children: [
            head,
            isNew && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: [
                    c ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            "स्थान: ",
                            c.name,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 253,
                                columnNumber: 33
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 253,
                        columnNumber: 16
                    }, this) : q ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            "स्थान: ",
                            q.name,
                            " को सन्तान",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 253,
                                columnNumber: 76
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 253,
                        columnNumber: 49
                    }, this) : gr ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            "स्थान: ",
                            gr.name,
                            " को वंश",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 253,
                                columnNumber: 118
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 253,
                        columnNumber: 93
                    }, this) : null,
                    "दिएको परिचय — बुबा: ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: u.claim_father || "—"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 254,
                        columnNumber: 31
                    }, this),
                    " · हजुरबुबा: ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: u.claim_grand || "—"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 254,
                        columnNumber: 74
                    }, this),
                    (u.birth_bs || u.phone || u.location) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 257,
                                columnNumber: 15
                            }, this),
                            "जन्म मिति: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: u.birth_bs || "—"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 258,
                                columnNumber: 26
                            }, this),
                            " · फोन: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: u.phone || "—"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 258,
                                columnNumber: 60
                            }, this),
                            " · ठेगाना: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: u.location || "—"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 258,
                                columnNumber: 94
                            }, this),
                            sx.value && g.byId[sx.value] && (()=>{
                                const t = g.byId[sx.value];
                                const d = [];
                                if (u.birth_bs && t.birth_bs && t.birth_bs !== u.birth_bs) d.push(`जन्म मिति (अहिले: ${t.birth_bs})`);
                                if (u.phone && t.phone && t.phone !== u.phone) d.push(`फोन (अहिले: ${t.phone})`);
                                if (u.location && t.address && t.address !== u.location) d.push(`ठेगाना (अहिले: ${t.address})`);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/components/vansh/RequestViews.tsx",
                                            lineNumber: 267,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mut",
                                            children: [
                                                "स्वीकृत गर्दा ",
                                                t.name,
                                                " का खाली फिल्डमा मात्र भरिन्छ।",
                                                d.length ? " फरक परेका (नबदलिने): " + d.join(", ") : ""
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/RequestViews.tsx",
                                            lineNumber: 268,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                    lineNumber: 266,
                                    columnNumber: 19
                                }, this);
                            })()
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 256,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 252,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RoleBoxes, {
                roles: roles,
                onChange: setRoles
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 276,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sx"], {
                st: sx,
                options: opts
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 277,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: isNew ? "" : "ghost",
                        onClick: async ()=>{
                            if (!roles.length) return alert("कम्तिमा एउटा भूमिका छान्नुहोस्।");
                            if (isNew && !sx.value) return alert("पहिले वंशावलीमा यिनको स्थान छान्नुहोस् (नाम टाइप गरेर खोज्नुहोस्)।");
                            await onSave(u, roles, sx.value);
                        },
                        children: isNew ? "स्वीकृत गर्ने" : "सुरक्षित गर्ने"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 279,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: onAnchor,
                        children: [
                            "🧭 नाता सन्दर्भ",
                            u.custom_anchor ? " ✓" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 289,
                        columnNumber: 9
                    }, this),
                    !self && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: ()=>onSuspend(u),
                                children: u.suspended_at ? "▶ पुनः सक्रिय" : "⏸ निलम्बन"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 292,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "bad",
                                onClick: ()=>onDelete(u),
                                children: "🗑 मेट्ने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 293,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 291,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 278,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 249,
        columnNumber: 5
    }, this);
}
function AdminView() {
    const { db, g, perms, toast, reload, openDialog, me } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const adm = perms.isAdm;
    const staff = perms.isStaff;
    const [sec, setSec] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("req");
    const [reqCat, setReqCat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const [histOpen, setHistOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [viewN0, setViewN] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [ancN, setAncN] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [dlN, setDlN] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const viewN = viewN0 + ancN;
    const [msgs, setMsgs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const fetchAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        const [{ data: reqs }, { data: users }, { data: hist }] = await Promise.all([
            db.from("change_requests").select(REQ_SEL).eq("status", "pending").order("created_at"),
            adm ? db.from("profiles").select("*").order("full_name") : Promise.resolve({
                data: []
            }),
            adm ? db.from("change_requests").select(REQ_SEL).neq("status", "pending").order("created_at", {
                ascending: false
            }).limit(200) : Promise.resolve({
                data: []
            })
        ]);
        if (staff) {
            const { data: ms } = await db.rpc("list_messages");
            setMsgs(ms || []);
        }
        if (adm) {
            const { data: vr } = await db.rpc("admin_view_requests");
            setViewN((vr || []).filter((r)=>r.status === "pending").length);
            const { data: ar } = await db.rpc("admin_anchor_requests");
            setAncN((ar || []).length);
            const { data: dr } = await db.rpc("admin_download_requests");
            setDlN((dr || []).filter((r)=>r.status === "pending").length);
        }
        setData({
            reqs: reqs || [],
            users: users || [],
            hist: hist || []
        });
    }, [
        db,
        adm,
        staff
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        fetchAll();
    }, [
        fetchAll
    ]);
    const anchorFor = (u)=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnchorDialog"], {
            userId: u.id,
            current: u.custom_anchor,
            onDone: fetchAll
        }, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 340,
            columnNumber: 49
        }, this));
    const refresh = async ()=>{
        toast("✅ सुरक्षित भयो");
        await reload();
        await fetchAll();
    };
    if (!data) return null;
    const { reqs, users, hist } = data;
    const pend = users.filter((u)=>!u.roles?.length && u.role === "pending");
    // the signed-in admin's own account is always the first card
    const mem = users.filter((u)=>!pend.includes(u)).sort((a, b)=>a.id === me?.id ? -1 : b.id === me?.id ? 1 : 0);
    const groups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["groupBatches"])(reqs);
    const okIds = hist.filter((r)=>r.status === "approved").map((r)=>r.id);
    const cn = (c)=>c === "all" ? groups.length : groups.filter((x)=>x.items[0].action === c).length;
    const keys = adm ? [
        "req",
        "msg",
        "view",
        "dl",
        "new",
        "mem",
        "scope",
        "rules",
        "gen",
        "kin",
        "plc",
        "rev",
        "hid",
        "as",
        "act",
        "hist"
    ] : staff ? [
        "req",
        "msg"
    ] : [
        "req"
    ];
    const cur = keys.includes(sec) ? sec : keys[0];
    const approve = async (ids)=>{
        let err;
        for (const id of ids){
            const rq = reqs.find((x)=>x.id === id);
            ({ error: err } = await db.rpc("review_request", {
                req: id,
                approve: true
            }));
            if (!err && rq?.person_id && rq.payload?.facebook !== undefined) ({ error: err } = await db.rpc("set_facebook", {
                pid: rq.person_id,
                url: rq.payload.facebook
            }));
            if (err) break;
        }
        if (err) return alert(err.message);
        await refresh();
    };
    const reject = async (ids)=>{
        const reason = prompt("अस्वीकार गर्ने कारण?");
        if (reason === null) return;
        let err;
        for (const id of ids){
            ({ error: err } = await db.rpc("review_request", {
                req: id,
                approve: false,
                reason
            }));
            if (err) break;
        }
        if (err) return alert(err.message);
        await refresh();
    };
    const remove = async (ids)=>{
        if (!confirm(`${ids.length} अनुरोध स्थायी रूपमा मेट्ने?`)) return;
        const { data: d, error } = await db.from("change_requests").delete().in("id", ids).select("id");
        if (error) return alert(error.message);
        if (!d?.length) return alert("मेटिएन — Supabase मा एडमिनलाई change_requests delete गर्ने अनुमति चाहिन्छ (migration.sql हेर्नुहोस्)।");
        await refresh();
    };
    const saveUser = async (u, roles, pos)=>{
        let { error: err } = await db.rpc("set_roles", {
            target: u.id,
            new_roles: roles
        });
        if (!err) ({ error: err } = await db.rpc("set_position", {
            target: u.id,
            p_person: pos || null
        }));
        if (err) return alert(err.message);
        await refresh();
    };
    const suspend = async (u)=>{
        const on = !u.suspended_at;
        const nm = u.full_name || u.email;
        if (!confirm(on ? `${nm} को खाता निलम्बन गर्ने? उनी लगइन गर्न सक्ने छैनन्।` : `${nm} को खाता फेरि सक्रिय गर्ने?`)) return;
        const { error } = await db.rpc("admin_suspend_user", {
            p_user: u.id,
            p_suspend: on
        });
        if (error) return alert(error.message);
        await refresh();
    };
    const delUser = async (u)=>{
        const nm = u.full_name || u.email;
        if (!confirm(`${nm} को खाता स्थायी रूपमा मेट्ने? यो फिर्ता हुँदैन। (वंशावलीमा उनको व्यक्ति-विवरण रहिरहन्छ।)`)) return;
        if (prompt("पुष्टि गर्न 'मेट्ने' टाइप गर्नुहोस्") !== "मेट्ने") return;
        const { error } = await db.rpc("admin_delete_user", {
            p_user: u.id
        });
        if (error) return alert(error.message);
        await refresh();
    };
    const hiddenN = adm ? g.people.filter((p)=>p.hidden).length : 0;
    const revN = adm ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ReviewPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reviewCount"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$review$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reviewIssues"])(g.people)) : 0;
    const sections = {
        new: [
            "🙋‍♂️ नयाँ सदस्य",
            pend.length
        ],
        mem: [
            "🛡 सदस्य भूमिका",
            mem.length
        ],
        req: [
            "📝 परिवर्तन अनुरोध",
            groups.length
        ],
        rev: [
            "🧭 सम्बन्ध समीक्षा",
            revN
        ],
        hist: [
            "🕘 अनुरोध इतिहास",
            hist.length
        ],
        view: [
            "👁 हेर्ने अनुमति",
            viewN
        ],
        dl: [
            "⬇ डाउनलोड अनुरोध",
            dlN
        ],
        hid: [
            "🙈 लुकाइएका सदस्य",
            hiddenN
        ],
        scope: [
            "🌿 पहुँच क्षेत्र",
            0
        ],
        rules: [
            "📖 नियम र परिभाषा",
            0
        ],
        gen: [
            "🧬 पुस्ता-आधार",
            0
        ],
        kin: [
            "🔗 साइनो नियम",
            0
        ],
        plc: [
            "📍 ठाउँ मिलान",
            0
        ],
        as: [
            "🔎 पूर्वावलोकन",
            0
        ],
        act: [
            "📊 सक्रियता",
            0
        ],
        msg: [
            "📩 सन्देश",
            msgs.filter((m)=>m.status === "new").length
        ]
    };
    const setMsg = async (id, st)=>{
        const { error } = await db.rpc("set_message_status", {
            p_id: id,
            p_status: st
        });
        if (error) return toast("⚠ " + error.message);
        setMsgs((x)=>x.map((m)=>m.id === id ? {
                    ...m,
                    status: st
                } : m));
    };
    const delMsgs = async (ids)=>{
        const { error } = await db.rpc("delete_messages", {
            p_ids: ids
        });
        if (error) return toast("⚠ " + error.message);
        setMsgs((x)=>x.filter((m)=>!ids.includes(m.id)));
        toast("✅ मेटियो");
    };
    const CATS = [
        [
            "all",
            "सबै"
        ],
        [
            "add",
            "➕ थप्ने"
        ],
        [
            "update",
            "✏ सच्याउने"
        ],
        [
            "delete",
            "🗑 हटाउने"
        ]
    ];
    let body;
    if (cur === "req") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rchips",
                    children: CATS.map(([k, l])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: `ghost ${reqCat === k ? "on" : ""}`,
                            onClick: ()=>setReqCat(k),
                            children: [
                                l,
                                " (",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(cn(k)),
                                ")"
                            ]
                        }, k, true, {
                            fileName: "[project]/components/vansh/RequestViews.tsx",
                            lineNumber: 454,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 452,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "reqgrid",
                    children: groups.filter((x)=>reqCat === "all" || x.items[0].action === reqCat).map((x)=>{
                        const ids = x.items.map((r)=>r.id);
                        const r0 = x.items[0];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card req-card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "req-content",
                                    children: [
                                        x.items.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: [
                                                        x.items.length,
                                                        " सन्तान एकैसाथ"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                                    lineNumber: 470,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {}, void 0, false, {
                                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                                    lineNumber: 471,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/RequestViews.tsx",
                                            lineNumber: 469,
                                            columnNumber: 23
                                        }, this),
                                        x.items.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                                children: [
                                                    i > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {}, void 0, false, {
                                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                                        lineNumber: 476,
                                                        columnNumber: 35
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Req, {
                                                        r: r,
                                                        byId: g.byId
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                                        lineNumber: 477,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, r.id, true, {
                                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                                lineNumber: 475,
                                                columnNumber: 23
                                            }, this)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mut",
                                            children: [
                                                "अनुरोधकर्ता: ",
                                                r0.profiles?.full_name || r0.profiles?.email
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/RequestViews.tsx",
                                            lineNumber: 480,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                    lineNumber: 467,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "row",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>approve(ids),
                                            children: x.items.length > 1 ? "सबै स्वीकृत" : "स्वीकृत"
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/RequestViews.tsx",
                                            lineNumber: 483,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "bad",
                                            onClick: ()=>reject(ids),
                                            children: x.items.length > 1 ? "सबै अस्वीकार" : "अस्वीकार"
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/RequestViews.tsx",
                                            lineNumber: 484,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                    lineNumber: 482,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, ids.join(","), true, {
                            fileName: "[project]/components/vansh/RequestViews.tsx",
                            lineNumber: 466,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 459,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 451,
            columnNumber: 7
        }, this);
    } else if (cur === "rev") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ReviewPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 493,
            columnNumber: 12
        }, this);
    } else if (cur === "view") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ViewAccess$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnchorRequestsPanel"], {
                    onCount: setAncN
                }, void 0, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 497,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ViewAccess$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ViewRequestsPanel"], {
                    onCount: setViewN
                }, void 0, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 498,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 496,
            columnNumber: 7
        }, this);
    } else if (cur === "scope") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AccessScopes$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScopesPanel"], {
                    users: users.filter((u)=>!u.suspended_at)
                }, void 0, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 504,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AccessScopes$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TreesPanel"], {}, void 0, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 505,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$BranchStaff$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BranchStaffAdmin"], {
                    users: users.filter((u)=>!u.suspended_at)
                }, void 0, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 506,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 503,
            columnNumber: 7
        }, this);
    } else if (cur === "rules") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AccessScopes$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RulesPanel"], {}, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 510,
            columnNumber: 12
        }, this);
    } else if (cur === "hid") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(HiddenPanel, {}, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 512,
            columnNumber: 12
        }, this);
    } else if (cur === "gen") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$GenerationPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GenerationPanel"], {}, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 514,
            columnNumber: 12
        }, this);
    } else if (cur === "dl") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$DownloadRequests$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DownloadRequestsPanel"], {
            onCount: setDlN
        }, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 516,
            columnNumber: 12
        }, this);
    } else if (cur === "kin") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$KinRulesPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KinRulesPanel"], {}, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 518,
            columnNumber: 12
        }, this);
    } else if (cur === "plc") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PlaceCleanup$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlaceCleanupPanel"], {}, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 520,
            columnNumber: 12
        }, this);
    } else if (cur === "act") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ActivityPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ActivityPanel"], {}, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 522,
            columnNumber: 12
        }, this);
    } else if (cur === "as") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$ViewAccess$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PreviewAsPanel"], {}, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 524,
            columnNumber: 12
        }, this);
    } else if (cur === "msg") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InboxPanel, {
            rows: msgs,
            onSet: setMsg,
            onSent: fetchAll,
            onDelete: adm ? delMsgs : undefined
        }, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 526,
            columnNumber: 12
        }, this);
    } else if (cur === "new") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: pend.map((u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UserCard, {
                    u: u,
                    isNew: true,
                    onSave: saveUser,
                    onAnchor: ()=>anchorFor(u),
                    onSuspend: suspend,
                    onDelete: delUser
                }, u.id, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 528,
                    columnNumber: 31
                }, this))
        }, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 528,
            columnNumber: 12
        }, this);
    } else if (cur === "mem") {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: mem.map((u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UserCard, {
                    u: u,
                    isNew: false,
                    onSave: saveUser,
                    onAnchor: ()=>anchorFor(u),
                    onSuspend: suspend,
                    onDelete: delUser
                }, u.id, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 530,
                    columnNumber: 30
                }, this))
        }, void 0, false, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 530,
            columnNumber: 12
        }, this);
    } else {
        const hg = {};
        hist.forEach((r)=>(hg[r.status + ":" + r.action] ||= []).push(r));
        const cats = [
            "approved",
            "rejected"
        ].flatMap((s)=>[
                "add",
                "update",
                "delete"
            ].map((x)=>[
                    s + ":" + x,
                    s,
                    x
                ])).filter(([k])=>hg[k]);
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                okIds.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "row",
                    style: {
                        marginBottom: ".8rem"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "bad",
                        onClick: ()=>remove(okIds),
                        children: [
                            "सबै स्वीकृत इतिहास मेट्ने (",
                            okIds.length,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 539,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 538,
                    columnNumber: 11
                }, this),
                cats.map(([k, s, x])=>{
                    const L = hg[k];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        className: "hcat",
                        open: histOpen.includes(k),
                        onToggle: (e)=>{
                            const o = e.currentTarget.open;
                            setHistOpen((h)=>o ? h.includes(k) ? h : [
                                    ...h,
                                    k
                                ] : h.filter((y)=>y !== k));
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            s === "approved" ? "✅" : "❌",
                                            " ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS"][s],
                                            " · ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$requests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ACT"][x]
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                        lineNumber: 555,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cnt",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(L.length)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                        lineNumber: 558,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 554,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row",
                                style: {
                                    margin: ".2rem 0 .7rem"
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "bad",
                                    onClick: ()=>remove(L.map((r)=>r.id)),
                                    children: [
                                        "यो वर्गका सबै मेट्ने (",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(L.length),
                                        ")"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                    lineNumber: 561,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 560,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "reqgrid hscroll",
                                children: L.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Req, {
                                                r: r,
                                                byId: g.byId
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                                lineNumber: 566,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mut",
                                                children: [
                                                    r.profiles?.full_name || r.profiles?.email,
                                                    r.reject_reason ? ` · कारण: ${r.reject_reason}` : ""
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                                lineNumber: 567,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "row",
                                                style: {
                                                    marginTop: ".4rem"
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "bad",
                                                    onClick: ()=>remove([
                                                            r.id
                                                        ]),
                                                    children: "मेट्ने"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                                    lineNumber: 572,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                                lineNumber: 571,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, r.id, true, {
                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                        lineNumber: 565,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 563,
                                columnNumber: 15
                            }, this)
                        ]
                    }, k, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 545,
                        columnNumber: 13
                    }, this);
                })
            ]
        }, void 0, true, {
            fileName: "[project]/components/vansh/RequestViews.tsx",
            lineNumber: 536,
            columnNumber: 7
        }, this);
    }
    const [ttl, cnt] = sections[cur];
    const empty = cnt === 0 && cur !== "hist" && cur !== "rev" && cur !== "view" && cur !== "as" && cur !== "act" && cur !== "msg" && cur !== "hid" && cur !== "scope" && cur !== "rules" && cur !== "gen" && cur !== "kin" && cur !== "plc" && cur !== "dl";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "adm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "adm-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            ttl,
                            cnt > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mut",
                                children: [
                                    " (",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(cnt),
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 591,
                                columnNumber: 23
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 589,
                        columnNumber: 9
                    }, this),
                    adm && cur === "mem" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row",
                        style: {
                            margin: "0 0 1rem"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AdminDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AcctDialog"], {
                                        onDone: fetchAll
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                        lineNumber: 595,
                                        columnNumber: 47
                                    }, this)),
                                children: "➕ खाता बनाउने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 595,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "ghost",
                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$AdminDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AvatarsDialog"], {}, void 0, false, {
                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                        lineNumber: 596,
                                        columnNumber: 65
                                    }, this)),
                                children: "🏞️ डिफल्ट अवतार"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 596,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 594,
                        columnNumber: 11
                    }, this),
                    empty || cur === "hist" && !hist.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        children: "यहाँ अहिले केही छैन — नयाँ आएपछि देखिन्छ, र बायाँको सूचीमा सङ्ख्या देखिन्छ।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 599,
                        columnNumber: 54
                    }, this) : body
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 588,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "adm-side",
                "aria-label": "एडमिन सेक्सन",
                children: GROUPS.map(([gl, gk])=>{
                    const ks = gk.filter((k)=>keys.includes(k));
                    if (!ks.length) return null;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "adm-grp",
                        role: "group",
                        "aria-label": gl,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                children: gl
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 607,
                                columnNumber: 15
                            }, this),
                            ks.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: k === cur ? "on" : "",
                                    "aria-current": k === cur ? "page" : undefined,
                                    onClick: ()=>setSec(k),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: sections[k][0]
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/RequestViews.tsx",
                                            lineNumber: 610,
                                            columnNumber: 19
                                        }, this),
                                        sections[k][1] > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `cnt${ATTN.includes(k) ? " att" : ""}`,
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(sections[k][1])
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/RequestViews.tsx",
                                            lineNumber: 611,
                                            columnNumber: 42
                                        }, this)
                                    ]
                                }, k, true, {
                                    fileName: "[project]/components/vansh/RequestViews.tsx",
                                    lineNumber: 609,
                                    columnNumber: 17
                                }, this))
                        ]
                    }, gl, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 606,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 601,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 587,
        columnNumber: 5
    }, this);
}
/** Admin: every hidden member in one list, so nobody stays hidden by forgetting; show again one by one or all at once. */ function HiddenPanel() {
    const { db, g, openDialog, reload, toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const all = g.people.filter((p)=>p.hidden).sort((a, b)=>a.name.localeCompare(b.name, "ne"));
    const rows = q.trim() ? all.filter((p)=>p.name.includes(q.trim())) : all;
    const showAll = async ()=>{
        if (!confirm(`लुकाइएका सबै ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(all.length)} सदस्य फेरि देखाउने?`)) return;
        for (const p of all){
            const { error } = await db.rpc("admin_set_hidden", {
                p_id: p.id,
                p_hidden: false
            });
            if (error) return alert(error.message);
        }
        await reload();
        toast("👁 सबै फेरि देखिने भए");
    };
    if (!all.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card",
        children: "कोही पनि लुकाइएको छैन।"
    }, void 0, false, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 637,
        columnNumber: 27
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "यी सदस्य एडमिनबाहेक कसैले देख्दैनन्, र छाप्दा/डाउनलोडमा पनि आउँदैनन्।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 640,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                style: {
                    marginBottom: ".8rem"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        placeholder: "नामले खोज्ने",
                        value: q,
                        onChange: (e)=>setQ(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 642,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "ghost",
                        onClick: showAll,
                        children: [
                            "सबै फेरि देखाउने (",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(all.length),
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/RequestViews.tsx",
                        lineNumber: 643,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/RequestViews.tsx",
                lineNumber: 641,
                columnNumber: 7
            }, this),
            rows.map((p)=>{
                const f = p.father_id ? g.byId[p.father_id]?.name : "";
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card",
                    children: [
                        "🙈 ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: p.name
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/RequestViews.tsx",
                            lineNumber: 649,
                            columnNumber: 16
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mut",
                            children: [
                                f ? ` · बुबा: ${f}` : "",
                                p.birth_bs ? ` · जन्म ${p.birth_bs}` : "",
                                p.is_living === false ? " · दिवङ्गत" : ""
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/vansh/RequestViews.tsx",
                            lineNumber: 650,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "row",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HideDialog"], {
                                        p: p
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/RequestViews.tsx",
                                        lineNumber: 652,
                                        columnNumber: 49
                                    }, this)),
                                children: "👁 फेरि देखाउने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/RequestViews.tsx",
                                lineNumber: 652,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/RequestViews.tsx",
                            lineNumber: 651,
                            columnNumber: 13
                        }, this)
                    ]
                }, p.id, true, {
                    fileName: "[project]/components/vansh/RequestViews.tsx",
                    lineNumber: 648,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/RequestViews.tsx",
        lineNumber: 639,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=components_vansh_RequestViews_tsx_0g-8rj6p6b_2x._.js.map