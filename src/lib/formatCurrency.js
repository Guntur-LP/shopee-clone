const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatCurrency(amount) {
  const numeric = Number(amount);
  if (Number.isNaN(numeric) || !Number.isFinite(numeric)) {
    return idrFormatter.format(0);
  }
  return idrFormatter.format(numeric);
}
