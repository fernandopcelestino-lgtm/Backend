import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

export class AgendamentoService {
    
    async criarAgendamento(dados: { 
        cliente_id: string; veiculo_id: string; data_hora: string; motivo_visita: string; observacoes?: string; 
    }) {
        // Validação: Verificar se o veículo pertence de fato ao cliente informado
        const { data: veiculo } = await supabase
            .from('veiculos')
            .select('id')
            .eq('id', dados.veiculo_id)
            .eq('cliente_id', dados.cliente_id)
            .single();

        if (!veiculo) {
            throw new Error('O veículo informado não pertence ao cliente selecionado.');
        }

        const { data, error } = await supabase
            .from('agendamentos')
            .insert([dados])
            .select()
            .single();

        if (error) throw new Error(error.message);
        return data;
    }

    // Traz a agenda completa populando os dados de quem vai levar o carro e qual é o carro
    async listarAgenda() {
        const { data, error } = await supabase
            .from('agendamentos')
            .select(`
                id,
                data_hora,
                motivo_visita,
                status,
                observacoes,
                clientes (id, nome, telefone),
                veiculos (id, placa, marca, modelo)
            `)
            .order('data_hora', { ascending: true });

        if (error) throw new Error(error.message);
        return data;
    }
}