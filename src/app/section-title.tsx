type SectionTitleProps = { children: string; delay?: number };

export const SectionTitle = ({ children, delay = 0 }: SectionTitleProps) => (
    <div
        className="mt-16 mb-1 flex items-center gap-3 opacity-0"
        style={{ animation: `fadeSlideUp 0.4s ease-out ${delay}s both` }}
    >
        <div className="h-px flex-1 bg-neutral-800" />
        <span className="select-none text-xs text-neutral-700">//</span>
        <h2 className="text-sm font-bold text-sky-400">{children}</h2>
    </div>
);
