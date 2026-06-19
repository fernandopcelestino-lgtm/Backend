import express from 'express';
import cors from 'cors';
import clienteRoutes from './routes/clienteRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para permitir que o Frontend acesse a API de qualquer lugar da internet
app.use(cors());

// Middleware para fazer o servidor entender formato JSON (dados enviados via internet)
app.use(express.json());

// Rotas da API
app.use('/api/clientes', clienteRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Servidor da oficina rodando na porta ${PORT}`);
});