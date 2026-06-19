import { createClient } from '@supabase/supabase-supabase-js';

// Conexão com a nuvem do Supabase (as credenciais ficam em variáveis de ambiente)
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

export class ClienteService {
    
    // Regra para cadastrar um novo cliente
    async criarCliente(dados: { nome: string; documento: string; telefone: string; email?: string }) {
        // 1. Validar se o cliente (CPF/CNPJ) já existe
        const { data: clienteExistente } = await supabase
            .from('clientes')
            .select('id')
            .eq('documento', dados.documento)
            .single();

        if (clienteExistente) {
            throw new Error('Já existe um cliente cadastrado com este documento.');
        }

        // 2. Salvar na nuvem se estiver tudo certo
        const { data, error } = await supabase
            .from('clientes')
            .insert([dados])
            .select()
            .single();

        if (error) throw new Error(error.message);
        return data;
    }

    // Regra para listar todos os clientes (Útil para a busca na oficina)
    async listarClientes() {
        const { data, error } = await supabase
            .from('clientes')
            .select('*')
            .order('nome', { ascending: true });

        if (error) throw new Error(error.message);
        return data;
    }
}