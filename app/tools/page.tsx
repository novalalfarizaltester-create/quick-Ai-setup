import { Suspense } from "react";
import { getTools } from "@/lib/data/tools";
import { ToolGrid } from "@/components/tools/ToolGrid";
import { ToolFilters } from "@/components/tools/ToolFilters";
import { Skeleton } from "@/components/ui/skeleton";
import type { StatusEnum } from "@/types";

interface ToolsPageProps {
  searchParams: {
    search?: string;
    category?: string;
    status?: string;
    page?: string;
  };
}

export const revalidate = 0; // Dynamic data

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const statusParam = searchParams.status;
  const validStatus = statusParam === "STABLE" || statusParam === "BETA" ? (statusParam as StatusEnum) : undefined;
  const pageParam = parseInt(searchParams.page || "1", 10) || 1;

  const res = await getTools({
    search: searchParams.search,
    category: searchParams.category,
    status: validStatus,
    page: pageParam,
    limit: 18,
  });

  const tools = res.success && res.data ? res.data.tools : [];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          AI Tools Catalog
        </h1>
        <p className="text-muted-foreground text-base max-w-2xl">
          Discover verified open-source models, runtimes, and development environments. Choose a tool to start an interactive step-by-step setup guide.
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-24 w-full mb-8" />}>
        <ToolFilters />
      </Suspense>

      <ToolGrid tools={tools} />
    </div>
  );
}
