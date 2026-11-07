"use client";

import * as React from "react";
import { StepCard } from "@/components/guides/StepCard";
import { Button } from "@/components/ui/button";
import { GuideCompletionToggle } from "@/components/guides/GuideCompletionToggle";
import { CheatSheetModal } from "@/components/guides/CheatSheetModal";
import { ChevronLeft, ChevronRight, CheckCircle2, ListFilter, Layers } from "lucide-react";
import type { AiTool, Guide, GuideStep, ProgressEnum } from "@/types";

interface GuideViewerProps {
  tool: AiTool;
  guide: Guide & { steps: GuideStep[] };
  initialProgressStatus: ProgressEnum;
  isAuthenticated: boolean;
}

export function GuideViewer({
  tool,
  guide,
  initialProgressStatus,
  isAuthenticated,
}: GuideViewerProps) {
  const [activeStepIndex, setActiveStepIndex] = React.useState(0);
  const [viewMode, setViewMode] = React.useState<"stepper" | "all">("stepper");

  const steps = guide.steps || [];
  const totalSteps = steps.length;
  const currentStep = steps[activeStepIndex];

  const progressPercentage = totalSteps > 0
    ? Math.round(((activeStepIndex + 1) / totalSteps) * 100)
    : 0;

  const handleNext = () => {
    if (activeStepIndex < totalSteps - 1) {
      setActiveStepIndex((prev) => prev + 1);
      window.scrollTo({ top: 200, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (activeStepIndex > 0) {
      setActiveStepIndex((prev) => prev - 1);
      window.scrollTo({ top: 200, behavior: "smooth" });
    }
  };

  if (totalSteps === 0) {
    return (
      <div className="rounded-xl border p-12 text-center bg-card">
        <p className="text-muted-foreground text-sm">
          No steps have been added to this guide yet. Check back soon!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Controls: Mode Switcher, Cheat Sheet & Progress Completion */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "stepper" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setViewMode("stepper")}
            className="gap-1.5 text-xs"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Interactive Stepper</span>
          </Button>
          <Button
            variant={viewMode === "all" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setViewMode("all")}
            className="gap-1.5 text-xs"
          >
            <ListFilter className="h-3.5 w-3.5" />
            <span>View All Steps</span>
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <CheatSheetModal
            toolName={tool.name}
            guideTitle={guide.title}
            steps={steps}
          />
          <GuideCompletionToggle
            guideId={guide.id}
            initialStatus={initialProgressStatus}
            isAuthenticated={isAuthenticated}
          />
        </div>
      </div>

      {viewMode === "stepper" ? (
        <div className="space-y-6">
          {/* Visual Step Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold text-muted-foreground">
              <span>Step {activeStepIndex + 1} of {totalSteps}: {currentStep?.title}</span>
              <span>{progressPercentage}% Completed</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-primary transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            {/* Clickable Step Pills */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {steps.map((s, idx) => (
                <button
                  key={s.id || idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`h-7 px-3 rounded-full text-xs font-medium transition-all ${
                    idx === activeStepIndex
                      ? "bg-primary text-primary-foreground shadow"
                      : idx < activeStepIndex
                      ? "bg-muted text-foreground border border-border"
                      : "bg-muted/50 text-muted-foreground"
                  }`}
                >
                  Step {s.step_number}
                </button>
              ))}
            </div>
          </div>

          {/* Active Step Content */}
          {currentStep && (
            <StepCard
              step={currentStep}
              isActive={true}
              totalSteps={totalSteps}
            />
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-4">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={activeStepIndex === 0}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous Step</span>
            </Button>

            {activeStepIndex < totalSteps - 1 ? (
              <Button onClick={handleNext} className="gap-2">
                <span>Next Step</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground font-medium hidden sm:inline">
                  You reached the end of this guide!
                </span>
                <GuideCompletionToggle
                  guideId={guide.id}
                  initialStatus={initialProgressStatus}
                  isAuthenticated={isAuthenticated}
                />
              </div>
            )}
          </div>
        </div>
      ) : (
        /* All Steps View */
        <div className="space-y-6">
          {steps.map((step) => (
            <StepCard
              key={step.id || step.step_number}
              step={step}
              isActive={false}
              totalSteps={totalSteps}
            />
          ))}
        </div>
      )}
    </div>
  );
}
