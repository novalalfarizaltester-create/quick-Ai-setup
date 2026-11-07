import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink, Cpu } from "lucide-react";
import type { AiTool } from "@/types";

interface ToolCardProps {
  tool: AiTool;
}

export function ToolCard({ tool }: ToolCardProps) {
  const isBeta = tool.status === "BETA";

  return (
    <Card className="flex flex-col h-full hover:border-primary/50 transition-all duration-200 hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold">{tool.name}</CardTitle>
              {tool.category && (
                <span className="text-xs text-muted-foreground">{tool.category}</span>
              )}
            </div>
          </div>
          <Badge variant={isBeta ? "secondary" : "default"}>
            {tool.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {tool.description || "No description provided."}
        </p>
      </CardContent>

      <CardFooter className="pt-0 flex items-center justify-between border-t border-border/50 pt-3">
        {tool.website_url ? (
          <a
            href={tool.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <span>Website</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <span />
        )}

        <Link
          href={`/tools/${tool.slug}`}
          className="inline-flex items-center text-xs font-semibold text-primary hover:underline gap-1"
        >
          <span>View Guide</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardFooter>
    </Card>
  );
}
