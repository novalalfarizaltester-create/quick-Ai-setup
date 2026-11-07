import { notFound } from "next/navigation";
import Link from "next/link";
import { getToolBySlug } from "@/lib/data/guides";
import { createClient } from "@/lib/supabase/server";
import { GuideViewer } from "@/components/guides/GuideViewer";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Gauge, ExternalLink, Cpu } from "lucide-react";
import type { Metadata } from "next";
import type { ProgressEnum } from "@/types";

interface GuidePageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 0;

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const res = await getToolBySlug(params.slug);
  if (!res.success || !res.data) {
    return {
      title: "Tool Not Found - Quick-Setup AI",
    };
  }

  const { tool, guide } = res.data;
  return {
    title: `${tool.name} Setup Guide - Quick-Setup AI`,
    description: guide?.summary || tool.description || `Step-by-step setup guide for ${tool.name}`,
  };
}

export default async function ToolGuidePage({ params }: GuidePageProps) {
  const { slug } = params;
  const res = await getToolBySlug(slug);

  if (!res.success || !res.data || !res.data.tool) {
    notFound();
  }

  const { tool, guide } = res.data;

  // Check authenticated user and progress
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let userProgressStatus: ProgressEnum = "NOT_STARTED";

  if (user && guide) {
    const { data: progress } = await supabase
      .from("user_progress")
      .select("status")
      .eq("user_id", user.id)
      .eq("guide_id", guide.id)
      .maybeSingle();

    if (progress?.status) {
      userProgressStatus = progress.status as ProgressEnum;
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
      {/* Back to Catalog */}
      <div className="mb-6">
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Tools Catalog</span>
        </Link>
      </div>

      {/* Guide Header Banner */}
      <div className="mb-8 space-y-4 border-b pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold shadow-sm">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {tool.name}
                </h1>
                <Badge variant={tool.status === "BETA" ? "secondary" : "default"}>
                  {tool.status}
                </Badge>
              </div>
              {tool.category && (
                <p className="text-xs font-medium text-muted-foreground">{tool.category}</p>
              )}
            </div>
          </div>

          {tool.website_url && (
            <a
              href={tool.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors border rounded-md px-3 py-1.5 bg-background shadow-sm"
            >
              <span>Official Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {guide && (
          <div className="space-y-3 pt-2">
            <h2 className="text-xl font-bold">{guide.title}</h2>
            {guide.summary && (
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {guide.summary}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground pt-1">
              {guide.difficulty_level && (
                <div className="flex items-center gap-1">
                  <Gauge className="h-4 w-4 text-primary" />
                  <span>Difficulty: {guide.difficulty_level}</span>
                </div>
              )}

              {guide.estimated_time && (
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Est. Time: ~{guide.estimated_time} minutes</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Guide Content or Empty State */}
      {guide ? (
        <GuideViewer
          tool={tool}
          guide={guide}
          initialProgressStatus={userProgressStatus}
          isAuthenticated={!!user}
        />
      ) : (
        <div className="rounded-xl border p-12 text-center bg-card">
          <p className="text-muted-foreground text-sm">
            A guide is currently being authored for {tool.name}. Please check back shortly!
          </p>
        </div>
      )}
    </div>
  );
}
