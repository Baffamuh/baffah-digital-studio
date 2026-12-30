/** A bare amount such as "150000" is shown as Naira; any other wording is kept as typed. */
export function formatPrice(input: string): string {
  const text = input.trim();
  const amount = /^(?:₦|NGN|N)?\s*(\d[\d,]*)$/i.exec(text)?.[1];
  if (!amount) return text;
  return `₦${Number(amount.replace(/,/g, "")).toLocaleString("en-NG")}`;
}
