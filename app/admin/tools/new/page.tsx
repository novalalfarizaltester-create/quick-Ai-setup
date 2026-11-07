import { GuideEditorForm } from "@/components/admin/GuideEditorForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add New Tool & Guide - Admin CMS",
  description: "Create and publish a new AI tool and step-by-step setup guide.",
};

export default function NewToolPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Create AI Tool & Setup Guide</h1>
        <p className="text-sm text-muted-foreground">
          Fill in tool metadata, instructions, and executable commands.
        </p>
      </div>

      <GuideEditorForm />
    </div>
  );
}
