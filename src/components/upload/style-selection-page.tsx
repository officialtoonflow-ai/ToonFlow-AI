"use client";

import Link from "next/link";
import { useState } from "react";
import { StepIndicator } from "@/components/upload/step-indicator";
import { cartoonStyles, type CartoonStyle } from "@/lib/cartoon-styles";

export function StyleSelectionPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedStyle = cartoonStyles.find((s) => s.id === selectedId) ?? null;

  return (
    <div className="mx-auto max-w-7xl pb-32">
      {/* Header */}
      <section className="mb-8">
        <Link
          href="/dashboard/create"
          className="mb-4 inline-flex text-sm text-white/50 transition hover:text-white/80"
        >
          ← Back to Upload
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Choose Your Cartoon Style
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-white/60 sm:text-base">
          Select the animation style you want ToonFlow AI to use for your video.
        </p>
      </section>

      {/* Steps */}
      <div className="glass mb-8 rounded-2xl p-4 sm:p-6">
        <StepIndicator currentStep={2} />
      </div>

      {/* Style grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
        {cartoonStyles.map((style, index) => (
          <StyleCard
            key={style.id}
            style={style}
            index={index}
            isSelected={selectedId === style.id}
            onSelect={() => setSelectedId(style.id)}
          />
        ))}
      </div>

      {/* Sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="text-sm text-white/50">Selected Style:</span>
            <span
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                selectedStyle
                  ? "bg-secondary/20 text-secondary ring-1 ring-secondary/40"
                  : "bg-white/5 text-white/30 ring-1 ring-white/10"
              }`}
            >
              {selectedStyle?.name ?? "None selected"}
            </span>
          </div>

          <div className="flex gap-3">
            <Link
              href="/dashboard/create"
              className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white/70 transition hover:border-white/25 hover:bg-white/5 sm:flex-none"
            >
              Back
            </Link>
            <Link
              href={selectedStyle ? `/dashboard/create/generate?style=${selectedStyle.id}` : "#"}
              aria-disabled={!selectedStyle}
              onClick={(e) => !selectedStyle && e.preventDefault()}
              className={`group inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition sm:flex-none sm:min-w-[200px] ${
                selectedStyle
                  ? "animate-pulse-glow bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-lg shadow-secondary/30 hover:scale-[1.02] hover:opacity-95 active:scale-[0.98]"
                  : "cursor-not-allowed bg-white/10 text-white/30"
              }`}
            >
              Generate Cartoon
              <span
                aria-hidden="true"
                className={`transition ${selectedStyle ? "group-hover:translate-x-1" : ""}`}
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StyleCardProps {
  style: CartoonStyle;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

function StyleCard({ style, index, isSelected, onSelect }: StyleCardProps) {
  return (
    <article
      className={`style-card-enter group relative flex flex-col overflow-hidden rounded-2xl border bg-surface transition-all duration-300 ${
        isSelected
          ? "scale-[1.02] border-secondary shadow-[0_0_30px_rgba(124,58,237,0.35)] ring-2 ring-secondary/60"
          : "border-white/10 hover:-translate-y-1 hover:border-white/20 hover:shadow-xl hover:shadow-black/20"
      }`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {isSelected && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-secondary/50"
          style={{ boxShadow: "inset 0 0 20px rgba(124, 58, 237, 0.15)" }}
        />
      )}

      {/* Preview placeholder */}
      <div className={`relative aspect-[4/3] bg-gradient-to-br ${style.gradient}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.03) 2px,
              rgba(255,255,255,0.03) 4px
            )`,
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl backdrop-blur-sm transition duration-300 ${
              isSelected ? "scale-110 bg-secondary/30" : "bg-black/20 group-hover:scale-105"
            }`}
            style={{ boxShadow: `0 0 24px ${style.accent}40` }}
          >
            <span
              className="text-2xl font-bold text-white/90"
              style={{ textShadow: `0 0 20px ${style.accent}` }}
            >
              {style.name.charAt(0)}
            </span>
          </div>
        </div>

        {style.recommended && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-500/20 px-2.5 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/30">
            ⭐ Popular
          </span>
        )}

        {isSelected && (
          <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-xs font-bold text-white shadow-lg shadow-secondary/50">
            ✓
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold text-white">{style.name}</h3>
        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/50 sm:text-sm">
          {style.description}
        </p>

        <button
          type="button"
          onClick={onSelect}
          className={`mt-4 w-full rounded-xl py-2.5 text-sm font-semibold transition duration-200 ${
            isSelected
              ? "bg-secondary text-white shadow-md shadow-secondary/30"
              : "bg-white/10 text-white hover:bg-white/15 active:scale-[0.98]"
          }`}
        >
          {isSelected ? "Selected" : "Select"}
        </button>
      </div>
    </article>
  );
}
