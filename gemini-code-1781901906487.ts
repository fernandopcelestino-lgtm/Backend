import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

export class VeiculoService {
    
    async criarVeiculo(dados: { 
        cliente_id: string; placa: string; marca: string; modelo: string; 
        ano_fabricacao?: number; ano_modelo?: number; cor?: string; chassi?: string; 
    }) {
        // 1. Verificar se o cliente dono do carro existe
        const { data: cliente } = await supabase
            .from('clientes')
            .select('id')
            .eq('id', dados.cliente_id)
            .single();

        if (!cliente) {
            throw new Error('O cliente informado não existe.');
        }

        // 2. Verificar se a placa já está cadastrada no sistema
        const { data: veiculoExistente } = await supabase
            .from('veiculos')
            .select('id')
            .eq('placa', dados.placa.toUpperCase())
            .single();

        if (veiculoExistente) {
            throw new Error('Já existe um veículo cadastrado com esta placa.');
        }

        // 3. Salvar o veículo com a placa em caixa alta
        dados.placa = dados.placa.toUpperCase();
        const { data, error } = await supabase
            .from('veiculos')
            .insert([dados])
            .select()
            .single();

        if (error) throw new Error(error.message);
        return data;
    }

    // Listar veículos de um cliente específico (Útil para o histórico do cliente)
    async listarPorCliente(clienteId: string) {
        const { data, error } = await supabase
            .from('veiculos')
            .select('*')
            .eq('cliente_id', clienteId);

        if (error) throw new Error(error.message);
        return data;
    }
}