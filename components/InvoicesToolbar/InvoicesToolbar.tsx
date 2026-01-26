"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import styles from "./InvoicesToolbar.module.css";
import {
  SelectStatusOption,
  SelectSortOptions,
  SelectPageOptions,
} from "@/lib/constants";
import { ToolbarStatus } from "./ToolbarStatus";
import { ToolbarSearch } from "./ToolbarSearch";
import { ToolbarMinTotal, ToolbarMaxTotal } from "./ToolbarMinMaxTotal";
import { ToolbarSort, ToolbarSortButton } from "./ToolbarSort";
import { ToolbarPageSize } from "./ToolbarPageSize";
import { ToolbarClearFilters } from "./ToolbarClearFilters";
import { useInvoiceActions } from "@/lib/hooks/useInvoiceActions";

interface InvoiceToolbarProps {
  statusValue: string;
  statusOptions: SelectStatusOption[];
  defaultSort: string;
  sortOptions: SelectSortOptions[];
  defaultPage: string;
  pageOptions: SelectPageOptions[];
}

export const InvoicesToolbar = ({
  statusValue,
  statusOptions,
  sortOptions,
  defaultSort,
  pageOptions,
  defaultPage,
}: InvoiceToolbarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const { clearFilters } = useInvoiceActions();

  const [qValue, setQValue] = useState(() => sp.get("q") ?? "");
  const [minValue, setMinValue] = useState(() => sp.get("minTotal") ?? "");
  const [maxValue, setMaxValue] = useState(() => sp.get("maxTotal") ?? "");

  const debouncedQ = useDebouncedValue(qValue, 300);

  const setParams = (next: Record<string, string | null>, resetPage = true) => {
    const params = new URLSearchParams(sp.toString());
    // k = key, v = value
    for (const [k, v] of Object.entries(next)) {
      if (v === null || v === "") params.delete(k);
      else params.set(k, v);
    }

    if (resetPage) params.set("page", "1");

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  // Status
  const onStatusChange = (val: string) => {
    setParams({ status: val === "All" ? null : val }, true);
  };

  // Sort
  const onSortChange = (val: string) => {
    setParams({ sort: val }, true);
  };

  // Toggle dir
  const onToggleDir = () => {
    const current = sp.get("dir") ?? "desc";
    setParams({ dir: current === "asc" ? "desc" : "asc" }, true);
  };

  // Pagesize
  const onPageSizeChange = (val: string) => {
    setParams({ pageSize: val }, true);
  };

  // Clear filters
  const onClearFilters = () => {
    clearFilters(); // clears URL params (via hook)
    setQValue(""); // clears controlled inputs
    setMinValue("");
    setMaxValue("");
  };

  const [didMount, setDidMount] = useState(false);
  useEffect(() => setDidMount(true), []);
  useEffect(() => {
    if (!didMount) return;
    setParams({ q: debouncedQ.trim() || null }, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQ, didMount]);

  useEffect(() => {
    if (!didMount) return;
    setParams({ minTotal: minValue || null }, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minValue, didMount]);

  useEffect(() => {
    if (!didMount) return;
    setParams({ maxTotal: maxValue || null }, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maxValue, didMount]);

  return (
    <div className={styles.toolbar_wrapper}>
      <div className={styles.toolbar_left}>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Search</p>
          <ToolbarSearch value={qValue} onChange={setQValue} />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Status</p>
          <ToolbarStatus
            value={statusValue}
            options={statusOptions}
            onChange={onStatusChange}
          />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Min total</p>
          <ToolbarMinTotal value={minValue} onChange={setMinValue} />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Max total</p>
          <ToolbarMaxTotal value={maxValue} onChange={setMaxValue} />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Sort</p>
          <ToolbarSort
            value={defaultSort}
            options={sortOptions}
            onChange={onSortChange}
          />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <div className={styles.nolabel}></div>
          <ToolbarSortButton onClick={onToggleDir} />
        </div>
      </div>
      <div className={styles.toolbar_right}>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Page size</p>
          <ToolbarPageSize
            value={defaultPage}
            options={pageOptions}
            onChange={onPageSizeChange}
          />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <div className={styles.nolabel}></div>
          <ToolbarClearFilters onClick={onClearFilters} />
        </div>
      </div>
    </div>
  );
};
