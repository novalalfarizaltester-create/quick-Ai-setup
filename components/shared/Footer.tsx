import Link from "next/link";
import { Terminal, Github, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background/95">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                <Terminal className="h-4 w-4" />
              </div>
              <span className="font-bold text-lg">Quick-Setup AI</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              Master the deployment, configuration, and workflows of open-source AI tools and frameworks with interactive step-by-step guides.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/tools" className="hover:text-foreground transition-colors">
                  All AI Tools
                </Link>
              </li>
              <li>
                <Link href="/tools?category=LLM+Inference" className="hover:text-foreground transition-colors">
                  LLM Inference
                </Link>
              </li>
              <li>
                <Link href="/tools?category=AI+Development" className="hover:text-foreground transition-colors">
                  AI Development
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-foreground transition-colors">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} Quick-Setup AI Platform. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with Next.js, Supabase & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
