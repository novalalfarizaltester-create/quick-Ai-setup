"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { createTool } from "@/app/actions/admin/tools";
import { upsertGuideWithSteps } from "@/app/actions/admin/guides";
import { Plus, Trash2, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import type { StatusEnum, UpsertGuideStepInput } from "@/types";

interface StepFormState {
  title: string;
  contentMarkdown: string;
  codeSnippet: string;
}

export function GuideEditorForm() {
  const router = useRouter();

  // Tool fields
  const [toolName, setToolName] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [toolDescription, setToolDescription] = React.useState("");
  const [category, setCategory] = React.useState("LLM Inference");
  const [status, setStatus] = React.useState<StatusEnum>("STABLE");
  const [websiteUrl, setWebsiteUrl] = React.useState("");

  // Guide fields
  const [guideTitle, setGuideTitle] = React.useState("");
  const [guideSummary, setGuideSummary] = React.useState("");
  const [difficultyLevel, setDifficultyLevel] = React.useState("Beginner");
  const [estimatedTime, setEstimatedTime] = React.useState<number>(15);

  // Steps
  const [steps, setSteps] = React.useState<StepFormState[]>([
    { title: "Prerequisites & Installation", contentMarkdown: "Install the CLI or runtime binary.", codeSnippet: "curl -fsSL https://example.com/install.sh | sh" },
  ]);

  const [isLoading, setIsLoading] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState<{ type: "success" | "error"; text: string } | null>(null);

  // Auto-slugify when toolName changes if slug hasn't been manually set
  const handleNameChange = (val: string) => {
    setToolName(val);
    const generatedSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-");
    setSlug(generatedSlug);
  };

  const addStep = () => {
    setSteps((prev) => [
      ...prev,
      { title: `Step ${prev.length + 1}`, contentMarkdown: "", codeSnippet: "" },
    ]);
  };

  const removeStep = (index: number) => {
    if (steps.length <= 1) return;
    setSteps((prev) => prev.filter((_, idx) => idx !== index));
  };

  const updateStep = (index: number, field: keyof StepFormState, val: string) => {
    setSteps((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: val };
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage(null);

    try {
      // 1. Create Tool
      const toolRes = await createTool({
        name: toolName,
        slug,
        description: toolDescription,
        category,
        status,
        websiteUrl,
      });

      if (!toolRes.success || !toolRes.data) {
        setStatusMessage({
          type: "error",
          text: toolRes.error?.message || "Failed to create tool.",
        });
        setIsLoading(false);
        return;
      }

      const createdTool = toolRes.data;

      // 2. Format Steps with guaranteed sequential numbering
      const formattedSteps: UpsertGuideStepInput[] = steps.map((s, idx) => ({
        stepNumber: idx + 1,
        title: s.title,
        contentMarkdown: s.contentMarkdown,
        codeSnippet: s.codeSnippet,
      }));

      // 3. Create Guide with Steps
      const guideRes = await upsertGuideWithSteps({
        toolId: createdTool.id,
        title: guideTitle || `${toolName} Setup Guide`,
        summary: guideSummary,
        difficultyLevel,
        estimatedTime,
        steps: formattedSteps,
      });

      if (!guideRes.success) {
        setStatusMessage({
          type: "error",
          text: guideRes.error?.message || "Tool created, but failed to save guide.",
        });
        setIsLoading(false);
        return;
      }

      setStatusMessage({
        type: "success",
        text: "Tool and guide created successfully! Redirecting...",
      });

      setTimeout(() => {
        router.push(`/tools/${createdTool.slug}`);
      }, 1500);
    } catch (err: unknown) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "An error occurred.",
      });
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {statusMessage && (
        <div
          className={`flex items-center gap-2 rounded-lg p-4 text-sm font-medium ${
            statusMessage.type === "success"
              ? "bg-emerald-500/15 text-emerald-600"
              : "bg-destructive/15 text-destructive"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Tool Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>1. Tool Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Tool Name *</label>
              <Input
                required
                placeholder="e.g. Ollama"
                value={toolName}
                onChange={(e) => handleNameChange(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">URL Slug *</label>
              <Input
                required
                placeholder="e.g. ollama"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Input
              placeholder="Brief summary of what this tool does..."
              value={toolDescription}
              onChange={(e) => setToolDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Input
                placeholder="e.g. LLM Inference"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <select
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                value={status}
                onChange={(e) => setStatus(e.target.value as StatusEnum)}
              >
                <option value="STABLE">STABLE</option>
                <option value="BETA">BETA</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Website URL</label>
              <Input
                placeholder="https://..."
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Guide Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>2. Guide Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Guide Title *</label>
            <Input
              required
              placeholder="e.g. Running Local Models with Ollama"
              value={guideTitle}
              onChange={(e) => setGuideTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Guide Summary</label>
            <Input
              placeholder="What will the learner achieve upon completing this guide?"
              value={guideSummary}
              onChange={(e) => setGuideSummary(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Difficulty Level</label>
              <select
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                value={difficultyLevel}
                onChange={(e) => setDifficultyLevel(e.target.value)}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Estimated Time (minutes)</label>
              <Input
                type="number"
                min="1"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(parseInt(e.target.value, 10) || 10)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Guide Steps */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">3. Step-by-Step Instructions</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addStep}
            className="gap-1.5 text-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Next Step</span>
          </Button>
        </div>

        {steps.map((step, idx) => (
          <Card key={idx} className="relative">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground font-bold">
                  {idx + 1}
                </span>
                <span>Step {idx + 1}</span>
              </CardTitle>

              {steps.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeStep(idx)}
                  className="text-destructive hover:text-destructive h-8 px-2"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground">Step Title *</label>
                <Input
                  required
                  placeholder="e.g. Download and install executable"
                  value={step.title}
                  onChange={(e) => updateStep(idx, "title", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground">Explanation / Markdown</label>
                <textarea
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="Explain what this step does and why..."
                  value={step.contentMarkdown}
                  onChange={(e) => updateStep(idx, "contentMarkdown", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground">Terminal Command / Code Snippet</label>
                <textarea
                  className="flex min-h-[90px] w-full font-mono rounded-md border border-input bg-zinc-950 text-zinc-100 px-3 py-2 text-xs shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="curl -fsSL https://... or python script"
                  value={step.codeSnippet}
                  onChange={(e) => updateStep(idx, "codeSnippet", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-end gap-4 pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/tools")}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} className="gap-2 px-8">
          {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>Publish Tool & Guide</span>
        </Button>
      </div>
    </form>
  );
}
