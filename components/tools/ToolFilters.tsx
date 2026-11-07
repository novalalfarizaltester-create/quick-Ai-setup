"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, RotateCcw } from "lucide-react";

const CATEGORIES = [
  "ALL",
  "LLM Inference",
  "LLM Serving",
  "AI Development",
  "AI Framework",
  "Generative Media",
];

const STATUSES = ["ALL", "STABLE", "BETA"] as const;

export function ToolFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSearch = searchParams.get("search") || "";
  const currentCategory = searchParams.get("category") || "ALL";
  const currentStatus = searchParams.get("status") || "ALL";

  const [searchTerm, setSearchTerm] = React.useState(currentSearch);

  // Synchronize state if URL query changes
  React.useEffect(() => {
    setSearchTerm(currentSearch);
  }, [currentSearch]);

  const updateFilters = React.useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (!value || value === "ALL") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });

      // Reset to page 1 on filter update
      params.delete("page");

      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname);
    },
    [router, pathname, searchParams]
  );

  // Debounced search
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm !== currentSearch) {
        updateFilters({ search: searchTerm.trim() || null });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, currentSearch, updateFilters]);

  const hasActiveFilters = currentSearch || currentCategory !== "ALL" || currentStatus !== "ALL";

  const handleReset = () => {
    setSearchTerm("");
    router.push(pathname);
  };

  return (
    <div className="space-y-4 mb-8">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search AI tools by name, description, framework..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="default"
            onClick={handleReset}
            className="gap-2 shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-muted-foreground mr-1">Category:</span>
          {CATEGORIES.map((cat) => {
            const active = (currentCategory === cat) || (cat === "ALL" && currentCategory === "ALL");
            return (
              <button
                key={cat}
                type="button"
                onClick={() => updateFilters({ category: cat === "ALL" ? null : cat })}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-muted-foreground mr-1">Status:</span>
          {STATUSES.map((st) => {
            const active = (currentStatus === st) || (st === "ALL" && currentStatus === "ALL");
            return (
              <button
                key={st}
                type="button"
                onClick={() => updateFilters({ status: st === "ALL" ? null : st })}
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
