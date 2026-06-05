export const TabBar = () => (
    <div className="sticky top-0 z-50 flex select-none border-b border-neutral-800 bg-[#1c1c1c] text-xs">
        <div className="relative flex items-center gap-2 border-r border-neutral-700/60 bg-neutral-950 px-4 py-2.5 text-neutral-200">
            <div className="absolute inset-x-0 top-0 h-px bg-orange-400" />
            <span className="h-2 w-2 rounded-sm bg-orange-400/80" />
            portfolio.tsx
        </div>
        <div className="flex cursor-default items-center gap-2 border-r border-neutral-800/50 px-4 py-2.5 text-neutral-600 transition-colors hover:text-neutral-400">
            <span className="h-2 w-2 rounded-sm bg-sky-700/50" />
            profile.ts
        </div>
        <div className="ml-auto flex items-center px-3 text-base leading-none text-neutral-700">
            ···
        </div>
    </div>
);

export const Breadcrumb = () => (
    <div className="select-none border-b border-neutral-800/40 px-6 py-1.5 text-[11px] text-neutral-700">
        src
        <span className="mx-1.5 text-neutral-800">›</span>
        app
        <span className="mx-1.5 text-neutral-800">›</span>
        <span className="text-neutral-500">portfolio.tsx</span>
    </div>
);
