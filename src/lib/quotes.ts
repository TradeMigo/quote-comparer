import { VAT_RATE } from "../ui/money";

/**
 * Checks for tradesperson quotes. Advice follows Citizens Advice guidance on getting building work done:
 * get it in writing, agree a fixed price, keep deposits to 25% or less, pay in a traceable way, check
 * insurance and qualifications. https://www.citizensadvice.org.uk/consumer/house-and-home/building-work-repairs-and-improvements/
 */

export type Kind = "" | "quote" | "estimate" | "dayrate" | "verbal";
export type Vat = "" | "included" | "extra" | "none" | "unknown";
export type Pay = "" | "transfer" | "card" | "staged" | "cash";
export type Seen = "" | "yes" | "no" | "na";
export type Include = "materials" | "labour" | "waste" | "makingGood" | "certificates";

export interface Quote {
  name: string; kind: Kind; price: string; vat: Vat; deposit: string; includes: Include[];
  guarantee: string; start: string; days: string; pay: Pay; insurance: Seen; quals: Seen;
}

export const MAX_QUOTES = 4;
export const MAX_DEPOSIT_PCT = 25;
/** A price below this share of the other quotes' average is flagged. */
export const LOWBALL_SHARE = 0.7;

export const blankQuote = (): Quote => ({ name: "", kind: "", price: "", vat: "", deposit: "", includes: [], guarantee: "", start: "", days: "", pay: "", insurance: "", quals: "" });

export const KINDS: [Kind, string][] = [["quote", "Written fixed price"], ["estimate", "Estimate"], ["dayrate", "Day rate"], ["verbal", "Verbal only"]];
export const VATS: [Vat, string][] = [["included", "VAT included"], ["extra", "Plus VAT"], ["none", "No VAT (not registered)"], ["unknown", "Not stated"]];
export const PAYS: [Pay, string][] = [["transfer", "Bank transfer"], ["card", "Card"], ["staged", "Stage payments"], ["cash", "Cash only"]];
export const INCLUDES: [Include, string][] = [["materials", "Materials"], ["labour", "Labour"], ["waste", "Rubbish removal"], ["makingGood", "Making good (filling, tidying)"], ["certificates", "Certificates or sign-off"]];
export const SEEN: [Seen, string][] = [["yes", "Yes, seen it"], ["no", "Not yet"], ["na", "Not needed"]];

/** Parse money; empty or invalid is null (unlike 0, which is a real "no deposit"). */
export const money = (s: string): number | null => {
  const n = Number.parseFloat(s.replace(/[£,\s]/g, ""));
  return Number.isFinite(n) && n >= 0 ? n : null;
};
export const gbpShort = (n: number) => n.toLocaleString("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: n % 1 ? 2 : 0 });
export const labelOf = <T extends string>(list: [T, string][], v: T) => list.find(([k]) => k === v)?.[1] ?? "";

export interface Assessment { total: number | null; totalNote: string; depositPct: number | null; warns: string[]; goods: string[] }

export function assessQuote(q: Quote): Assessment {
  const price = money(q.price), deposit = money(q.deposit);
  const total = price === null ? null : q.vat === "extra" ? price * (1 + VAT_RATE) : q.vat === "included" || q.vat === "none" ? price : null;
  const totalNote = price === null ? "" : total === null ? `${gbpShort(price)}, VAT unclear` : q.vat === "extra" ? `${gbpShort(price)} + 20% VAT` : "";
  const base = total ?? price;
  const depositPct = deposit !== null && base ? (deposit / base) * 100 : null;
  const warns: string[] = [], goods: string[] = [];

  if (q.kind === "verbal") warns.push("It isn’t in writing. Ask for a written quote: a trade who won’t write one down could be unreliable.");
  if (q.kind === "estimate") warns.push("An estimate is a best guess, so the final bill can change. Ask for a fixed-price quote.");
  if (q.kind === "dayrate") warns.push("Day rate: ask them to write down how many days it will take and how many hours count as a day.");
  if (q.kind === "quote") goods.push("Written fixed-price quote");
  if (price !== null && (q.vat === "unknown" || q.vat === "")) warns.push("Ask whether VAT is included, so you compare like for like.");
  if (depositPct !== null && depositPct > MAX_DEPOSIT_PCT) warns.push(`The deposit is ${Math.round(depositPct)}% of the price. Citizens Advice suggests agreeing to no more than 25%, and paying in stages where you can.`);
  if (q.pay === "cash") warns.push("Cash only. Ask to pay by bank transfer or card so you have a record of what you paid.");
  if (q.pay === "staged") goods.push("Pay in stages as the work is done");
  if (q.pay === "card") goods.push("Card payment accepted");
  if (q.insurance === "no") warns.push("Ask to see their public liability insurance before you say yes.");
  if (q.insurance === "yes") goods.push("Insurance seen");
  if (q.quals === "no") warns.push("Check they hold the qualifications the job needs, such as Gas Safe for gas work or Part P for electrics.");
  if (q.quals === "yes") goods.push("Qualifications checked");
  if (q.kind) {
    const missing = INCLUDES.filter(([k]) => (k === "materials" || k === "waste") && !q.includes.includes(k)).map(([, l]) => l.toLowerCase());
    if (missing.length) warns.push(`Check whether ${missing.join(" and ")} ${missing.length > 1 ? "are" : "is"} included, or you may pay extra later.`);
    const months = money(q.guarantee);
    if (!months) warns.push("No guarantee mentioned. Ask what happens if something goes wrong after the job.");
    else goods.push(`${months}-month guarantee`);
  }
  return { total, totalNote, depositPct, warns, goods };
}

/** True when quote i's total is far below the average of the other priced quotes (it may cover less work). */
export function isLowball(results: Assessment[], i: number): boolean {
  const mine = results[i]?.total;
  const others = results.filter((r, k) => k !== i && r.total !== null).map((r) => r.total!);
  if (mine === null || mine === undefined || others.length === 0) return false;
  return mine < LOWBALL_SHARE * (others.reduce((a, b) => a + b, 0) / others.length);
}

/** Index of the cheapest priced quote among `indexes`, or -1 if fewer than two are priced. */
export function cheapestIndex(results: Assessment[], indexes: number[]): number {
  const priced = indexes.filter((i) => results[i]?.total !== null && results[i]?.total !== undefined);
  return priced.length > 1 ? priced.reduce((a, b) => (results[b]!.total! < results[a]!.total! ? b : a)) : -1;
}
