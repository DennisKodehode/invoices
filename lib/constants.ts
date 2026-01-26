export type SelectStatusOption = { value: string; label: string };

export const STATUS_OPTIONS: SelectStatusOption[] = [
  { value: "All", label: "All" },
  { value: "Paid", label: "Paid" },
  { value: "Pending", label: "Pending" },
  { value: "Overdue", label: "Overdue" },
  { value: "Void", label: "Void" },
];

export type SelectSortOptions = { value: string; label: string };

export const SORT_OPTIONS: SelectSortOptions[] = [
  { value: "createdAt", label: "Created" },
  { value: "total", label: "Total" },
];

export type SelectPageOptions = { value: "10" | "25"; label: string };

export const PAGE_OPTIONS: SelectPageOptions[] = [
  { value: "10", label: "10" },
  { value: "25", label: "25" },
];
