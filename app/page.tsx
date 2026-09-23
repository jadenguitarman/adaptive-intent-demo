import { DemoClient } from "./demo-client";
import { queries } from "@/lib/fixtures";

type PageProps = { searchParams: Promise<{ query?: string }> };

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const initialQuery = queries.some((query) => query.key === params.query) ? params.query! : queries[0].key;

  return <main className="viewport-root"><DemoClient initialQueryKey={initialQuery} /></main>;
}
