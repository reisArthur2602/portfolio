type Projeto = {
    nome: string;
    descricao: string;
    techs: string[];
    status?: 'ativo' | 'arquivado';
    destaque?: string;
    demo?: string;
    repo?: string;
};
