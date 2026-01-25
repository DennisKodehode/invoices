import { MOCK_INVOICES } from "@/lib/mock/invoices";
import styles from "./page.module.css";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { InvoicesToolbar } from "@/components/InvoicesToolbar/InvoicesToolbar";
import { STATUS_OPTIONS, SORT_OPTIONS, PAGE_OPTIONS} from "@/lib/constants";
import { InvoiceTable } from "@/components/InvoiceTable/InvoiceTable";
import { InvoiceTableLoading } from "@/components/InvoiceTable/InvoiceTableLoading";
import { InvoiceTableError } from "@/components/InvoiceTable/InvoiceTableError";
import { InvoiceTableNoData } from "@/components/InvoiceTable/InvoiceTableNoData";
import { InvoiceTableNoResult } from "@/components/InvoiceTable/InvoiceTableNoResult";

type PageProps = {
  searchParams?: Promise<{
    debug?: "empty" | "loading" | "error";
    page?: string;

    sort?: "createdAt" | "total";
    dir?: "asc" | "desc";

    // Spec keys:
    pageSize?: "10" | "25";
    minTotal?: string;
    maxTotal?: string;

    // Keep old keys temporarily (optional but helpful):
    size?: "10" | "25";
    min?: string;
    max?: string;

    status?: string;
    q?: string;
  }>;
};



export default async function InvoicesPage({ searchParams }: PageProps) {
  const sp = (await searchParams) ?? {};
  const debug = sp.debug;

  if (debug === "error") throw new Error("Debug error");


  const invoices = debug === "empty" ? [] : MOCK_INVOICES;


  
  //      PAGESIZE
  const rawPageSize = sp.pageSize ?? sp.size ?? "10";
  const pageSize = rawPageSize === "25" ? 25 : 10;

  
  //       MIN/MAX
  const minRaw = sp.minTotal ?? sp.min;
  const maxRaw = sp.maxTotal ?? sp.max;
  const minTotal = minRaw ? Number(minRaw) : undefined;
  const maxTotal = maxRaw ? Number(maxRaw) : undefined;


  //     SEARCH
  const q = (sp.q ?? "").trim();

//      DEFAULT VALUES
  const status = sp.status ?? "all";
  const defaultSort = sp.sort ?? "createdAt"
  const defaultPageSize = rawPageSize;

  const safeMin = Number.isFinite(minTotal as number) ? (minTotal as number) : undefined;
  const safeMax = Number.isFinite(maxTotal as number) ? (maxTotal as number) : undefined;

  const parsedPage = Number.parseInt(sp.page ?? "1", 10);
  const safePage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const sortKey = sp.sort === "total" ? "total" : "createdAt";
  const sortDir = sp.dir === "asc" ? "asc" : "desc";

  const filtered = invoices.filter((inv) => {
  // status
  if (status !== "all" && inv.status !== status) return false;

  // search
  if (q) {
    const hay = `${inv.number} ${inv.customer.name} ${inv.customer.email}`.toLowerCase();
    if (!hay.includes(q.toLowerCase())) return false;
  }

  // min/max total
  if (safeMin !== undefined && inv.amounts.total < safeMin) return false;
  if (safeMax !== undefined && inv.amounts.total > safeMax) return false;

  return true;
});

const sorted = [...filtered].sort((a, b) => {
  let cmp = 0;
  if (sortKey === "createdAt") cmp = a.createdAt.localeCompare(b.createdAt);
  else cmp = a.amounts.total - b.amounts.total;
  return sortDir === "asc" ? cmp : -cmp;
});

  const totalCount = sorted.length;
  const totalCountStr = totalCount.toString();
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const page = Math.min(safePage, totalPages);

  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const pageItems = sorted.slice(start, end);

  function hrefWith(
  overrides: Partial<{
    page: number;
    sort: "createdAt" | "total";
    dir: "asc" | "desc";
    pageSize: 10 | 25;
    status: string;
    q: string;
    minTotal: string;
    maxTotal: string;
  }>,
) {
  const next = new URLSearchParams();

  const nextPage = Math.max(1, overrides.page ?? page);
  const nextSort = overrides.sort ?? sortKey;
  const nextDir = overrides.dir ?? sortDir;
  const nextPageSize = overrides.pageSize ?? pageSize;

  const nextStatus = overrides.status ?? status;
  const nextQ = overrides.q ?? q;

  const nextMinTotal = overrides.minTotal ?? (sp.minTotal ?? sp.min ?? "");
  const nextMaxTotal = overrides.maxTotal ?? (sp.maxTotal ?? sp.max ?? "");

  next.set("page", String(nextPage));
  next.set("sort", nextSort);
  next.set("dir", nextDir);
  next.set("pageSize", String(nextPageSize));

  if (nextStatus && nextStatus !== "all") next.set("status", nextStatus);
  if (nextQ) next.set("q", nextQ);
  if (nextMinTotal) next.set("minTotal", nextMinTotal);
  if (nextMaxTotal) next.set("maxTotal", nextMaxTotal);

  const qs = next.toString();
  return qs ? `/?${qs}` : "/";
}

  return (
    <main className={styles.page}>
      <PageHeader title="Invoices" subtitle={`${totalCountStr} invoices`} />
      <InvoicesToolbar
      statusValue={status}
      statusOptions={STATUS_OPTIONS}
      defaultSort={defaultSort}
      sortOptions={SORT_OPTIONS}
      defaultPage={defaultPageSize}
      pageOptions={PAGE_OPTIONS}
      />
       
       {debug === "loading" ? (
      <InvoiceTableLoading />
    ) : invoices.length === 0 ? (
      <InvoiceTableNoData />
    ) : filtered.length === 0 ? (
      <InvoiceTableNoResult />
    ) : (
      <InvoiceTable invoices={pageItems} />
    )}
    </main>
  );
}
