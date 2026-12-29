/** An amount in euros, written the way the language does it. Whole amounts get no cents. */
export function euro(amount: number, locale: string) {
  return new Intl.NumberFormat(locale.replace("_", "-"), {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
