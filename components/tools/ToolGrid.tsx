import { ToolCard } from "@/components/tools/ToolCard";
import type { AiTool } from "@/types";
import { SearchX } from "lucide-react";

interface ToolGridProps {
  tools: AiTool[];
}

export function ToolGrid({ tools }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border rounded-xl bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
          <SearchX className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-1">No AI Tools Found</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Try adjusting your search keywords, category, or status filter to find what you are looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tools.map((tool) => (
        <ToolCard key={tool.id} tool={tool} />
      ))}
    </div>
  );
}
