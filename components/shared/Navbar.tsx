"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { logout } from "@/app/actions/auth";
import { Terminal, LogOut, User as UserIcon, LayoutDashboard, Compass } from "lucide-react";
import type { User } from "@supabase/supabase-js";

interface NavbarProps {
  user: User | null;
}

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold shadow">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg hidden sm:inline-block">Quick-Setup AI</span>
          </Link>

          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link
              href="/tools"
              className={`flex items-center gap-1.5 transition-colors hover:text-foreground ${
                pathname.startsWith("/tools")
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Tools Catalog</span>
            </Link>

            {user && (
              <Link
                href="/dashboard"
                className={`flex items-center gap-1.5 transition-colors hover:text-foreground ${
                  pathname === "/dashboard"
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-foreground font-semibold">
                  <UserIcon className="h-4 w-4" />
                </div>
                <span className="hidden md:inline-block max-w-[120px] truncate">
                  {user.user_metadata?.full_name || user.email}
                </span>
              </div>
              <form action={logout}>
                <Button variant="ghost" size="sm" type="submit" className="gap-1.5">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline-block">Sign Out</span>
                </Button>
              </form>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/signup">Get Started</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
