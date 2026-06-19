import { Router } from 'express';
import { VeiculoController } from '../controllers/veiculoController';

const router = Router();
const veiculoController = new VeiculoController();

router.post('/', veiculoController.cadastrar);
router.get('/cliente/:clienteId', veiculoController.listarPorCliente);

export default router;