import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, PlayCircle, BookOpen, ArrowRight, Compass } from "lucide-react";
import type { UserProgressDashboardPayload } from "@/types";

interface ProgressOverviewProps {
  data: UserProgressDashboardPayload;
  userName?: string | null;
}

export function ProgressOverview({ data, userName }: ProgressOverviewProps) {
  const totalStarted = data.completedCount + data.inProgressCount;

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Welcome back{userName ? `, ${userName}` : ""}!
        </h1>
        <p className="text-muted-foreground text-sm">
          Track your hands-on setup progress, completed guides, and active learning paths.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Guides Started
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStarted}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Active learning journey
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed Guides
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{data.completedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Fully mastered setups
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Progress
            </CardTitle>
            <PlayCircle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{data.inProgressCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Ongoing installations
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Guides List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">Recent Activity</h2>
          <Button asChild variant="ghost" size="sm" className="gap-1.5 text-xs">
            <Link href="/tools">
              <Compass className="h-4 w-4" />
              <span>Browse Catalog</span>
            </Link>
          </Button>
        </div>

        {data.recentGuides.length === 0 ? (
          <Card className="p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
              <Compass className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-1">No Guides Started Yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-6">
              Explore our verified AI tools catalog to find your first setup tutorial.
            </p>
            <Button asChild>
              <Link href="/tools">Explore AI Tools</Link>
            </Button>
          </Card>
        ) : (
          <div className="space-y-3">
            {data.recentGuides.map((item) => {
              const isDone = item.status === "COMPLETED";
              return (
                <div
                  key={item.guideId}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border bg-card hover:border-primary/40 transition-colors gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{item.toolName}</span>
                      <Badge variant={isDone ? "success" : "secondary"}>
                        {isDone ? "Completed" : "In Progress"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {item.guideTitle}
                    </p>
                  </div>

                  <Button asChild variant="outline" size="sm" className="gap-1 self-start sm:self-auto shrink-0">
                    <Link href={`/tools/${item.toolSlug}`}>
                      <span>Resume Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
