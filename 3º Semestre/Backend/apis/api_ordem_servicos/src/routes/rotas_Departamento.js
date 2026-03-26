import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();


// LISTAR DEPARTAMENTOS
router.get('/departamentos', async (req, res) => {
  try {

    const query = 'SELECT * FROM departamentos ORDER BY id_departamento';
    const departamentos = await BD.query(query);

    res.status(200).json(departamentos.rows);

  } catch (error) {
    console.error('Erro ao buscar departamentos:', error.message);
    res.status(500).json({ error: 'Erro ao listar departamentos' });
  }
});


// CADASTRAR DEPARTAMENTO
router.post('/departamentos', async (req, res) => {

  const { nome, descricao } = req.body;

  try {

    const comando = `
      INSERT INTO departamentos (nome, descricao)
      VALUES ($1, $2)
      RETURNING *
    `;

    const valores = [nome, descricao];

    const resultado = await BD.query(comando, valores);

    res.status(201).json(resultado.rows[0]);

  } catch (error) {
    console.error('Erro ao cadastrar departamento:', error.message);
    res.status(500).json({ error: 'Erro ao cadastrar departamento' });
  }

});

export default router;