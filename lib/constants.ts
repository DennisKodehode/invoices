export type SelectStatusOption = { value: string; label: string };

export const STATUS_OPTIONS: SelectStatusOption[] = [
  { value: "all", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "overdue", label: "Overdue" },
  { value: "void", label:"Void"}
];

export type SelectSortOptions = { value: string; label: string};

export const SORT_OPTIONS: SelectSortOptions[] = [
  { value: "createdAt", label: "Created" },
  { value: "total", label: "Total" }
]

