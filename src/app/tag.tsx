type TagProps = { children: string };

export const Tag = ({ children }: TagProps) => (
    <span
        className={`rounded border px-2 py-0.5 text-xs ${
            children === 'pwa'
                ? 'border-sky-700/60 text-sky-400'
                : children === 'npm'
                  ? 'border-emerald-700/60 text-emerald-400'
                  : 'border-neutral-700 text-neutral-500'
        }`}
    >
        {children}
    </span>
);
