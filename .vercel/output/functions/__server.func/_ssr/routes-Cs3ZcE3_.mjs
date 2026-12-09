import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Check, r as ShoppingBag, t as X } from "../_libs/lucide-react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Cs3ZcE3_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ENDINGS = [
	{
		tld: "com",
		price: 14.95
	},
	{
		tld: "net",
		price: 15.95
	},
	{
		tld: "org",
		price: 14.95
	},
	{
		tld: "co",
		price: 22.95
	},
	{
		tld: "io",
		price: 36.95
	},
	{
		tld: "app",
		price: 17.95
	}
];
var PLANS = [
	{
		id: "budget",
		name: "Budget",
		price: 14.95,
		kicker: "Named on the old listing",
		summary: "Shared Linux for a personal, hobby, or small-business site that does not need a database.",
		points: [
			"One site",
			"Shared Linux",
			"No database",
			"24×7 desk"
		]
	},
	{
		id: "studio",
		name: "Studio",
		price: 49,
		kicker: "Inside the published range",
		summary: "A database, five sites, and a nightly copy. Same desk, more room.",
		points: [
			"Five sites",
			"Database",
			"Nightly copies",
			"24×7 desk"
		]
	},
	{
		id: "house",
		name: "House",
		price: 99.95,
		kicker: "Top of the published range",
		summary: "Twenty-five sites, a staging copy, and first place in the queue.",
		points: [
			"Twenty-five sites",
			"Staging",
			"Priority desk",
			"24×7 support"
		]
	}
];
var RESERVED = /* @__PURE__ */ new Set([
	"google",
	"amazon",
	"facebook",
	"apple",
	"microsoft",
	"youtube",
	"instagram",
	"twitter",
	"netflix",
	"wikipedia",
	"github",
	"needa"
]);
var TRY_NAMES = [
	"lumen",
	"harbor",
	"paperbird"
];
function money(amount) {
	return amount.toLocaleString("en-US", {
		style: "currency",
		currency: "USD"
	});
}
function normalizeName(raw) {
	let value = raw.trim().toLowerCase();
	value = value.replace(/^https?:\/\//, "");
	value = value.replace(/^www\./, "");
	value = value.split("/")[0] ?? "";
	value = value.split("?")[0] ?? "";
	if (value.includes(".")) value = value.split(".")[0] ?? "";
	value = value.replace(/[^a-z0-9-]/g, "");
	value = value.replace(/^-+|-+$/g, "");
	if (value.length > 40) value = value.slice(0, 40);
	if (value.length < 2) return {
		label: value,
		error: "Use at least two letters or numbers."
	};
	return {
		label: value,
		error: null
	};
}
function hash(input) {
	let h = 2166136261;
	for (let i = 0; i < input.length; i += 1) {
		h ^= input.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}
function isOpen(label, tld) {
	if (RESERVED.has(label)) return false;
	if (label === "needadot" && tld === "com") return false;
	const slot = tld === "com" ? 3 : tld === "io" ? 4 : 5;
	return hash(`${label}.${tld}`) % slot !== 0;
}
function searchName(label) {
	return ENDINGS.map((ending) => ({
		fqdn: `${label}.${ending.tld}`,
		tld: ending.tld,
		open: isOpen(label, ending.tld),
		price: ending.price
	}));
}
var useSlip = create()(persist((set, get) => ({
	items: [],
	open: false,
	receipt: null,
	add: (item) => {
		set({
			items: get().items.some((row) => row.id === item.id) ? get().items : [...get().items, item],
			open: true,
			receipt: null
		});
	},
	remove: (id) => set({ items: get().items.filter((row) => row.id !== id) }),
	setOpen: (open) => set({ open }),
	place: () => {
		if (get().items.length === 0) return;
		set({
			items: [],
			open: true,
			receipt: `ND-${Date.now().toString(36).slice(-4).toUpperCase()}`
		});
	},
	clearReceipt: () => set({
		receipt: null,
		open: false
	})
}), {
	name: "needadot-slip",
	skipHydration: true
}));
function slipTotal(items) {
	return items.reduce((sum, item) => sum + item.price, 0);
}
function Desk() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [rows, setRows] = (0, import_react.useState)(null);
	const [label, setLabel] = (0, import_react.useState)("");
	const slip = useSlip();
	const fieldId = (0, import_react.useId)();
	(0, import_react.useEffect)(() => {
		useSlip.persist.rehydrate();
	}, []);
	function run(raw) {
		const next = normalizeName(raw);
		if (next.error || !next.label) {
			setError(next.error ?? "Use at least two letters or numbers.");
			setRows(null);
			setLabel("");
			return;
		}
		setError(null);
		setLabel(next.label);
		setQuery(next.label);
		setRows(searchName(next.label));
	}
	const openCount = rows?.filter((row) => row.open).length ?? 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						className: "font-display text-xl tracking-tight",
						children: ["Need a dot", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-dot",
							children: "."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex items-center gap-1 text-sm sm:gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#plans",
								className: "hidden px-2 py-2 text-muted sm:inline",
								children: "Desks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#record",
								className: "hidden px-2 py-2 text-muted sm:inline",
								children: "Record"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => slip.setOpen(true),
								className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
										className: "size-4",
										"aria-hidden": true
									}),
									"Slip",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-muted",
										children: slip.items.length
									})
								]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-5xl px-4 pb-14 pt-12 sm:px-6 sm:pt-20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm uppercase tracking-widest text-muted",
								children: "Domain registration · shared hosting"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-4 max-w-3xl font-display text-6xl leading-none tracking-tight sm:text-8xl",
								children: ["Need a dot", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-dot",
									children: "."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-xl text-lg text-muted",
								children: "Type a name. Open endings show up on this page, with a price. No account and no second step."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mt-10 max-w-2xl",
								onSubmit: (event) => {
									event.preventDefault();
									run(query);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: fieldId,
										className: "text-sm text-muted",
										children: "Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex flex-col gap-3 sm:flex-row sm:items-stretch",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: fieldId,
											value: query,
											onChange: (event) => setQuery(event.target.value),
											placeholder: "bakery, studio, last name",
											autoCapitalize: "none",
											autoCorrect: "off",
											spellCheck: false,
											className: "min-h-12 flex-1 border-b-2 border-ink bg-transparent px-1 font-display text-2xl outline-none placeholder:text-line"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "min-h-12 bg-dot px-6 text-sm font-medium text-dot-ink",
											children: "See what’s open"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted",
										children: "Letters, numbers, and hyphens. A full address is fine — we keep the name."
									}),
									error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-dot",
										role: "alert",
										children: error
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex flex-wrap items-center gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted",
											children: "Try"
										}), TRY_NAMES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => run(name),
											className: "min-h-11 border border-line bg-card px-3",
											children: name
										}, name))]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-live": "polite",
						className: "border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto max-w-5xl px-4 py-12 sm:px-6",
							children: rows && label ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-end justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-4xl tracking-tight",
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: openCount === 0 ? "None of these six endings are open." : `${openCount} open of ${rows.length}`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-6 divide-y divide-line border-y border-line",
								children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultRow, { row }, row.fqdn))
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-lg text-muted",
								children: "Results land here the moment you check a name. Taken endings stay on the list so you can see what is gone."
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "plans",
						className: "border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-5xl px-4 py-14 sm:px-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm uppercase tracking-widest text-muted",
									children: "A place to put it"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 max-w-2xl font-display text-4xl tracking-tight sm:text-5xl",
									children: "Three desks inside $14.95–$99.95."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-2xl text-muted",
									children: "That band, and 24×7 support, is what the public listing published. Budget is the plan it named. Studio and House sit inside the same range so you can compare a desk — those two names were not on file."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8 grid gap-4 md:grid-cols-3",
									children: PLANS.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "flex flex-col border border-line bg-card p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted",
												children: plan.kicker
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "mt-2 font-display text-3xl",
												children: plan.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-3 tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-display text-3xl",
													children: money(plan.price)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted",
													children: " / mo"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-4 text-sm text-muted",
												children: plan.summary
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-4 space-y-2 text-sm",
												children: plan.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
														className: "size-4 text-dot",
														"aria-hidden": true
													}), point]
												}, point))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-6",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddButton, {
													id: `plan:${plan.id}`,
													item: {
														id: `plan:${plan.id}`,
														kind: "plan",
														title: `${plan.name} desk`,
														note: "Hosting · monthly",
														price: plan.price,
														cadence: "mo"
													}
												})
											})
										]
									}, plan.id))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "record",
						className: "border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm uppercase tracking-widest text-muted",
									children: "Public record"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 font-display text-4xl tracking-tight",
									children: "What search actually turned up."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "md:col-span-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "divide-y divide-line border-y border-line",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Record, {
											term: "This name",
											detail: "needadot.com did not resolve to a live site."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Record, {
											term: "Nearest company",
											detail: "Need A Dot Com, needa.com, Alpharetta, Georgia. Web hosting and domain registration."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Record, {
											term: "Years on file",
											detail: "Listed from 1996. Marked inactive after 2018. A January 2019 archive of needa.com redirected away."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Record, {
											term: "Published range",
											detail: "$14.95–$99.95. Support listed as 24×7. The budget plan was shared Linux, without a database."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Record, {
											term: "What was missing",
											detail: "No testimonials, no social accounts, and no coupon on the public review."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Record, {
											term: "This preview",
											detail: "Search and the slip stay on this device. Nothing is registered and nothing is charged."
										})
									]
								})
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Need a dot. A studio preview, not the 1996 Alpharetta host." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Same idea. Different desk." })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slip, {})
		]
	});
}
function Record({ term, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 py-4 sm:grid-cols-4 sm:gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-sm text-muted",
			children: term
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "sm:col-span-3",
			children: detail
		})]
	});
}
function ResultRow({ row }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex flex-wrap items-center gap-x-4 gap-y-3 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-0 flex-1 font-display text-xl",
				children: row.fqdn
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `text-sm ${row.open ? "text-ink" : "text-muted"}`,
				children: row.open ? "Open" : "Taken"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-28 text-right tabular-nums",
				children: row.open ? `${money(row.price)} / yr` : "—"
			}),
			row.open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddButton, {
				id: `domain:${row.fqdn}`,
				item: {
					id: `domain:${row.fqdn}`,
					kind: "domain",
					title: row.fqdn,
					note: "Domain · yearly",
					price: row.price,
					cadence: "yr"
				}
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-flex min-h-11 items-center px-4 text-sm text-muted",
				children: "Held"
			})
		]
	});
}
function AddButton({ id, item }) {
	const items = useSlip((state) => state.items);
	const add = useSlip((state) => state.add);
	const remove = useSlip((state) => state.remove);
	if (items.some((row) => row.id === id)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: () => remove(id),
		className: "min-h-11 border border-ink px-4 text-sm",
		children: "Remove"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: () => add(item),
		className: "min-h-11 bg-ink px-4 text-sm text-paper",
		children: "Add"
	});
}
function Slip() {
	const items = useSlip((state) => state.items);
	const open = useSlip((state) => state.open);
	const receipt = useSlip((state) => state.receipt);
	const setOpen = useSlip((state) => state.setOpen);
	const remove = useSlip((state) => state.remove);
	const place = useSlip((state) => state.place);
	const clearReceipt = useSlip((state) => state.clearReceipt);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-30 flex justify-end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close slip",
			className: "absolute inset-0 bg-ink/30",
			onClick: () => receipt ? clearReceipt() : setOpen(false)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative flex h-full w-full max-w-md flex-col border-l border-line bg-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-line px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "Slip"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => receipt ? clearReceipt() : setOpen(false),
					className: "inline-flex size-11 items-center justify-center",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "size-5",
						"aria-hidden": true
					})
				})]
			}), receipt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col px-5 py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm uppercase tracking-widest text-muted",
						children: "Practice order"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-5xl",
						children: receipt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted",
						children: "Nothing was registered and nothing was charged. The slip is clear."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: clearReceipt,
						className: "mt-8 min-h-12 bg-ink px-5 text-paper",
						children: "Back to the desk"
					})
				]
			}) : items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-8 text-muted",
				children: "Nothing on the slip. An open name or a hosting desk will land here."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex-1 divide-y divide-line overflow-auto px-5",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start justify-between gap-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: item.note
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "tabular-nums",
							children: [money(item.price), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [" / ", item.cadence]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => remove(item.id),
							className: "mt-1 min-h-11 text-sm text-dot",
							children: "Remove"
						})]
					})]
				}, item.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-line px-5 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: "On the slip"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-3xl tabular-nums",
							children: money(slipTotal(items))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Yearly names and monthly desks are added as printed. This does not bill you."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: place,
						className: "mt-4 min-h-12 w-full bg-dot text-dot-ink",
						children: "Close this practice order"
					})
				]
			})] })]
		})]
	});
}
var SplitComponent = Desk;
//#endregion
export { SplitComponent as component };
