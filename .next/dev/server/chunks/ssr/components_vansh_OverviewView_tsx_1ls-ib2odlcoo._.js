module.exports = [
"[project]/components/vansh/OverviewView.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ageBuckets",
    ()=>ageBuckets,
    "default",
    ()=>OverviewView,
    "ovGroups",
    ()=>ovGroups
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// "पारिवारिक तथ्यांक" — विस्तृत (staff only): donut / bar statistics. Ported from the original app.js ovView().
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/graph.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/relations.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/text.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/VanshContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$StatDrawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/StatDrawer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/PersonDialogs.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/stats.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/vansh/places.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/vansh/StatCharts.tsx [app-ssr] (ecmascript)");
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
const TABS_ = [
    [
        "sum",
        "सारांश"
    ],
    [
        "gen",
        "पुस्ता"
    ],
    [
        "time",
        "समय"
    ],
    [
        "place",
        "ठाउँ"
    ],
    [
        "fam",
        "परिवार"
    ],
    [
        "work",
        "पेशा र शिक्षा"
    ],
    [
        "data",
        "डेटा",
        true
    ]
];
const dec = (d)=>`${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(d)}–${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(d + 9)}`;
const PAL = [
    "#3B82F6",
    "#EC4899",
    "#F59E0B",
    "#14B8A6",
    "#8B5CF6",
    "#EF4444",
    "#6B7280"
];
const LV = [
    "",
    "👫 दाजुभाइ-दिदीबहिनी र तिनका सन्तान (साझा बुबा/आमा)",
    "🏠 काका/फुपू/ठूलोबुबा परिवार (साझा हजुरबुबा)",
    "🌳 साझा हजुरबुबाका बुबा"
];
function ovGroups(g, pool, base) {
    const A = g.ancUp(base.id);
    const G = {};
    const sps = new Set(g.spousesOf(base));
    const add = (k, id)=>(G[k] ||= []).push(id);
    pool.forEach((x)=>{
        if (x.id === base.id) return add("🙋 तपाईं", x.id);
        if (A[x.id] !== undefined) return add("⬆ सीधा पुर्खा", x.id);
        const Ax = g.ancUp(x.id);
        if (Ax[base.id] !== undefined) return add("⬇ आफ्नै सन्तान", x.id);
        if (sps.has(x.id)) return add("💞 पति/पत्नी", x.id);
        let k = null;
        Object.keys(Ax).forEach((i)=>{
            if (A[i] !== undefined && (k === null || A[i] < k)) k = A[i];
        });
        if (k === null) return add(g.spousesOf(x).some((s)=>Object.keys(g.ancUp(s)).some((i)=>A[i] !== undefined)) ? "🔗 विवाह सम्बन्धबाट आएका" : "🌐 साझा पुर्खा नभएका", x.id);
        add(LV[k] || "🌲 टाढाको साझा पुर्खा", x.id);
    });
    return Object.entries(G);
}
const AGE_BUCKETS = [
    "०-९",
    "१०-१९",
    "२०-२९",
    "३०-३९",
    "४०-४९",
    "५०-५९",
    "६०-६९",
    "७०-७९",
    "८०+"
];
function ageBuckets(pool, now) {
    const B = Object.fromEntries(AGE_BUCKETS.map((k)=>[
            k,
            []
        ]));
    const unk = [];
    pool.forEach((p)=>{
        const b = parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs));
        const e = p.is_living ? now : parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(p.death_bs));
        if (!b || !e || e < b) return void unk.push(p.id);
        B[AGE_BUCKETS[Math.min(8, Math.floor((e - b) / 10))]].push(p.id);
    });
    const ag = Object.entries(B);
    if (unk.length) ag.push([
        "वर्ष नभएका",
        unk
    ]);
    return ag;
}
/** Tooltip text: exact count, share and what it is a share of. */ const UNKNOWN = [
    "वर्ष नभएका",
    "अन्य/नतोकिएको",
    "अविवाहित/अज्ञात",
    "🌐 साझा पुर्खा नभएका"
];
const tip = (l, n, total)=>`${l}: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(n)} जना · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(Math.round(n / total * 100))}% (कुल ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(total)} मध्ये)${UNKNOWN.includes(l) ? " — अज्ञात/अपूर्ण समूह" : ""}`;
function Donut({ title, data, onPick }) {
    const T = data.reduce((a, d)=>a + d[1].length, 0) || 1;
    const R = 40;
    const C = 2 * Math.PI * R;
    let o = 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card ovc",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: title
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ovd",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 120 120",
                        width: "150",
                        height: "150",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                r: "40",
                                cx: "60",
                                cy: "60",
                                fill: "none",
                                stroke: "var(--line)",
                                strokeWidth: "20"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this),
                            data.map(([l, ids], i)=>{
                                const n = ids.length / T * C;
                                const el = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    className: "ovx",
                                    r: R,
                                    cx: "60",
                                    cy: "60",
                                    fill: "none",
                                    stroke: PAL[i % 7],
                                    strokeWidth: "20",
                                    strokeDasharray: `${n} ${C - n}`,
                                    strokeDashoffset: -o,
                                    transform: "rotate(-90 60 60)",
                                    "aria-label": tip(l, ids.length, T),
                                    onClick: ()=>onPick(title, l, ids, T)
                                }, l, false, {
                                    fileName: "[project]/components/vansh/OverviewView.tsx",
                                    lineNumber: 92,
                                    columnNumber: 15
                                }, this);
                                o += n;
                                return el;
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: "60",
                                y: "66",
                                textAnchor: "middle",
                                fontSize: "18",
                                fontWeight: "700",
                                fill: "currentColor",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(T)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 111,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "ovl",
                        children: data.map(([l, ids], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "ovx",
                                title: tip(l, ids.length, T),
                                onClick: ()=>onPick(title, l, ids, T),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        style: {
                                            background: PAL[i % 7]
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 118,
                                        columnNumber: 15
                                    }, this),
                                    l,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(ids.length)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 119,
                                        columnNumber: 19
                                    }, this),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mut",
                                        children: [
                                            "(",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(Math.round(ids.length / T * 100)),
                                            "%)"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 119,
                                        columnNumber: 43
                                    }, this)
                                ]
                            }, l, true, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 117,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
}
function Bars({ title, data, note, onPick }) {
    const M = Math.max(1, ...data.map((d)=>d[1].length));
    const TT = data.reduce((a, d)=>a + d[1].length, 0) || 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card ovc",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: title
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this),
            data.map(([l, ids], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "ovb ovx",
                    title: tip(l, ids.length, TT),
                    onClick: ()=>onPick(title, l, ids, TT),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: l
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 136,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                style: {
                                    width: `${ids.length / M * 100}%`,
                                    background: PAL[i % 7]
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 138,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(ids.length)
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    ]
                }, l, true, {
                    fileName: "[project]/components/vansh/OverviewView.tsx",
                    lineNumber: 135,
                    columnNumber: 9
                }, this)),
            note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: note
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 143,
                columnNumber: 16
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 132,
        columnNumber: 5
    }, this);
}
/** one plain sentence first, then the four numbers people look for */ function SummaryBand({ g, pool, onPick, openProfile }) {
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["summary"])(g, pool), [
        g,
        pool
    ]);
    const nots = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["notables"])(pool, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["bsYear"])()), [
        pool
    ]);
    const all = pool.map((p)=>p.id);
    const tile = (n, l, onClick)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "ovt",
            onClick: onClick,
            disabled: !onClick,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                    children: n
                }, void 0, false, {
                    fileName: "[project]/components/vansh/OverviewView.tsx",
                    lineNumber: 156,
                    columnNumber: 81
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: l
                }, void 0, false, {
                    fileName: "[project]/components/vansh/OverviewView.tsx",
                    lineNumber: 156,
                    columnNumber: 91
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/vansh/OverviewView.tsx",
            lineNumber: 156,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "ovsum card",
        "aria-label": "सारांश",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "ovsent",
                children: [
                    "यहाँ तपाईंले हेर्न पाउने ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.total)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 161,
                        columnNumber: 34
                    }, this),
                    " जनामा ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.living)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 161,
                        columnNumber: 61
                    }, this),
                    " जीवित छन्, ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.generations)
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 161,
                        columnNumber: 94
                    }, this),
                    " पुस्तामा फैलिएका।",
                    s.oldestBirth && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            " सबैभन्दा पुरानो जन्म वि.सं. ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.oldestBirth.year)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 162,
                                columnNumber: 58
                            }, this),
                            s.newestBirth && s.newestBirth.id !== s.oldestBirth.id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    ", सबैभन्दा नयाँ ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.newestBirth.year)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 162,
                                        columnNumber: 165
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 162,
                                columnNumber: 147
                            }, this) : null,
                            "।"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 162,
                        columnNumber: 27
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ovtiles",
                children: [
                    tile((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.total), "सदस्य", ()=>onPick("सबै सदस्य", "सबै", all, s.total)),
                    tile((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.generations), "पुस्ता"),
                    tile((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.couples), "दम्पत्ति"),
                    tile(s.avgKids === null ? "—" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.avgKids.toFixed(1)), "औसत सन्तान (सन्तान भएकामा)")
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this),
            nots.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "ovnot",
                children: nots.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: n.label
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 171,
                                columnNumber: 66
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "lnk",
                                onClick: ()=>openProfile(n.id),
                                children: pool.find((p)=>p.id === n.id)?.name
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 171,
                                columnNumber: 89
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: n.value.replace(/\d+/g, (d)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(d))
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 171,
                                columnNumber: 210
                            }, this)
                        ]
                    }, n.label, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 171,
                        columnNumber: 48
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 171,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: [
                    "जन्म वर्ष भएका ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.withBirth),
                    " जनाबाट मात्र वर्ष सम्बन्धी हिसाब निकालिएको हो।",
                    s.oldestBirth && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "lnk",
                                onClick: ()=>openProfile(s.oldestBirth.id),
                                children: "सबैभन्दा पुरानो व्यक्ति हेर्ने"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 173,
                                columnNumber: 126
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 173,
                        columnNumber: 123
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 173,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 159,
        columnNumber: 5
    }, this);
}
function GenTab({ g, pool, onPick }) {
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["byGeneration"])(g, pool), [
        g,
        pool
    ]);
    const gap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generationGap"])(g, pool), [
        g,
        pool
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ovgrid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bars, {
                title: "पुस्ता अनुसार सदस्य",
                data: rows.map((r)=>[
                        r.gen >= 1 ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(r.gen)} औँ पुस्ता` : `पूर्व ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(1 - r.gen)}`,
                        r.ids
                    ]),
                onPick: onPick
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 183,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ovc",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "पुस्ताको औसत जन्म वर्ष"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this),
                    rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ovb",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: r.gen >= 1 ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(r.gen)} औँ` : `पूर्व ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(1 - r.gen)}`
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/OverviewView.tsx",
                                    lineNumber: 188,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: r.avgBirth && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        style: {
                                            width: "100%",
                                            background: "var(--cy, #313d24)",
                                            opacity: 0.25
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 189,
                                        columnNumber: 33
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/OverviewView.tsx",
                                    lineNumber: 189,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: r.avgBirth ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(r.avgBirth) : "—"
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/OverviewView.tsx",
                                    lineNumber: 190,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, r.gen, true, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 187,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: [
                            gap ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    "बुबादेखि सन्तानसम्मको औसत अन्तर ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(gap.years)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 193,
                                        columnNumber: 69
                                    }, this),
                                    " वर्ष (",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(gap.pairs),
                                    " जोडीबाट)।"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 193,
                                columnNumber: 35
                            }, this) : "बुबा र सन्तान दुवैको जन्म वर्ष भएका जोडी पुगेनन्।",
                            " पुस्ता-संख्या एडमिनले तोकेको आधारबाट निस्कन्छ।"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 182,
        columnNumber: 5
    }, this);
}
function TimeTab({ pool, onPick }) {
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["decadeSeries"])(pool), [
        pool
    ]);
    const alive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["livingByDecade"])(pool), [
        pool
    ]);
    if (!rows.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card",
        children: "वर्ष भएका सदस्य छैनन्।"
    }, void 0, false, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 202,
        columnNumber: 28
    }, this);
    const line = (decades, get)=>decades.map((d)=>({
                label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(d),
                ids: get(d)
            }));
    const ds = [
        ...new Set([
            ...rows.map((r)=>r.decade)
        ])
    ];
    const lo = Math.min(...ds), hi = Math.max(...ds);
    const all = [];
    for(let d = lo; d <= hi; d += 10)all.push(d);
    const rm = new Map(rows.map((r)=>[
            r.decade,
            r
        ]));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ovgrid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineChart"], {
                title: "जन्म र मृत्यु (दशकअनुसार, वि.सं.)",
                onPick: onPick,
                series: [
                    {
                        name: "जन्म",
                        color: "#2F7D5B",
                        points: line(all, (d)=>rm.get(d)?.births ?? [])
                    },
                    {
                        name: "मृत्यु",
                        color: "#B3541E",
                        points: line(all, (d)=>rm.get(d)?.deaths ?? [])
                    }
                ],
                note: "बिन्दु थिच्दा त्यस दशकका सदस्य खुल्छन्। वर्ष भएकाको मात्र गणना।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 211,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineChart"], {
                title: "जीवित सदस्य (दशकको अन्त्यमा)",
                onPick: onPick,
                series: [
                    {
                        name: "जीवित",
                        color: "#3B6FB6",
                        points: alive.map((r)=>({
                                label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(r.decade),
                                ids: r.ids
                            }))
                    }
                ],
                note: "जन्म वर्ष भएका सदस्यबाट निकालिएको अनुमान — वर्ष नभएका गनिएका छैनन्, त्यसैले वास्तविकभन्दा कम देखिन सक्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 210,
        columnNumber: 5
    }, this);
}
/** moves by decade (BS) from the residence history, plus the most common routes */ function MoveTime({ moves: ms, onPick }) {
    const dec = (y)=>Math.floor(y / 10) * 10;
    const ds = [
        ...new Set(ms.map((m)=>dec(m.year)))
    ].sort((a, b)=>a - b);
    const lo = ds[0], hi = ds[ds.length - 1];
    const pts = [];
    for(let d = lo; d <= hi; d += 10)pts.push({
        label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(d) + "s",
        ids: ms.filter((m)=>dec(m.year) === d).map((m)=>m.id)
    });
    const routes = new Map();
    ms.forEach((m)=>{
        const k = m.from + " → " + m.to;
        (routes.get(k) || routes.set(k, {
            t: k,
            ids: []
        }).get(k)).ids.push(m.id);
    });
    const top = [
        ...routes.values()
    ].sort((a, b)=>b.ids.length - a.ids.length).slice(0, 6);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineChart"], {
                title: "बसाइँसराइ — दशकअनुसार (BS)",
                series: [
                    {
                        name: "सरेका",
                        color: "var(--mg, #c2762b)",
                        points: pts
                    }
                ],
                onPick: onPick,
                note: "बसोबासको इतिहासमा वर्ष भएका सरेका मात्र गनिन्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ovc",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "धेरै सरिएका बाटा"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 238,
                        columnNumber: 9
                    }, this),
                    top.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "ovh ovmv",
                            onClick: ()=>onPick("बसाइँसराइ", r.t, r.ids, ms.length),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: r.t
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/OverviewView.tsx",
                                    lineNumber: 240,
                                    columnNumber: 123
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(r.ids.length)
                                }, void 0, false, {
                                    fileName: "[project]/components/vansh/OverviewView.tsx",
                                    lineNumber: 240,
                                    columnNumber: 141
                                }, this)
                            ]
                        }, r.t, true, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 240,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 237,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 235,
        columnNumber: 5
    }, this);
}
function PlaceTab({ pool, onPick }) {
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("now");
    const { personPlaces, placeCfg, placesVer, placeHistory, perms, heritage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    /* eslint-disable react-hooks/exhaustive-deps -- placesVer: the gazetteer (admin-added places) changed */ const now = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["livingPlaces"])(pool, personPlaces), [
        pool,
        personPlaces,
        placesVer
    ]);
    const birth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["birthPlaces"])(pool, personPlaces), [
        pool,
        personPlaces,
        placesVer
    ]);
    const perm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["permanentPlaces"])(pool, personPlaces), [
        pool,
        personPlaces,
        placesVer
    ]);
    const mv = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["moves"])(pool, personPlaces), [
        pool,
        personPlaces,
        placesVer
    ]);
    /* eslint-enable react-hooks/exhaustive-deps */ const arcs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>mode === "move" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["moveArcs"])(pool, personPlaces).filter((a)=>perms.isStaff || a.ids.length >= 3) : undefined, [
        mode,
        pool,
        personPlaces,
        perms.isStaff,
        placesVer
    ]);
    const hm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["historyMoves"])(placeHistory, personPlaces, pool), [
        placeHistory,
        personPlaces,
        pool
    ]);
    const raw = mode === "birth" ? birth : mode === "perm" ? perm : now;
    // living people's present place: a town with fewer than 3 people is not shown to ordinary members (it could point at one household)
    // how finely this viewer sees the list: staff always the finest; others as the admin set (Admin → ठाउँ मिलान)
    const fine = perms.isStaff || (mode === "birth" ? placeCfg.birth : placeCfg.living) === "city";
    const guard = mode !== "birth" && !perms.isStaff;
    const small = guard ? raw.at.filter((s)=>s.ids.length < 3) : [];
    const smallFine = guard ? raw.fine.filter((s)=>s.ids.length < 3) : [];
    const st = guard ? {
        ...raw,
        at: raw.at.filter((s)=>s.ids.length >= 3),
        fine: raw.fine.filter((s)=>s.ids.length >= 3)
    } : raw;
    const smallN = (fine ? smallFine : small).reduce((a, s)=>a + s.ids.length, 0);
    const rowsL = fine ? st.fine : st.at;
    const T = st.at.reduce((a, s)=>a + s.ids.length, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ovseg",
                role: "group",
                "aria-label": "नक्सामा के देखाउने",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: mode === "now" ? "on" : "",
                        "aria-pressed": mode === "now",
                        onClick: ()=>setMode("now"),
                        children: "हालको (अस्थायी)"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 272,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: mode === "perm" ? "on" : "",
                        "aria-pressed": mode === "perm",
                        onClick: ()=>setMode("perm"),
                        children: "स्थायी ठेगाना"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 273,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: mode === "birth" ? "on" : "",
                        "aria-pressed": mode === "birth",
                        onClick: ()=>setMode("birth"),
                        children: "जन्मस्थान"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 274,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: mode === "move" ? "on" : "",
                        "aria-pressed": mode === "move",
                        onClick: ()=>setMode("move"),
                        children: "बसाइँसराइ"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 275,
                        columnNumber: 9
                    }, this),
                    heritage.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: mode === "root" ? "on" : "",
                        "aria-pressed": mode === "root",
                        onClick: ()=>setMode("root"),
                        children: "मूलथलो"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 276,
                        columnNumber: 33
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 271,
                columnNumber: 7
            }, this),
            mode === "root" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ovgrid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RouteMap"], {
                        title: "पुर्खाको बाटो — विश्व",
                        items: heritage,
                        scope: "world"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 280,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RouteMap"], {
                        title: "पुर्खाको बाटो — नेपाल",
                        items: heritage,
                        scope: "nepal"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 281,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card ovc",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "मूलथलोको क्रम"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 283,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mut",
                                style: {
                                    lineHeight: 1.7
                                },
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["heritageSummary"])(heritage)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 284,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 282,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 279,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ovgrid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NepalMap"], {
                        title: mode === "birth" ? "सदस्यको जन्मस्थान" : mode === "perm" ? "जीवित सदस्यको स्थायी ठेगाना" : mode === "move" ? "जन्मस्थानबाट अहिलेको ठाउँ" : "जीवित सदस्य कहाँ बस्छन्",
                        spots: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nepalSpots"])(st),
                        arcs: arcs,
                        onPick: onPick,
                        note: "यो नेपालको २०७७ को आधिकारिक नक्सा हो। जिल्ला सीमा र बिन्दु जिल्लाको अनुमानित बीचमा राखिएको छ। त्यहाँ थिच्दा सम्बन्धित सदस्यको नामहरु खुल्छन्।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 289,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card ovc",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: [
                                    "ठाउँको सूची",
                                    fine ? " (सहर/टोलसम्म)" : " (जिल्ला)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 292,
                                columnNumber: 11
                            }, this),
                            rowsL.slice(0, 10).map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ovb ovx",
                                    onClick: ()=>onPick("ठाउँ", s.place.name, s.ids, T || 1),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: s.place.level === "city" ? `${s.place.name}, ${s.place.parent}` : s.place.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/OverviewView.tsx",
                                            lineNumber: 295,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                style: {
                                                    width: `${s.ids.length / rowsL[0].ids.length * 100}%`,
                                                    background: PAL[i % 7]
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                                lineNumber: 295,
                                                columnNumber: 113
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/OverviewView.tsx",
                                            lineNumber: 295,
                                            columnNumber: 108
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(s.ids.length)
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/OverviewView.tsx",
                                            lineNumber: 295,
                                            columnNumber: 216
                                        }, this)
                                    ]
                                }, s.place.name, true, {
                                    fileName: "[project]/components/vansh/OverviewView.tsx",
                                    lineNumber: 294,
                                    columnNumber: 13
                                }, this)),
                            st.abroad.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "lnk",
                                onClick: ()=>onPick("ठाउँ", "विदेश", st.abroad, T + st.abroad.length),
                                children: [
                                    "🌏 विदेशमा ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(st.abroad.length),
                                    " जना"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 298,
                                columnNumber: 36
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mut",
                                children: [
                                    "नक्सामा नदेखिएका: ठाउँ चिनिन नसकेको ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(st.unknown.length),
                                    " · ठाउँ नलेखिएको ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(st.empty.length),
                                    st.hidden.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            " · आफैँ नदेखाउने ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(st.hidden.length)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 299,
                                        columnNumber: 152
                                    }, this),
                                    smallN > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            " · ३ भन्दा कम भएका ठाउँ (गोपनीयताका लागि) ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(smallN)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 299,
                                        columnNumber: 212
                                    }, this),
                                    "।"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 299,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 291,
                        columnNumber: 9
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["worldSpots"])(st).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WorldMap"], {
                        title: mode === "birth" ? "विदेशमा जन्मेका सदस्य" : "विदेशमा बस्ने सदस्य",
                        spots: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$places$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["worldSpots"])(st),
                        arcs: arcs,
                        onPick: onPick,
                        note: "देशको बिन्दु अनुमानित (देशको बीच)। थिच्दा सदस्य खुल्छन्।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 302,
                        columnNumber: 11
                    }, this),
                    hm.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MoveTime, {
                        moves: hm,
                        onPick: onPick
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 305,
                        columnNumber: 26
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card ovc",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "बसाइँसराइको समयरेखा"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 307,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mut",
                                children: "अहिले कसैको बसोबासको इतिहास (पहिले कहाँ बस्थे, कुन वर्षमा सरे) राखिएको छैन। प्रोफाइलमा “हाल बसेको ठाउँ तोक्ने” भित्र थप्न सकिन्छ — थपेपछि यहाँ कुन दशकमा कति जना कहाँ सरे भन्ने देखिन्छ।"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 308,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 306,
                        columnNumber: 11
                    }, this),
                    mv.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card ovc",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "कहाँबाट कहाँ (जन्मस्थान → हाल)"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 313,
                                columnNumber: 13
                            }, this),
                            mv.slice(0, 8).map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "ovh ovmv",
                                    onClick: ()=>onPick("बसाइँसराइ", `${m.from} → ${m.to}`, m.ids, m.ids.length),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                m.from,
                                                " → ",
                                                m.to
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/vansh/OverviewView.tsx",
                                            lineNumber: 316,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(m.ids.length)
                                        }, void 0, false, {
                                            fileName: "[project]/components/vansh/OverviewView.tsx",
                                            lineNumber: 316,
                                            columnNumber: 47
                                        }, this)
                                    ]
                                }, m.from + m.to, true, {
                                    fileName: "[project]/components/vansh/OverviewView.tsx",
                                    lineNumber: 315,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 312,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 288,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 270,
        columnNumber: 5
    }, this);
}
function WorkTab({ pool, onPick }) {
    const ed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["educationLevels"])(pool), [
        pool
    ]);
    const oc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topOccupations"])(pool, 8), [
        pool
    ]);
    const data = [
        ...ed.levels,
        ...ed.other.length ? [
            [
                "अन्य / नचिनिएको",
                ed.other
            ]
        ] : []
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ovgrid",
        children: [
            data.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bars, {
                title: "शिक्षाको स्तर (उच्चतम)",
                data: data,
                onPick: onPick,
                note: `शिक्षा नलेखिएका ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(ed.empty.length)} जना गनिएका छैनन्। स्तर लेखाइबाट अनुमान गरिएको हो।`
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 333,
                columnNumber: 22
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ovc",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "शिक्षाको स्तर"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 333,
                        columnNumber: 216
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: "शिक्षा लेखिएका सदस्य छैनन्।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 333,
                        columnNumber: 238
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 333,
                columnNumber: 190
            }, this),
            oc.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bars, {
                title: "प्रमुख पेशा",
                data: oc.map((o)=>[
                        o.label,
                        o.ids
                    ]),
                onPick: onPick,
                note: "लेखिएअनुसार; एकै व्यक्तिको दुई पेशा भए दुवैमा गनिन्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 334,
                columnNumber: 20
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ovc",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "प्रमुख पेशा"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 334,
                        columnNumber: 215
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: "पेशा लेखिएका सदस्य छैनन्।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 334,
                        columnNumber: 235
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 334,
                columnNumber: 189
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 332,
        columnNumber: 5
    }, this);
}
function FamTab({ g, pool, onPick, openProfile }) {
    const h = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["householdSizes"])(g, pool), [
        g,
        pool
    ]);
    const mar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["marriageAge"])(pool), [
        pool
    ]);
    const male = pool.filter((p)=>p.gender === "M");
    const female = pool.filter((p)=>p.gender === "F");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ovgrid",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bars, {
                title: "सन्तान सङ्ख्या (बुबा/आमा भएकाहरू)",
                data: h.sizes,
                onPick: onPick,
                note: "विवाहित वा सन्तान भएकाहरूको मात्र गणना।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 346,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ovc",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "सबैभन्दा ठूला परिवार"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 348,
                        columnNumber: 9
                    }, this),
                    h.largest.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "ovtop",
                        children: h.largest.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "lnk",
                                        onClick: ()=>openProfile(x.id),
                                        children: g.byId[x.id]?.name
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 352,
                                        columnNumber: 30
                                    }, this),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(x.n)
                                    }, void 0, false, {
                                        fileName: "[project]/components/vansh/OverviewView.tsx",
                                        lineNumber: 352,
                                        columnNumber: 132
                                    }, this),
                                    " सन्तान"
                                ]
                            }, x.id, true, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 352,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 350,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: "सन्तान जोडिएका सदस्य छैनन्।"
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 355,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mut",
                        children: [
                            "पुरुष ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(male.length)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 356,
                                columnNumber: 34
                            }, this),
                            " · महिला ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(female.length)
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 356,
                                columnNumber: 67
                            }, this),
                            male.length && female.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    " (प्रति १०० पुरुषमा ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(Math.round(female.length / male.length * 100)),
                                    " महिला)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 356,
                                columnNumber: 125
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 356,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 347,
                columnNumber: 7
            }, this),
            mar.byDecade.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$StatCharts$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineChart"], {
                title: "विवाह (दशकअनुसार, वि.सं.)",
                onPick: onPick,
                series: [
                    {
                        name: "विवाह",
                        color: "#8B5CF6",
                        points: mar.byDecade.map((r)=>({
                                label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(r.decade),
                                ids: r.ids
                            }))
                    }
                ],
                note: [
                    mar.male && `विवाहको औसत उमेर: पुरुष ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(mar.male.avg)} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(mar.male.n)} जना)`,
                    mar.female && `महिला ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(mar.female.avg)} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(mar.female.n)} जना)`
                ].filter(Boolean).join(" · ") + " — जन्म र विवाह दुवै वर्ष भएकाबाट।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 359,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 345,
        columnNumber: 5
    }, this);
}
function DataTab({ pool, onMissing }) {
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dataHealth"])(pool), [
        pool
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card ovc",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: "कुन जानकारी कति भरिएको छ"
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 370,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mut",
                children: "यहाँ केही पनि “पूरा” भनिएको छैन — बाँकी रहेका सदस्य थिचेर हेर्न र भर्न सकिन्छ।"
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 371,
                columnNumber: 7
            }, this),
            rows.map((r)=>{
                const done = r.total - r.missing.length;
                const pct = r.total ? Math.round(done / r.total * 100) : 0;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "ovh",
                    onClick: ()=>r.missing.length && onMissing(r, r.missing),
                    disabled: !r.missing.length,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: r.label
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 377,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "ovhb",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                style: {
                                    width: pct + "%"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 378,
                                columnNumber: 36
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 378,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(done),
                                "/",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(r.total)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 379,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            children: r.missing.length ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(r.missing.length)} बाँकी` : ""
                        }, void 0, false, {
                            fileName: "[project]/components/vansh/OverviewView.tsx",
                            lineNumber: 380,
                            columnNumber: 13
                        }, this)
                    ]
                }, r.label, true, {
                    fileName: "[project]/components/vansh/OverviewView.tsx",
                    lineNumber: 376,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 369,
        columnNumber: 5
    }, this);
}
function OverviewView() {
    const { g, me, perms, setTab, openProfile, openDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$VanshContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useVansh"])();
    const [list, setList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [tab, setTabK] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        try {
            return sessionStorage.getItem("vv_ov_tab") || "sum";
        } catch  {
            return "sum";
        }
    });
    const chooseTab = (k)=>{
        setTabK(k);
        try {
            sessionStorage.setItem("vv_ov_tab", k);
        } catch  {}
    };
    const pool = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>g.people.filter((p)=>perms.can(p.id)), [
        g,
        perms
    ]);
    const R = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$relations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["relMap"])(g, me).R, [
        g,
        me
    ]);
    const f = (fn)=>pool.filter(fn).map((p)=>p.id);
    const base = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["myPos"])(me) && g.byId[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$graph$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["myPos"])(me)] || null;
    const nz = (d)=>d.filter((x)=>x[1].length);
    const onPick = (t, l, ids, total)=>setList({
            t,
            l,
            ids,
            total
        });
    // opened from the home page's "पारिवारिक तथ्यांक": go back there, to the same place (the mark is only good for ten minutes)
    const [fromHome] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        try {
            const [path, ts] = (sessionStorage.getItem("vv_back") || "").split("|");
            return path === "/#stats" && Date.now() - Number(ts) < 600000;
        } catch  {
            return false;
        }
    });
    const drawerRows = list ? list.ids.map((id)=>g.byId[id]).filter(Boolean).sort(g.byBirth).map((p)=>({
            id: p.id,
            name: p.name,
            gender: p.gender,
            sub: [
                R[p.id] || "",
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs)) : ""
            ].filter(Boolean).join(" · "),
            missing: list.miss ?? (list.l === "वर्ष नभएका" ? parseInt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["yr"])(p.birth_bs)) ? "मृत्यु वर्ष" : "जन्म वर्ष" : list.l === "अन्य/नतोकिएको" ? "लिङ्ग" : undefined)
        })) : [];
    const goBack = ()=>{
        if (fromHome) {
            try {
                sessionStorage.removeItem("vv_back");
            } catch  {}
            window.location.assign("/#stats");
        } else setTab("fam");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row",
                style: {
                    margin: "0 0 1rem"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "ghost",
                    onClick: goBack,
                    children: fromHome ? "← गृहपृष्ठ" : "← सदस्य"
                }, void 0, false, {
                    fileName: "[project]/components/vansh/OverviewView.tsx",
                    lineNumber: 432,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 431,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: [
                    "📊 पारिवारिक तथ्यांक ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        className: "mut",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(pool.length),
                            " सदस्य · कुनै भाग थिच्दा सदस्य सूची खुल्छ"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 435,
                        columnNumber: 30
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 434,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$StatDrawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                open: !!list,
                onClose: ()=>setList(null),
                title: list ? `${list.t} → ${list.l}` : "",
                note: list ? `कुल ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(list.total)} मध्ये ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(list.ids.length)} जना (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["np"])(Math.round(list.ids.length / list.total * 100))}%)` : undefined,
                rows: drawerRows,
                fixHint: "नाम थिचेर प्रोफाइल खोल्नुहोस्, वा ✏️ बाट सिधै विवरण भर्नुहोस्।",
                onOpen: (id)=>{
                    setList(null);
                    openProfile(id);
                },
                onFix: (id)=>{
                    const p = g.byId[id];
                    if (p) openDialog(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$vansh$2f$PersonDialogs$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PersonForm"], {
                        action: "update",
                        p: p
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 445,
                        columnNumber: 66
                    }, this), true);
                }
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 437,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SummaryBand, {
                g: g,
                pool: pool,
                onPick: onPick,
                openProfile: openProfile
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 447,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ovtabs",
                role: "tablist",
                "aria-label": "तथ्यांकका भाग",
                children: TABS_.filter(([, , staff])=>!staff || perms.isStaff).map(([k, l])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        role: "tab",
                        "aria-selected": tab === k,
                        className: tab === k ? "on" : "",
                        onClick: ()=>chooseTab(k),
                        children: l
                    }, k, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 450,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 448,
                columnNumber: 7
            }, this),
            tab === "sum" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ovgrid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Donut, {
                        title: "१. लिङ्ग",
                        onPick: onPick,
                        data: nz([
                            [
                                "पुरुष",
                                f((p)=>p.gender === "M")
                            ],
                            [
                                "महिला",
                                f((p)=>p.gender === "F")
                            ],
                            [
                                "अन्य/नतोकिएको",
                                f((p)=>p.gender !== "M" && p.gender !== "F")
                            ]
                        ])
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 455,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Donut, {
                        title: "२. जीवित तथा दिवंगत",
                        onPick: onPick,
                        data: nz([
                            [
                                "जीवित",
                                f((p)=>p.is_living)
                            ],
                            [
                                "दिवंगत",
                                f((p)=>!p.is_living)
                            ]
                        ])
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 460,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Donut, {
                        title: "३. वैवाहिक स्थिति",
                        onPick: onPick,
                        data: nz([
                            [
                                "विवाहित",
                                f((p)=>g.spousesOf(p).length > 0)
                            ],
                            [
                                "अविवाहित/अज्ञात",
                                f((p)=>!g.spousesOf(p).length)
                            ]
                        ])
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 461,
                        columnNumber: 9
                    }, this),
                    base ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bars, {
                        title: "४. म सँग साझा पुर्खा भएका (नाता अनुसार)",
                        data: ovGroups(g, pool, base),
                        onPick: onPick
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 467,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card ovc",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "४. साझा पुर्खा"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 470,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mut",
                                children: "तपाईंको स्थान तोकिएपछि यो चार्ट देखिन्छ।"
                            }, void 0, false, {
                                fileName: "[project]/components/vansh/OverviewView.tsx",
                                lineNumber: 471,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 469,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bars, {
                        title: "५. उमेर वितरण (वर्ष)",
                        data: ageBuckets(pool, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$vansh$2f$text$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["bsYear"])()),
                        note: "उमेर = BS वर्षको अन्तर (अनुमानित)।",
                        onPick: onPick
                    }, void 0, false, {
                        fileName: "[project]/components/vansh/OverviewView.tsx",
                        lineNumber: 474,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 454,
                columnNumber: 7
            }, this),
            tab === "gen" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(GenTab, {
                g: g,
                pool: pool,
                onPick: onPick
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 477,
                columnNumber: 25
            }, this),
            tab === "time" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TimeTab, {
                pool: pool,
                onPick: onPick
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 478,
                columnNumber: 26
            }, this),
            tab === "place" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PlaceTab, {
                pool: pool,
                onPick: onPick
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 479,
                columnNumber: 27
            }, this),
            tab === "work" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkTab, {
                pool: pool,
                onPick: onPick
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 480,
                columnNumber: 26
            }, this),
            tab === "fam" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FamTab, {
                g: g,
                pool: pool,
                onPick: onPick,
                openProfile: openProfile
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 481,
                columnNumber: 25
            }, this),
            tab === "data" && perms.isStaff && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTab, {
                pool: pool,
                onMissing: (h, ids)=>setList({
                        t: "डेटा",
                        l: h.label + " नभएका",
                        ids,
                        total: h.total,
                        miss: h.label
                    })
            }, void 0, false, {
                fileName: "[project]/components/vansh/OverviewView.tsx",
                lineNumber: 482,
                columnNumber: 43
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/vansh/OverviewView.tsx",
        lineNumber: 430,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=components_vansh_OverviewView_tsx_1ls-ib2odlcoo._.js.map