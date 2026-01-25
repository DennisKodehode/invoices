"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { clearInvoiceFiltersParams } from "@/lib/invoicesQuery";

export function useInvoiceActions() {
  const router = useRouter();
  const sp = useSearchParams();
  const pathname = usePathname();

  function replaceParams(next: URLSearchParams) {
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  }

  function clearFilters() {
    const next = clearInvoiceFiltersParams(new URLSearchParams(sp.toString()));
    replaceParams(next);
  }

  function retry() {
    router.refresh();
  }

  return { clearFilters, retry, replaceParams };
}