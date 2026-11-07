"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { updateGuideProgress } from "@/app/actions/progress";
import { CheckCircle2, Circle, Loader2, LogIn } from "lucide-react";
import type { ProgressEnum } from "@/types";

interface GuideCompletionToggleProps {
  guideId: string;
  initialStatus: ProgressEnum;
  isAuthenticated: boolean;
}

export function GuideCompletionToggle({
  guideId,
  initialStatus,
  isAuthenticated,
}: GuideCompletionToggleProps) {
  const router = useRouter();
  const [status, setStatus] = React.useState<ProgressEnum>(initialStatus);
  const [isLoading, setIsLoading] = React.useState(false);

  const isCompleted = status === "COMPLETED";

  const toggleCompletion = async () => {
    if (!isAuthenticated) {
      router.push(`/login?redirectTo=/tools`);
      return;
    }

    const previousStatus = status;
    const nextStatus: ProgressEnum = isCompleted ? "IN_PROGRESS" : "COMPLETED";

    // Optimistic update
    setStatus(nextStatus);
    setIsLoading(true);

    try {
      const res = await updateGuideProgress({
        guideId,
        status: nextStatus,
      });

      if (!res.success) {
        // Rollback
        setStatus(previousStatus);
      }
    } catch (err) {
      setStatus(previousStatus);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => router.push(`/login?redirectTo=/tools`)}
        className="gap-2 text-xs"
      >
        <LogIn className="h-3.5 w-3.5" />
        <span>Sign in to track progress</span>
      </Button>
    );
  }

  return (
    <Button
      variant={isCompleted ? "default" : "outline"}
      size="sm"
      onClick={toggleCompletion}
      disabled={isLoading}
      className={`gap-2 text-xs transition-all ${
        isCompleted
          ? "bg-emerald-600 hover:bg-emerald-700 text-white"
          : "hover:bg-muted"
      }`}
    >
      {isLoading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : isCompleted ? (
        <CheckCircle2 className="h-3.5 w-3.5" />
      ) : (
        <Circle className="h-3.5 w-3.5 text-muted-foreground" />
      )}
      <span>{isCompleted ? "Completed" : "Mark as Complete"}</span>
    </Button>
  );
}
