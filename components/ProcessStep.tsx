type ProcessStepProps = {
  step: number;
  title: string;
  description: string;
  isLast?: boolean;
};

export default function ProcessStep({ step, title, description, isLast = false }: ProcessStepProps) {
  return (
    <div className="relative flex gap-4 md:gap-6">
      {/* Step number and connector line */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-accent/10 text-sm font-bold text-accent">
          {step}
        </div>
        {!isLast && (
          <div className="mt-2 h-full w-0.5 bg-gradient-to-b from-accent/50 to-accent/10 md:min-h-[80px]" />
        )}
      </div>

      {/* Content */}
      <div className="pb-8 md:pb-10">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="mt-2 text-sm text-muted leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
