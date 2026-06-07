type StatusDotProps = { status?: Projeto['status'] };

export const StatusDot = ({ status }: StatusDotProps) => {
    if (!status) return null;
    return (
        <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${status === 'ativo' ? 'bg-emerald-500' : 'bg-amber-500'}`}
            title={status}
        />
    );
};
