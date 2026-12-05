import { useMemo, useState } from "react";
import { Icon } from "./ui/Icon";
import {
  assessQuote, blankQuote, cheapestIndex, gbpShort as gbp, INCLUDES, isLowball, KINDS, labelOf as label, MAX_QUOTES as MAX, money, PAYS, SEEN, VATS, type Quote,
} from "./lib/quotes";

/** Free quote comparer. Everything stays in the visitor's browser: nothing is sent, saved or tracked. */

const LETTERS = ["A", "B", "C", "D"];

function Pills<T extends string>({ name, options, value, onChange }: { name: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset className="qc-field">
      <legend className="label">{name}</legend>
      <div className="qc-pills">
        {options.map(([v, l]) => (
          <button key={v} type="button" className="qc-pill" aria-pressed={value === v} onClick={() => onChange(value === v ? ("" as T) : v)}>{l}</button>
        ))}
      </div>
    </fieldset>
  );
}

export function QuoteComparer() {
  const [quotes, setQuotes] = useState<Quote[]>([blankQuote(), blankQuote(), blankQuote()]);
  const [active, setActive] = useState(0);
  const q = quotes[active]!;
  const set = (patch: Partial<Quote>) => setQuotes((all) => all.map((x, i) => (i === active ? { ...x, ...patch } : x)));
  const results = useMemo(() => quotes.map(assessQuote), [quotes]);
  const nameOf = (i: number) => quotes[i]!.name.trim() || `Quote ${LETTERS[i]}`;
  const filled = quotes.map((x, i) => (x.price || x.kind ? i : -1)).filter((i) => i >= 0);
  const cheapest = cheapestIndex(results, filled);
  // A price far below the others can mean a different scope of work.
  const lowball = (i: number) => isLowball(results, i);
  const LOWBALL = "Much lower than the others. Check it covers the same work and materials before you choose it.";
  const asks = (i: number) => results[i]!.warns.length + (lowball(i) ? 1 : 0);
  const fewestWarns = filled.length > 1 ? filled.reduce((a, b) => (asks(b) < asks(a) ? b : a)) : -1;

  const remove = (i: number) => { setQuotes((all) => all.filter((_, k) => k !== i)); setActive((a) => Math.max(0, a >= i ? a - 1 : a)); };

  return (
    <div className="qc stack-lg">
      <div className="glass qc-card">
        <div className="qc-tabs">
          <div className="qc-tabs" role="tablist" aria-label="Quotes" style={{ overflow: "visible", padding: 0 }}>
          {quotes.map((_, i) => (
            <button key={i} type="button" role="tab" aria-selected={active === i} className="qc-tab" onClick={() => setActive(i)}>
              {nameOf(i)}
              {filled.includes(i) && asks(i) > 0 && <span className="qc-count" aria-label={`${asks(i)} things to ask`}>{asks(i)}</span>}
            </button>
          ))}
          </div>
          {quotes.length < MAX && <button type="button" className="qc-tab qc-add" onClick={() => { setQuotes((all) => [...all, blankQuote()]); setActive(quotes.length); }}><Icon name="plus" size={16} />Add</button>}
        </div>

        <div className="qc-form" role="tabpanel" aria-label={nameOf(active)}>
          <div className="qc-grid">
            <label className="field"><span className="label">Trade or company name</span>
              <input className="input" value={q.name} maxLength={40} placeholder={`Quote ${LETTERS[active]}`} onChange={(e) => set({ name: e.target.value })} /></label>
            <label className="field"><span className="label">Total price (£)</span>
              <input className="input" inputMode="decimal" value={q.price} placeholder="e.g. 1250" onChange={(e) => set({ price: e.target.value })} /></label>
            <label className="field"><span className="label">Deposit asked for (£)</span>
              <input className="input" inputMode="decimal" value={q.deposit} placeholder="0 if none" onChange={(e) => set({ deposit: e.target.value })} /></label>
            <label className="field"><span className="label">Guarantee (months)</span>
              <input className="input" inputMode="numeric" value={q.guarantee} placeholder="e.g. 12" onChange={(e) => set({ guarantee: e.target.value })} /></label>
            <label className="field"><span className="label">Can start</span>
              <input className="input" type="date" value={q.start} onChange={(e) => set({ start: e.target.value })} /></label>
            <label className="field"><span className="label">Days to finish</span>
              <input className="input" inputMode="numeric" value={q.days} placeholder="e.g. 3" onChange={(e) => set({ days: e.target.value })} /></label>
          </div>
          <Pills name="What kind of price is it?" options={KINDS} value={q.kind} onChange={(kind) => set({ kind })} />
          <Pills name="VAT" options={VATS} value={q.vat} onChange={(vat) => set({ vat })} />
          <fieldset className="qc-field">
            <legend className="label">What the price includes</legend>
            <div className="qc-pills">
              {INCLUDES.map(([k, l]) => {
                const on = q.includes.includes(k);
                return <button key={k} type="button" className="qc-pill" aria-pressed={on} onClick={() => set({ includes: on ? q.includes.filter((x) => x !== k) : [...q.includes, k] })}>{on && <Icon name="check" size={14} />}{l}</button>;
              })}
            </div>
          </fieldset>
          <Pills name="How they want paying" options={PAYS} value={q.pay} onChange={(pay) => set({ pay })} />
          <div className="qc-grid">
            <Pills name="Seen their insurance?" options={SEEN.filter(([v]) => v !== "na")} value={q.insurance} onChange={(insurance) => set({ insurance })} />
            <Pills name="Checked qualifications?" options={SEEN} value={q.quals} onChange={(quals) => set({ quals })} />
          </div>
          <div className="row" style={{ justifyContent: "space-between" }}>
            {quotes.length > 2 ? <button type="button" className="btn btn-quiet btn-sm" onClick={() => remove(active)}><Icon name="close" size={16} />Remove this quote</button> : <span />}
            {active < quotes.length - 1 && <button type="button" className="btn btn-secondary btn-sm" onClick={() => setActive(active + 1)}>Next: {nameOf(active + 1)}<Icon name="arrow" size={16} /></button>}
          </div>
        </div>
      </div>

      <section className="glass qc-card print-area" aria-label="Your comparison" aria-live="polite">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2 className="h2" style={{ margin: 0 }}>Your comparison</h2>
          {filled.length > 0 && <button type="button" className="btn btn-quiet btn-sm qc-noprint" onClick={() => window.print()}><Icon name="receipt" size={16} />Print or save as PDF</button>}
        </div>
        {filled.length === 0 ? (
          <p className="muted">Fill in at least one quote above and your side-by-side comparison appears here.</p>
        ) : (
          <>
            {(cheapest >= 0 || fewestWarns >= 0) && (
              <ul className="qc-summary">
                {cheapest >= 0 && <li><Icon name="pound" size={18} /><span><strong>{nameOf(cheapest)}</strong> is the lowest price once VAT is counted ({gbp(results[cheapest]!.total!)}).</span></li>}
                {fewestWarns >= 0 && (() => {
                  const best = filled.filter((i) => asks(i) === asks(fewestWarns));
                  const names = best.map((i) => nameOf(i)).join(" and ");
                  if (best.length === filled.length && asks(fewestWarns) > 0) return null;
                  return <li><Icon name="shield" size={18} /><span><strong>{names}</strong> {asks(fewestWarns) === 0 ? `${best.length > 1 ? "have" : "has"} nothing flagged to check.` : `${best.length > 1 ? "have" : "has"} the fewest things to check (${asks(fewestWarns)}).`}</span></li>;
                })()}
                <li><Icon name="info" size={18} /><span>The cheapest quote isn’t always the best value. Compare what’s included and the questions below.</span></li>
              </ul>
            )}
            <div className="qc-table-wrap">
              <table className="qc-table">
                <thead><tr><th scope="col"><span className="sr-only">Detail</span></th>{filled.map((i) => <th key={i} scope="col">{nameOf(i)}</th>)}</tr></thead>
                <tbody>
                  <tr><th scope="row">Price with VAT</th>{filled.map((i) => { const r = results[i]!; return <td key={i}>{r.total !== null ? <strong>{gbp(r.total)}</strong> : <span className="muted">{r.totalNote || "Not entered"}</span>}{r.total !== null && r.totalNote && <small>{r.totalNote}</small>}{i === cheapest && <span className="badge badge-fact">Lowest</span>}</td>; })}</tr>
                  <tr><th scope="row">Type</th>{filled.map((i) => <td key={i}>{label(KINDS, quotes[i]!.kind) || <span className="muted">Not set</span>}</td>)}</tr>
                  <tr><th scope="row">Deposit</th>{filled.map((i) => { const d = money(quotes[i]!.deposit), p = results[i]!.depositPct; return <td key={i}>{d === null ? <span className="muted">Not entered</span> : d === 0 ? "None" : <>{gbp(d)}{p !== null && <small>{Math.round(p)}% of the price</small>}</>}</td>; })}</tr>
                  <tr><th scope="row">Includes</th>{filled.map((i) => <td key={i}>{quotes[i]!.includes.length ? INCLUDES.filter(([k]) => quotes[i]!.includes.includes(k)).map(([, l]) => l.split(" (")[0]).join(", ") : <span className="muted">Not set</span>}</td>)}</tr>
                  <tr><th scope="row">Guarantee</th>{filled.map((i) => { const m = money(quotes[i]!.guarantee); return <td key={i}>{m ? `${m} months` : <span className="muted">None given</span>}</td>; })}</tr>
                  <tr><th scope="row">Start and length</th>{filled.map((i) => { const x = quotes[i]!; return <td key={i}>{x.start ? new Date(x.start).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : <span className="muted">No date</span>}{x.days && <small>{x.days} day{x.days === "1" ? "" : "s"}</small>}</td>; })}</tr>
                  <tr><th scope="row">Payment</th>{filled.map((i) => <td key={i}>{label(PAYS, quotes[i]!.pay) || <span className="muted">Not set</span>}</td>)}</tr>
                </tbody>
              </table>
            </div>
            <div className="qc-checks">
              {filled.map((i) => { const r = results[i]!; return (
                <div key={i} className="qc-check">
                  <h3>{nameOf(i)}</h3>
                  {r.warns.length === 0 && r.goods.length === 0 && <p className="muted">Add more details to see what to check.</p>}
                  <ul>
                    {(lowball(i) ? [LOWBALL, ...r.warns] : r.warns).map((w) => <li key={w} className="qc-warn"><Icon name="alert" size={16} /><span>{w}</span></li>)}
                    {r.goods.map((g) => <li key={g} className="qc-good"><Icon name="check" size={16} /><span>{g}</span></li>)}
                  </ul>
                </div>
              ); })}
            </div>
          </>
        )}
        <p className="help qc-privacy"><Icon name="lock" size={14} /> Everything you type stays on this device. Nothing is sent to us or saved.</p>
      </section>
    </div>
  );
}
