import { Request, Response } from 'express';
import { ClienteService } from '../services/clienteService';

const clienteService = new ClienteService();

export class ClienteController {
    
    async cadastrar(req: Request, res: Response) {
        try {
            const { nome, documento, telefone, email } = req.body;

            // Validação básica de segurança antes de mandar para o banco
            if (!nome || !documento || !telefone) {
                return res.status(400).json({ error: 'Nome, documento e telefone são obrigatórios.' });
            }

            const novoCliente = await clienteService.criarCliente({ nome, documento, telefone, email });
            return res.status(201).json(novoCliente);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    async listar(req: Request, res: Response) {
        try {
            const clientes = await clienteService.listarClientes();
            return res.status(200).json(clientes);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }
}