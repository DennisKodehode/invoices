import { MOCK_INVOICES } from "@/lib/mock/invoices";
import Link from "next/link";

type PageProps = {
  searchParams?: Promise<{
    page?: string;
    sort?: "createdAt" | "total";
    dir?: "asc" | "desc";
    size?: "10" | "25";
  }>;
};

export default async function InvoicesPage({ searchParams }: PageProps) {
  const sp = (await searchParams) ?? {};
  const pageSize = sp.size === "25" ? 25 : 10;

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
  }>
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
    <main style={{ padding: 24, display: "grid", gap: 12 }}>
      <h1>Invoices</h1>

      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
  <span>Sort:</span>

  <Link
    href={hrefWith({ page: 1, sort: "createdAt" })}
    style={{ fontWeight: sortKey === "createdAt" ? 700 : 400 }}
  >
    createdAt
  </Link>

  <Link
    href={hrefWith({ page: 1, sort: "total" })}
    style={{ fontWeight: sortKey === "total" ? 700 : 400 }}
  >
    total
  </Link>

  <Link href={hrefWith({ page: 1, dir: sortDir === "asc" ? "desc" : "asc" })}>
    {sortDir === "asc" ? "asc" : "desc"}
  </Link>

  <span style={{ marginLeft: 12 }}>Page size:</span>

  <Link
    href={hrefWith({ page: 1, size: 10 })}
    style={{ fontWeight: pageSize === 10 ? 700 : 400 }}
  >
    10
  </Link>

  <Link
    href={hrefWith({ page: 1, size: 25 })}
    style={{ fontWeight: pageSize === 25 ? 700 : 400 }}
  >
    25
  </Link>
</div>

      <p>
        Total: {totalCount} — Page {page} of {totalPages}
      </p>

      <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {page > 1 ? (
          <Link href={hrefWith({ page: page - 1 })}>Prev</Link>
        ) : (
          <span>Prev</span>
        )}
        <span>
          Page {page} of {totalPages}
        </span>
        {page < totalPages ? (
          <Link href={hrefWith({ page: page + 1 })}>Next</Link>
        ) : (
          <span>Next</span>
        )}
      </nav>

      <ul style={{ display: "grid", gap: 8 }}>
        {pageItems.map((inv) => (
          <li key={inv.id}>
            <strong>{inv.number}</strong> — {inv.customer.name} — {inv.status} —{" "}
            {inv.amounts.total} {inv.currency}
          </li>
        ))}
      </ul>
    </main>
  );
}
