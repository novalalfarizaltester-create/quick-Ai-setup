"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileText, Copy, Check, Printer } from "lucide-react";
import type { GuideStep } from "@/types";

interface CheatSheetModalProps {
  toolName: string;
  guideTitle: string;
  steps: GuideStep[];
}

export function CheatSheetModal({ toolName, guideTitle, steps }: CheatSheetModalProps) {
  const [copiedAll, setCopiedAll] = React.useState(false);

  const snippets = steps
    .filter((s) => s.code_snippet)
    .map((s) => `# Step ${s.step_number}: ${s.title}\n${s.code_snippet?.trim()}`)
    .join("\n\n");

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(snippets);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch (err) {
      console.error("Failed to copy cheat sheet: ", err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <FileText className="h-4 w-4" />
          <span>Quick Cheat Sheet</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col p-6">
        <DialogHeader className="pb-2 border-b">
          <div className="flex items-center justify-between pr-6">
            <div>
              <DialogTitle className="text-xl font-bold">
                {toolName} Cheat Sheet
              </DialogTitle>
              <DialogDescription className="text-sm">
                {guideTitle} - All terminal commands & snippets
              </DialogDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrint}
                className="gap-1.5 h-8 text-xs"
              >
                <Printer className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Print</span>
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleCopyAll}
                className="gap-1.5 h-8 text-xs"
              >
                {copiedAll ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy All</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4 py-4 pr-1">
          {steps.map((step) => (
            <div key={step.id || step.step_number} className="rounded-lg border p-4 bg-muted/30">
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                  {step.step_number}
                </span>
                <h4 className="text-sm font-semibold">{step.title}</h4>
              </div>

              {step.content_markdown && (
                <p className="text-xs text-muted-foreground mb-3">{step.content_markdown}</p>
              )}

              {step.code_snippet && (
                <pre className="rounded bg-zinc-950 p-3 font-mono text-xs text-zinc-100 overflow-x-auto whitespace-pre-wrap">
                  {step.code_snippet}
                </pre>
              )}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
