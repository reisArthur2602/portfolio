import { ComputerDesktopIcon } from '@heroicons/react/24/outline';

import { GithubIcon } from './icons';

type ProjetoLinks = { projeto: Projeto };

export const ProjectLinks = ({ projeto }: ProjetoLinks) => (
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
