import express from 'express';
import cors from 'cors';
import clienteRoutes from './routes/clienteRoutes';
import veiculoRoutes from './routes/veiculoRoutes';
import agendamentoRoutes from './routes/agendamentoRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Registro de todas as rotas do Plano Padrão
app.use('/api/clientes', clienteRoutes);
app.use('/api/veiculos', veiculoRoutes);
app.use('/api/agendamentos', agendamentoRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Servidor da oficina rodando na porta ${PORT}`);
});