import { Router } from 'express';
import { ClienteController } from '../controllers/clienteController';

const router = Router();
const clienteController = new ClienteController();

// Quando o frontend enviar dados via POST para /api/clientes, aciona o cadastro
router.post('/', clienteController.cadastrar);

// Quando o frontend pedir um GET para /api/clientes, lista todos
router.get('/', clienteController.listar);

export default router;