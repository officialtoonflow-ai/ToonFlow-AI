"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircleIcon,
  CloudUploadIcon,
  FilmIcon,
  UploadIcon,
} from "@/components/dashboard/icons";
import { StepIndicator } from "@/components/upload/step-indicator";
import {
  ACCEPTED_EXTENSIONS,
  extractVideoMetadata,
  formatDuration,
  formatFileSize,
  simulateUpload,
  validateVideoFile,
  type VideoMetadata,
} from "@/lib/video-utils";

type UploadState = "idle" | "uploading" | "complete" | "error";

export function VideoUploadPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [video, setVideo] = useState<VideoMetadata | null>(null);

  const acceptAttr = ACCEPTED_EXTENSIONS.join(",");

  const resetUpload = useCallback(() => {
    abortRef.current?.abort();
    if (video?.objectUrl) URL.revokeObjectURL(video.objectUrl);
    setVideo(null);
    setProgress(0);
    setError(null);
    setUploadState("idle");
    if (inputRef.current) inputRef.current.value = "";
  }, [video]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (video?.objectUrl) URL.revokeObjectURL(video.objectUrl);
    };
  }, [video]);

  const processFile = useCallback(async (file: File) => {
    const validationError = validateVideoFile(file);
    if (validationError) {
      setError(validationError);
      setUploadState("error");
      return;
    }

    setVideo((prev) => {
      if (prev?.objectUrl) URL.revokeObjectURL(prev.objectUrl);
      return null;
    });
    setError(null);
    setUploadState("uploading");
    setProgress(0);

    abortRef.current?.abort();
    abortRef.current = new AbortController();

    try {
      const metadata = await extractVideoMetadata(file);

      await simulateUpload(setProgress, abortRef.current.signal);

      setVideo(metadata);
      setUploadState("complete");
    } catch (err) {
      if (err instanceof Error && err.message === "Upload cancelled.") return;
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
      setUploadState("error");
      setProgress(0);
    }
  }, []);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const file = files?.[0];
      if (file) void processFile(file);
    },
    [processFile],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles],
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const isComplete = uploadState === "complete" && video !== null;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <section>
        <Link
          href="/dashboard"
          className="mb-4 inline-flex text-sm text-white/50 transition hover:text-white/80"
        >
          ← Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Create New Cartoon
        </h1>
        <p className="mt-2 text-sm text-white/60 sm:text-base">
          Upload your video and let AI transform it into a beautiful cartoon.
        </p>
      </section>

      {/* Steps */}
      <div className="glass rounded-2xl p-4 sm:p-6">
        <StepIndicator currentStep={1} />
      </div>

      {/* Upload area */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {!isComplete ? (
            <div
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
              }}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onClick={() => uploadState !== "uploading" && inputRef.current?.click()}
              className={`glass group relative flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 text-center transition sm:min-h-[380px] ${
                isDragging
                  ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
                  : "border-white/15 hover:border-primary/50 hover:bg-white/[0.07]"
              } ${uploadState === "uploading" ? "pointer-events-none" : ""}`}
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
              </div>

              <div className="relative">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 text-primary ring-1 ring-primary/30 transition group-hover:scale-105">
                  <CloudUploadIcon className="h-10 w-10" />
                </div>

                <h2 className="text-lg font-semibold text-white sm:text-xl">
                  Drag & Drop Your Video Here
                </h2>
                <p className="mt-2 text-sm text-white/50">or click to browse files</p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  {["MP4", "MOV", "AVI"].map((fmt) => (
                    <span
                      key={fmt}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-xs text-white/40">Maximum file size: 500 MB</p>
              </div>

              <input
                ref={inputRef}
                type="file"
                accept={acceptAttr}
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
            </div>
          ) : (
            <div className="glass overflow-hidden rounded-3xl">
              <div className="relative aspect-video w-full bg-black/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={video.thumbnail}
                  alt={`Thumbnail for ${video.name}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="truncate text-sm font-medium text-white">{video.name}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-white/10 p-4 sm:gap-3">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15"
                >
                  Replace Video
                </button>
                <button
                  type="button"
                  onClick={resetUpload}
                  className="rounded-xl px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                >
                  Remove Video
                </button>
                <input
                  ref={inputRef}
                  type="file"
                  accept={acceptAttr}
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />
              </div>
            </div>
          )}

          {/* Progress bar */}
          {uploadState === "uploading" && (
            <div className="glass mt-4 rounded-2xl p-5">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-white">Uploading video...</span>
                <span className="text-primary">{progress}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}
        </div>

        {/* Sidebar info / preview details */}
        <div className="space-y-4 lg:col-span-2">
          {isComplete && video ? (
            <>
              <div className="glass rounded-2xl p-5">
                <div className="mb-4 flex items-center gap-2 text-emerald-400">
                  <CheckCircleIcon className="h-5 w-5" />
                  <span className="text-sm font-semibold">Upload complete</span>
                </div>
                <p className="text-sm text-white/60">
                  Video uploaded successfully. Ready to choose your cartoon style.
                </p>
              </div>

              <div className="glass rounded-2xl p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">
                  Video Details
                </h3>
                <dl className="space-y-3">
                  <DetailRow label="File name" value={video.name} truncate />
                  <DetailRow label="Duration" value={formatDuration(video.duration)} />
                  <DetailRow label="File size" value={formatFileSize(video.size)} />
                </dl>
              </div>
            </>
          ) : (
            <>
              <div className="glass rounded-2xl p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <FilmIcon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-white">Upload Tips</h3>
                <ul className="mt-3 space-y-2 text-sm text-white/60">
                  <li>Use high-quality, well-lit footage</li>
                  <li>Avoid extremely blurry or shaky videos</li>
                  <li>MP4, MOV, and AVI formats supported</li>
                  <li>Maximum file size is 500 MB</li>
                </ul>
              </div>

              <div className="glass rounded-2xl p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <UploadIcon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-white">What happens next?</h3>
                <p className="mt-2 text-sm text-white/60">
                  After uploading, you&apos;ll choose a cartoon style and generate your
                  transformation.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="glass flex flex-col-reverse gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white/70 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
        >
          Cancel
        </Link>
        <Link
          href={isComplete ? "/dashboard/create/style" : "#"}
          aria-disabled={!isComplete}
          onClick={(e) => !isComplete && e.preventDefault()}
          className={`inline-flex items-center justify-center rounded-xl px-8 py-3 text-sm font-semibold transition ${
            isComplete
              ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:opacity-90"
              : "cursor-not-allowed bg-white/10 text-white/30"
          }`}
        >
          Continue
        </Link>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  truncate,
}: {
  label: string;
  value: string;
  truncate?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <dt className="shrink-0 text-white/50">{label}</dt>
      <dd className={`font-medium text-white ${truncate ? "truncate" : ""}`}>{value}</dd>
    </div>
  );
}
