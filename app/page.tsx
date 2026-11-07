import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Quick-Setup AI Platform
        </h1>
        <p className="text-muted-foreground text-lg">
          Master AI tools with fast, interactive, step-by-step setup guides.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link
            href="/tools"
            className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Explore AI Tools
          </Link>
        </div>
      </div>
    </main>
  );
}
