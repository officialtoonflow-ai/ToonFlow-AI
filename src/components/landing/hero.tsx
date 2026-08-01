import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-6 pt-20">
      <div className="max-w-4xl text-center">
        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          ✨ AI Cartoon Video Platform
        </span>

        <h1 className="mt-8 text-5xl font-extrabold text-white md:text-7xl">
          Create Amazing
          <span className="block text-blue-500">
            AI Cartoon Videos
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          Transform your ideas into professional animated videos using AI in minutes.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/login">Start Creating</Link>
          </Button>

          <Button size="lg" variant="outline">
            Watch Demo
          </Button>
        </div>
      </div>
    </section>
  );
}