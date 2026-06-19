import { Router } from 'express';
import { AgendamentoController } from '../controllers/agendamentoController';

const router = Router();
const agendamentoController = new AgendamentoController();

router.post('/', agendamentoController.agendar);
router.get('/', agendamentoController.listar);

export default router;