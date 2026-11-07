import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";
import { Skeleton } from "@/components/ui/skeleton";

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center p-4">
      <Suspense fallback={<Skeleton className="h-96 w-full max-w-md rounded-xl" />}>
        <AuthForm mode="signup" />
      </Suspense>
    </div>
  );
}
