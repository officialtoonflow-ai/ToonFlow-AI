import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-5xl rounded-3xl border border-blue-500/20 bg-gradient-to-r from-slate-900 to-slate-800 p-12 text-center">
        <h2 className="text-4xl font-bold text-white">
          Ready to Create Your First AI Cartoon?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-slate-300">
          Start creating professional AI-powered cartoon videos today.
        </p>

        <div className="mt-8">
          <Button size="lg" asChild>
            <Link href="/login">Start Creating</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}