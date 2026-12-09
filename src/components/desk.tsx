import { useEffect, useId, useState } from "react";
import { Check, ShoppingBag, X } from "lucide-react";
import {
  PLANS,
  TRY_NAMES,
  money,
  normalizeName,
  searchName,
  type SearchRow,
} from "@/lib/catalog";
import { slipTotal, useSlip, type SlipItem } from "@/lib/cart";

export function Desk() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<SearchRow[] | null>(null);
  const [label, setLabel] = useState("");
  const slip = useSlip();
  const fieldId = useId();

  useEffect(() => {
    void useSlip.persist.rehydrate();
  }, []);

  function run(raw: string) {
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

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="font-display text-xl tracking-tight">
            Need a dot<span className="text-dot">.</span>
          </a>
          <nav className="flex items-center gap-1 text-sm sm:gap-4">
            <a href="#plans" className="hidden px-2 py-2 text-muted sm:inline">
              Desks
            </a>
            <a href="#record" className="hidden px-2 py-2 text-muted sm:inline">
              Record
            </a>
            <button
              type="button"
              onClick={() => slip.setOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm"
            >
              <ShoppingBag className="size-4" aria-hidden />
              Slip
              <span className="tabular-nums text-muted">{slip.items.length}</span>
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-5xl px-4 pb-14 pt-12 sm:px-6 sm:pt-20">
          <p className="text-sm uppercase tracking-widest text-muted">
            Domain registration · shared hosting
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-6xl leading-none tracking-tight sm:text-8xl">
            Need a dot<span className="text-dot">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Type a name. Open endings show up on this page, with a price. No account
            and no second step.
          </p>

          <form
            className="mt-10 max-w-2xl"
            onSubmit={(event) => {
              event.preventDefault();
              run(query);
            }}
          >
            <label htmlFor={fieldId} className="text-sm text-muted">
              Name
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <input
                id={fieldId}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="bakery, studio, last name"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                className="min-h-12 flex-1 border-b-2 border-ink bg-transparent px-1 font-display text-2xl outline-none placeholder:text-line"
              />
              <button
                type="submit"
                className="min-h-12 bg-dot px-6 text-sm font-medium text-dot-ink"
              >
                See what’s open
              </button>
            </div>
            <p className="mt-3 text-sm text-muted">
              Letters, numbers, and hyphens. A full address is fine — we keep the name.
            </p>
            {error ? (
              <p className="mt-2 text-sm text-dot" role="alert">
                {error}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">Try</span>
              {TRY_NAMES.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => run(name)}
                  className="min-h-11 border border-line bg-card px-3"
                >
                  {name}
                </button>
              ))}
            </div>
          </form>
        </section>

        <section aria-live="polite" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
            {rows && label ? (
              <>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h2 className="font-display text-4xl tracking-tight">{label}</h2>
                  <p className="text-sm text-muted">
                    {openCount === 0
                      ? "None of these six endings are open."
                      : `${openCount} open of ${rows.length}`}
                  </p>
                </div>
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {rows.map((row) => (
                    <ResultRow key={row.fqdn} row={row} />
                  ))}
                </ul>
              </>
            ) : (
              <p className="max-w-lg text-muted">
                Results land here the moment you check a name. Taken endings stay on
                the list so you can see what is gone.
              </p>
            )}
          </div>
        </section>

        <section id="plans" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <p className="text-sm uppercase tracking-widest text-muted">A place to put it</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl tracking-tight sm:text-5xl">
              Three desks inside $14.95–$99.95.
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              That band, and 24×7 support, is what the public listing published. Budget
              is the plan it named. Studio and House sit inside the same range so you
              can compare a desk — those two names were not on file.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {PLANS.map((plan) => (
                <article key={plan.id} className="flex flex-col border border-line bg-card p-5">
                  <p className="text-sm text-muted">{plan.kicker}</p>
                  <h3 className="mt-2 font-display text-3xl">{plan.name}</h3>
                  <p className="mt-3 tabular-nums">
                    <span className="font-display text-3xl">{money(plan.price)}</span>
                    <span className="text-muted"> / mo</span>
                  </p>
                  <p className="mt-4 text-sm text-muted">{plan.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {plan.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <Check className="size-4 text-dot" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <AddButton
                      id={`plan:${plan.id}`}
                      item={{
                        id: `plan:${plan.id}`,
                        kind: "plan",
                        title: `${plan.name} desk`,
                        note: "Hosting · monthly",
                        price: plan.price,
                        cadence: "mo",
                      }}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="record" className="border-t border-line">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-sm uppercase tracking-widest text-muted">Public record</p>
              <h2 className="mt-3 font-display text-4xl tracking-tight">
                What search actually turned up.
              </h2>
            </div>
            <div className="md:col-span-8">
              <dl className="divide-y divide-line border-y border-line">
                <Record term="This name" detail="needadot.com did not resolve to a live site." />
                <Record
                  term="Nearest company"
                  detail="Need A Dot Com, needa.com, Alpharetta, Georgia. Web hosting and domain registration."
                />
                <Record
                  term="Years on file"
                  detail="Listed from 1996. Marked inactive after 2018. A January 2019 archive of needa.com redirected away."
                />
                <Record
                  term="Published range"
                  detail="$14.95–$99.95. Support listed as 24×7. The budget plan was shared Linux, without a database."
                />
                <Record
                  term="What was missing"
                  detail="No testimonials, no social accounts, and no coupon on the public review."
                />
                <Record
                  term="This preview"
                  detail="Search and the slip stay on this device. Nothing is registered and nothing is charged."
                />
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Need a dot. A studio preview, not the 1996 Alpharetta host.</p>
          <p>Same idea. Different desk.</p>
        </div>
      </footer>

      <Slip />
    </div>
  );
}

function Record({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-4 sm:gap-6">
      <dt className="text-sm text-muted">{term}</dt>
      <dd className="sm:col-span-3">{detail}</dd>
    </div>
  );
}

function ResultRow({ row }: { row: SearchRow }) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
      <span className="min-w-0 flex-1 font-display text-xl">{row.fqdn}</span>
      <span className={`text-sm ${row.open ? "text-ink" : "text-muted"}`}>
        {row.open ? "Open" : "Taken"}
      </span>
      <span className="w-28 text-right tabular-nums">
        {row.open ? `${money(row.price)} / yr` : "—"}
      </span>
      {row.open ? (
        <AddButton
          id={`domain:${row.fqdn}`}
          item={{
            id: `domain:${row.fqdn}`,
            kind: "domain",
            title: row.fqdn,
            note: "Domain · yearly",
            price: row.price,
            cadence: "yr",
          }}
        />
      ) : (
        <span className="inline-flex min-h-11 items-center px-4 text-sm text-muted">Held</span>
      )}
    </li>
  );
}

function AddButton({ id, item }: { id: string; item: SlipItem }) {
  const items = useSlip((state) => state.items);
  const add = useSlip((state) => state.add);
  const remove = useSlip((state) => state.remove);
  const onSlip = items.some((row) => row.id === id);

  if (onSlip) {
    return (
      <button
        type="button"
        onClick={() => remove(id)}
        className="min-h-11 border border-ink px-4 text-sm"
      >
        Remove
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => add(item)}
      className="min-h-11 bg-ink px-4 text-sm text-paper"
    >
      Add
    </button>
  );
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

  return (
    <div className="fixed inset-0 z-30 flex justify-end">
      <button
        type="button"
        aria-label="Close slip"
        className="absolute inset-0 bg-ink/30"
        onClick={() => (receipt ? clearReceipt() : setOpen(false))}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-line bg-card">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl">Slip</h2>
          <button
            type="button"
            onClick={() => (receipt ? clearReceipt() : setOpen(false))}
            className="inline-flex size-11 items-center justify-center"
            aria-label="Close"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        {receipt ? (
          <div className="flex flex-1 flex-col px-5 py-8">
            <p className="text-sm uppercase tracking-widest text-muted">Practice order</p>
            <p className="mt-3 font-display text-5xl">{receipt}</p>
            <p className="mt-4 text-muted">
              Nothing was registered and nothing was charged. The slip is clear.
            </p>
            <button
              type="button"
              onClick={clearReceipt}
              className="mt-8 min-h-12 bg-ink px-5 text-paper"
            >
              Back to the desk
            </button>
          </div>
        ) : items.length === 0 ? (
          <p className="px-5 py-8 text-muted">
            Nothing on the slip. An open name or a hosting desk will land here.
          </p>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-auto px-5">
              {items.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted">{item.note}</p>
                  </div>
                  <div className="text-right">
                    <p className="tabular-nums">
                      {money(item.price)}
                      <span className="text-muted"> / {item.cadence}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="mt-1 min-h-11 text-sm text-dot"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-5 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted">On the slip</span>
                <span className="font-display text-3xl tabular-nums">{money(slipTotal(items))}</span>
              </div>
              <p className="mt-2 text-sm text-muted">
                Yearly names and monthly desks are added as printed. This does not bill you.
              </p>
              <button
                type="button"
                onClick={place}
                className="mt-4 min-h-12 w-full bg-dot text-dot-ink"
              >
                Close this practice order
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
