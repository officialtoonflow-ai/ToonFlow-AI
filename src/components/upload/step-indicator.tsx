const steps = [
  { id: 1, label: "Upload Video" },
  { id: 2, label: "Choose Style" },
  { id: 3, label: "Generate" },
  { id: 4, label: "Download" },
];

interface StepIndicatorProps {
  currentStep: number;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Creation progress" className="w-full">
      <ol className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {steps.map((step, index) => {
          const isComplete = step.id < currentStep;
          const isCurrent = step.id === currentStep;

          return (
            <li key={step.id} className="flex flex-1 items-center gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                    isComplete
                      ? "bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/40"
                      : isCurrent
                        ? "bg-primary text-white shadow-lg shadow-primary/30"
                        : "bg-white/5 text-white/40 ring-1 ring-white/10"
                  }`}
                >
                  {isComplete ? "✓" : step.id}
                </span>
                <span
                  className={`text-sm font-medium ${
                    isCurrent ? "text-white" : isComplete ? "text-white/70" : "text-white/40"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`mx-2 hidden h-px flex-1 sm:block ${
                    step.id < currentStep ? "bg-primary/50" : "bg-white/10"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
