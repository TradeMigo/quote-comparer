/** Shared money helpers. All amounts are UK pounds. */

/** Parse what someone typed ("£1,250", "1250.50") into a positive number, or 0. */
export const num = (s: string): number => {
  const n = Number.parseFloat(s.replace(/[£,\s]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** Format pounds as GBP, e.g. £1,250.00. */
export const gbp = (n: number, dp = 2): string =>
  n.toLocaleString("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: dp, maximumFractionDigits: dp });

/** Round to the nearest penny. */
export const round2 = (n: number): number => Math.round(n * 100) / 100;

/** The standard UK VAT rate. Reduced and zero rates are not handled by these tools. */
export const VAT_RATE = 0.2;
