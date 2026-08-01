"use client";

export default function GeneratePage() {
  return (
    <div className="mx-auto max-w-5xl p-8">
      <h1 className="text-3xl font-bold text-white">
        AI Processing
      </h1>

      <p className="mt-4 text-white/60">
        Processing page is ready. We'll connect the real AI in the next step.
      </p>

      <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-primary to-secondary"
        />
      </div>
    </div>
  );
}