import { MOCK_INVOICES } from "@/lib/mock/invoices";
import Link from "next/link";
import styles from "./page.module.css";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { InvoicesToolbar } from "@/components/InvoicesToolbar/InvoicesToolbar";
import { STATUS_OPTIONS, SORT_OPTIONS } from "@/lib/constants";

type PageProps = {
  searchParams?: Promise<{
    page?: string;
    sort?: "createdAt" | "total";
    dir?: "asc" | "desc";
    size?: "10" | "25";
    status?: string;
  }>;
};



export default async function InvoicesPage({ searchParams }: PageProps) {
  const sp = (await searchParams) ?? {};
  const pageSize = sp.size === "25" ? 25 : 10;

  const status = sp.status ?? "all";
  const defaultSort = sp.sort ?? "createdAt"

  const parsedPage = Number.parseInt(sp.page ?? "1", 10);
  const safePage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const sortKey = sp.sort === "total" ? "total" : "createdAt";
  const sortDir = sp.dir === "asc" ? "asc" : "desc";

  const sorted = [...MOCK_INVOICES].sort((a, b) => {
    let cmp = 0;
    if (sortKey === "createdAt") {
      // ISO is sortable
      cmp = a.createdAt.localeCompare(b.createdAt);
    } else {
      cmp = a.amounts.total - b.amounts.total;
    }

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
      size: 10 | 25;
    }>,
  ) {
    const nextPage = Math.max(1, overrides.page ?? page);

    const qs = new URLSearchParams({
      page: String(nextPage),

      sort: overrides.sort ?? sortKey,
      dir: overrides.dir ?? sortDir,
      size: String(overrides.size ?? pageSize),
    });

    return `/invoices?${qs.toString()}`;
  }

  return (
    <main className={styles.page}>
      <PageHeader title="Invoices" subtitle={`${totalCountStr} invoices`} />
      <InvoicesToolbar
      statusValue={status}
      statusOptions={STATUS_OPTIONS}
      defaultSort={defaultSort}
      sortOptions={SORT_OPTIONS}
       />
    </main>
  );
}
