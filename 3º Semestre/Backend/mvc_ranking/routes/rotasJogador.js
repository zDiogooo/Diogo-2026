import express from 'express';
import jogadorController from '../controllers/jogadorController.js';    

const router = express.Router();

// rota para listar os jogadores
router.get('/jogadores', jogadorController.listar);

// rota para adicionar pontos
router.post('/jogadores', jogadorController.adicionarPontos);

router.post('/jogadores', jogadorController.adicionar);

export default router;
