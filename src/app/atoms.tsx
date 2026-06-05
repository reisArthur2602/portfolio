import { ComputerDesktopIcon } from '@heroicons/react/24/outline';
import { type Projeto } from '../data/profile';
import { GithubIcon } from './icons';

export const Tag = ({ children }: { children: string }) => (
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

export const StatusDot = ({ status }: { status?: Projeto['status'] }) => {
    if (!status) return null;
    return (
        <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${status === 'ativo' ? 'bg-emerald-500' : 'bg-amber-500'}`}
            title={status}
        />
    );
};

export const ProjectLinks = ({ projeto }: { projeto: Projeto }) => (
    <div className="flex items-center gap-2 text-neutral-600">
        {projeto.demo && (
            <a
                href={projeto.demo}
                className="transition-colors hover:text-neutral-200"
                target="_blank"
                rel="noreferrer"
                title="ver projeto"
            >
                <ComputerDesktopIcon className="h-4 w-4" />
            </a>
        )}
        {projeto.repo && (
            <a
                href={projeto.repo}
                className="transition-colors hover:text-neutral-200"
                target="_blank"
                rel="noreferrer"
                title="ver código"
            >
                <GithubIcon className="h-4 w-4" />
            </a>
        )}
    </div>
);

export const SectionTitle = ({ children, delay = 0 }: { children: string; delay?: number }) => (
    <div
        className="mt-16 mb-1 flex items-center gap-3 opacity-0"
        style={{ animation: `fadeSlideUp 0.4s ease-out ${delay}s both` }}
    >
        <div className="h-px flex-1 bg-neutral-800" />
        <span className="select-none text-xs text-neutral-700">//</span>
        <h2 className="text-sm font-bold text-sky-400">{children}</h2>
    </div>
);
