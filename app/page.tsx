import InvoicesClient from "@/components/InvoicesClient/InvoicesClient";
import { MOCK_INVOICES } from "@/lib/mock/invoices";

type SearchParamsType = {
  debug?: "empty" | "loading" | "error";
  page?: string;

  sort?: "createdAt" | "total";
  dir?: "asc" | "desc";

  pageSize?: "10" | "25";
  minTotal?: string;
  maxTotal?: string;

  //-- old keys
  size?: "10" | "25";
  min?: string;
  max?: string;

  status?: string;
  q?: string;
};

type PageProps = {
  searchParams: Promise<SearchParamsType>;
};

export default async function InvoicesPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  return <InvoicesClient searchParams={resolvedParams ?? {}} invoices={MOCK_INVOICES} />;
}