import { ProjectLinks } from './project-link';
import { StatusDot } from './status-dot';
import { Tag } from './tag';

type ProjectRowProps = { projeto: Projeto; index: number };

export const ProjectRow = ({ projeto, index }: ProjectRowProps) => (
    <div
        className="group relative -mx-3 cursor-default rounded px-3 py-4 opacity-0 transition-colors hover:bg-white/2.5"
        style={{ animation: `fadeSlideUp 0.45s ease-out ${0.5 + index * 0.15}s both` }}
    >
        <div className="absolute left-0 top-0 h-full w-0.5 origin-center scale-y-0 rounded-full bg-orange-400/60 transition-transform duration-200 group-hover:scale-y-100" />

        <div className="grid grid-cols-[1.5rem_1fr] gap-x-4 md:grid-cols-[1.5rem_1fr_auto] md:gap-x-6">
            <span className="select-none pt-0.5 text-right text-xs text-neutral-700 transition-colors group-hover:text-neutral-500">
                {String(index + 1).padStart(2, '0')}
            </span>

            <div>
                <div className="flex items-center gap-2">
                    <h3 className="font-bold text-neutral-100 text-sm sm:text-base">
                        {projeto.nome}
                    </h3>
                    <StatusDot status={projeto.status} />
                </div>
                <p className="mt-1 max-w-md text-xs sm:text-sm text-neutral-500">
                    {projeto.descricao}
                </p>
                {projeto.techs.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 md:hidden">
                        {projeto.techs.map((t) => (
                            <Tag key={t}>{t}</Tag>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-3">
                    {projeto.destaque && (
                        <span className="font-serif text-sm italic text-emerald-400">
                            {projeto.destaque}
                        </span>
                    )}
                    <ProjectLinks projeto={projeto} />
                </div>
                {projeto.techs.length > 0 && (
                    <div className="hidden flex-wrap justify-end gap-1.5 md:flex">
                        {projeto.techs.map((t) => (
                            <Tag key={t}>{t}</Tag>
                        ))}
                    </div>
                )}
            </div>
        </div>
    </div>
);
