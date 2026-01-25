export function clearInvoiceFiltersParams(sp: URLSearchParams) {
  const next = new URLSearchParams(sp);
  next.delete("q");
  next.delete("status");
  next.delete("minTotal");
  next.delete("maxTotal");
  next.delete("page");
  return next;
}