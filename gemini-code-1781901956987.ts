import { Request, Response } from 'express';
import { AgendamentoService } from '../services/agendamentoService';

const agendamentoService = new AgendamentoService();

export class AgendamentoController {
    
    async agendar(req: Request, res: Response) {
        try {
            const { cliente_id, veiculo_id, data_hora, motivo_visita, observacoes } = req.body;

            if (!cliente_id || !veiculo_id || !data_hora || !motivo_visita) {
                return res.status(400).json({ error: 'Todos os campos estruturais da agenda são obrigatórios.' });
            }

            const novoAgendamento = await agendamentoService.criarAgendamento({
                cliente_id, veiculo_id, data_hora, motivo_visita, observacoes
            });

            return res.status(201).json(novoAgendamento);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    async listar(req: Request, res: Response) {
        try {
            const agenda = await agendamentoService.listarAgenda();
            return res.status(200).json(agenda);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }
}