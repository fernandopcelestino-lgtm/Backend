import { Request, Response } from 'express';
import { VeiculoService } from '../services/veiculoService';

const veiculoService = new VeiculoService();

export class VeiculoController {
    
    async cadastrar(req: Request, res: Response) {
        try {
            const { cliente_id, placa, marca, modelo, ano_fabricacao, ano_modelo, cor, chassi } = req.body;

            if (!cliente_id || !placa || !marca || !modelo) {
                return res.status(400).json({ error: 'Cliente, placa, marca e modelo são obrigatórios.' });
            }

            const novoVeiculo = await veiculoService.criarVeiculo({
                cliente_id, placa, marca, modelo, ano_fabricacao, ano_modelo, cor, chassi
            });
            
            return res.status(201).json(novoVeiculo);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    async listarPorCliente(req: Request, res: Response) {
        try {
            const { clienteId } = req.params;
            const veiculos = await veiculoService.listarPorCliente(clienteId);
            return res.status(200).json(veiculos);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }
}