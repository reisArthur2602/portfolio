export const perfil = {
    usuario: 'dev.arthur',
    titulo: 'desenvolvedor',
    localidade: 'brasil',
    intro: ['um arquivo selecionado dos meus projetos', 'de design e desenvolvimento web,'],
    techs: ['typescript', 'react', 'node.js', 'tailwind', 'prisma', 'postgresql'],
    links: {
        github: 'https://github.com/seu-usuario',
        linkedin: 'https://linkedin.com/in/seu-perfil',
        email: 'arthurdesouzareis222@gmail.com',
    },
};

export type Projeto = {
    nome: string;
    descricao: string;
    techs: string[];
    status?: 'ativo' | 'arquivado';
    destaque?: string;
    demo?: string;
    repo?: string;
};

export const destaques: Projeto[] = [
    {
        nome: 'notafácil',
        descricao: 'sistema de solicitação de nota fiscal utilizado internamente na empresa',
        techs: ['nextjs', 'typescript', 'prisma', 'postgresql', 'tailwind'],
        status: 'ativo',
        demo: 'https://notafacil.mastertelecom-claro.com.br/',
    },
    {
        nome: 'certiBR',
        descricao: 'landing page para venda de certificado digital',
        techs: ['nextjs', 'typescript', 'tailwind'],
        status: 'ativo',
        demo: 'https://advogados.mastertelecom-claro.com.br/',
    },
    {
        nome: 'flex clube de descontos',
        descricao:
            'landing page de clube de descontos com painel administrativo para cadastro de parceiros',
        techs: ['nextjs', 'typescript', 'prisma', 'postgresql', 'tailwind'],
        status: 'ativo',
        demo: 'https://parceiros.flexclube.com.br/',
    },
];
