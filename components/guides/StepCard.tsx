import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CodeSnippet } from "@/components/guides/CodeSnippet";
import type { GuideStep } from "@/types";

interface StepCardProps {
  step: GuideStep;
  isActive: boolean;
  totalSteps: number;
}

export function StepCard({ step, isActive, totalSteps }: StepCardProps) {
  return (
    <Card className={`transition-all duration-200 ${isActive ? "border-primary shadow-md ring-1 ring-primary/20" : "border-border"}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-sm text-primary-foreground shadow">
            {step.step_number}
          </span>
          <div>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Step {step.step_number} of {totalSteps}
            </span>
            <CardTitle className="text-xl font-bold mt-0.5">
              {step.title}
            </CardTitle>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-1">
        {step.content_markdown && (
          <div className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
            {step.content_markdown}
          </div>
        )}

        {step.code_snippet && (
          <CodeSnippet
            code={step.code_snippet}
            title={`Step ${step.step_number} Command`}
          />
        )}
      </CardContent>
    </Card>
  );
}
