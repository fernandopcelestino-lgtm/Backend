// Adicione dentro da classe OsService:

async salvarChecklist(osId: string, dados: {
    quilometragem: number; nivel_combustivel: string;
    tem_estepe: boolean; tem_macaco: boolean; tem_chave_roda: boolean;
    tem_triangulo: boolean; tem_extintor: boolean; tem_tampa_combustivel: boolean;
    observacoes_avarias: string;
}) {
    // Tenta atualizar se já existir, ou insere se for novo (upsert)
    const { data, error } = await supabase
        .from('os_checklists')
        .upsert([{ os_id: osId, ...dados }], { onConflict: 'os_id' })
        .select()
        .single();

    if (error) throw new Error(error.message);
    return data;
}