import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { destaques, perfil } from '../data/profile';

import { useTyping } from '../hooks/use-typing';
import { Breadcrumb } from './breadcrumb';
import { GithubIcon, LinkedInIcon } from './icons';
import { ProjectRow } from './project-row';
import { SectionTitle } from './section-title';
import { TabBar } from './tab-bar';

export const AppRoute = () => {
    const explorandoText = perfil.techs.join(', ');
    const { displayed: typedText, done: typingDone } = useTyping(explorandoText, 900, 50);

    return (
        <div className="min-h-screen bg-neutral-950 font-mono text-neutral-300">
            <TabBar />
            <Breadcrumb />

            <main className="mx-auto max-w-3xl px-6 py-14 pb-20">
                {/* Cabeçalho */}
                <header
                    className="flex items-start justify-between opacity-0"
                    style={{ animation: 'fadeSlideUp 0.4s ease-out 0.1s both' }}
                >
                    <div>
                        <p className="text-lg">
                            @
                            <span className="rounded bg-neutral-800/70 px-1 text-neutral-100">
                                {perfil.usuario}
                            </span>
                            <span className="ml-px inline-block h-4 w-px animate-blink align-middle bg-orange-400" />
                        </p>
                        <p className="mt-1 text-sm text-neutral-600">
                            {perfil.titulo}
                            <span className="mx-2 text-neutral-800">·</span>
                            {perfil.localidade}
                        </p>
                    </div>

                    <nav className="flex flex-col items-end gap-1.5 text-sm text-neutral-500">
                        <a
                            href={perfil.links.github}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 transition-colors hover:text-neutral-100"
                        >
                            github <GithubIcon className="h-4 w-4" />
                        </a>
                        <a
                            href={perfil.links.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 transition-colors hover:text-neutral-100"
                        >
                            linkedin <LinkedInIcon className="h-4 w-4" />
                        </a>
                        <a
                            href={`mailto:${perfil.links.email}`}
                            className="flex items-center gap-2 transition-colors hover:text-neutral-100"
                        >
                            email <PaperAirplaneIcon className="h-4 w-4 -rotate-45" />
                        </a>
                    </nav>
                </header>

                {/* Introdução */}
                <section className="mt-12 space-y-4 text-sm">
                    <div
                        className="leading-7 text-neutral-500 opacity-0"
                        style={{ animation: 'fadeSlideUp 0.4s ease-out 0.25s both' }}
                    >
                        <div className="select-none text-neutral-700">{'/**'}</div>
                        {perfil.intro.map((linha, i) => (
                            <div key={i} className="flex gap-2">
                                <span className="select-none text-neutral-700"> *</span>
                                <span>{linha}</span>
                            </div>
                        ))}
                        <div className="select-none text-neutral-700">{' */'}</div>
                    </div>

                    <p
                        className="leading-relaxed opacity-0"
                        style={{ animation: 'fadeSlideUp 0.4s ease-out 0.42s both' }}
                    >
                        <span className="text-sky-500">const</span>{' '}
                        <span className="text-orange-300">techs</span>{' '}
                        <span className="text-neutral-600">=</span>{' '}
                        <span className="text-emerald-600">'</span>
                        <span className="text-orange-400">{typedText}</span>
                        <span
                            className={`inline-block h-3.5 w-px bg-orange-400 align-middle ${typingDone ? 'animate-blink' : 'opacity-100'}`}
                        />
                        <span className="text-emerald-600">'</span>
                    </p>
                </section>

                {/* Destaques */}
                <SectionTitle delay={0.55}>destaques</SectionTitle>
                <div className="mt-2 divide-y divide-neutral-800/40">
                    {destaques.map((p, i) => (
                        <ProjectRow key={p.nome} projeto={p} index={i} />
                    ))}
                </div>
            </main>
        </div>
    );
};
