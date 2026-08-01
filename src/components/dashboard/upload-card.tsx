import Link from "next/link";
import { UploadIcon } from "./icons";

export function UploadCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-dashed border-primary/40 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
        <div className="mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/20 text-primary sm:mb-0 sm:mr-5">
          <UploadIcon className="h-7 w-7" />
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-white">Upload Video</h2>
          <p className="mt-1 max-w-md text-sm text-white/60">
            Drop your MP4 or MOV file here, or browse to upload. Max 10 minutes on Creator plan.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard/create"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
            >
              Choose File
            </Link>
            <span className="inline-flex items-center justify-center text-xs text-white/40">
              MP4, MOV, AVI · up to 500 MB
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
