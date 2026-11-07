import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUserProgressDashboard } from "@/lib/data/dashboard";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Dashboard - Quick-Setup AI",
  description: "Your personalized learning progress and active setup guides.",
};

export const revalidate = 0;

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirectTo=/dashboard");
  }

  const res = await getUserProgressDashboard();
  const dashboardData = res.success && res.data ? res.data : {
    completedCount: 0,
    inProgressCount: 0,
    recentGuides: [],
  };

  const fullName = user.user_metadata?.full_name || user.email?.split("@")[0];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
      <ProgressOverview data={dashboardData} userName={fullName} />
    </div>
  );
}
