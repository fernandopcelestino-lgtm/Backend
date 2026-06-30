// Adicione estes métodos dentro da classe OsService no seu arquivo existente:

// 1. Adicionar uma Peça e atualizar o total da OS
async adicionarPeca(osId: string, peca: { descricao: string; quantidade: number; valor_unitario: number }) {
    const { data, error } = await supabase
        .from('os_pecas')
        .insert([{ os_id: osId, ...peca }])
        .select()
        .single();

    if (error) throw new Error(error.message);

    // Recalcular e atualizar a tabela pai (ordens_servico)
    const { data: todasPecas } = await supabase.from('os_pecas').select('valor_total').eq('os_id', osId);
    const totalPecas = todasPecas?.reduce((sum, p) => sum + Number(p.valor_total), 0) || 0;

    await supabase.from('ordens_servico').update({ valor_pecas: totalPecas }).eq('id', osId);
    return data;
}

// 2. Adicionar um Serviço e atualizar o total da OS
async adicionarServico(osId: string, servico: { descricao: string; valor_servico: number }) {
    const { data, error } = await supabase
        .from('os_servicos')
        .insert([{ os_id: osId, ...servico }])
        .select()
        .single();

    if (error) throw new Error(error.message);

    // Recalcular e atualizar a tabela pai (ordens_servico)
    const { data: todosServicos } = await supabase.from('os_servicos').select('valor_servico').eq('os_id', osId);
    const totalServicos = todosServicos?.reduce((sum, s) => sum + Number(s.valor_servico), 0) || 0;

    await supabase.from('ordens_servico').update({ valor_servicos: totalServicos }).eq('id', osId);
    return data;
}

// 3. Buscar uma OS completa com todos os seus detalhes, peças e serviços (para carregar na tela)
async buscarOsPorId(osId: string) {
    const { data: os, error } = await supabase
        .from('ordens_servico')
        .select(`
            *,
            clientes (nome, telefone, documento),
            veiculos (placa, marca, modelo, cor),
            os_pecas (*),
            os_servicos (*)
        `)
        .eq('id', osId)
        .single();

    if (error) throw new Error(error.message);
    return os;
}