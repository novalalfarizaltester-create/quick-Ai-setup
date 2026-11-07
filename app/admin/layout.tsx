import { assertAdmin } from "@/lib/auth/admin";
import Link from "next/link";
import { ShieldAlert, PlusCircle, Wrench, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  try {
    await assertAdmin();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Access Denied";
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/15 text-destructive mx-auto mb-4">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight mb-2">403 Forbidden</h1>
        <p className="text-sm text-muted-foreground mb-6">
          {message.includes("UNAUTHORIZED")
            ? "You must be signed in with an administrative account to access the CMS."
            : "Your account does not possess administrator privileges."}
        </p>
        <Button asChild variant="outline">
          <Link href="/tools">Return to Tools</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Wrench className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Admin CMS</h2>
            <p className="text-xs text-muted-foreground">Manage AI tools and guide content</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button asChild size="sm" variant="outline" className="gap-1.5 text-xs">
            <Link href="/admin/tools/new">
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Add Tool & Guide</span>
            </Link>
          </Button>
          <Button asChild size="sm" variant="ghost" className="gap-1.5 text-xs">
            <Link href="/tools">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Exit Admin</span>
            </Link>
          </Button>
        </div>
      </div>

      {children}
    </div>
  );
}
