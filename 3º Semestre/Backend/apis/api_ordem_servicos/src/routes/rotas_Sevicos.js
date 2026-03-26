import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();


// LISTAR DEPARTAMENTOS
router.get('/servicos', async (req, res) => {
  try {

    const query = 'SELECT * FROM servicos ORDER BY id_servicos';
    const servicos = await BD.query(query);

    res.status(200).json(servicos.rows);

  } catch (error) {
    console.error('Erro ao buscar servicos:', error.message);
    res.status(500).json({ error: 'Erro ao listar servicos' });
  }
});


// CADASTRAR DEPARTAMENTO
router.post('/servicos', async (req, res) => {

  const { nome, descricao } = req.body;

  try {

    const comando = `
      INSERT INTO servicos (nome, descricao)
      VALUES ($1, $2)
      RETURNING *
    `;

    const valores = [nome, descricao];

    const resultado = await BD.query(comando, valores);

    res.status(201).json(resultado.rows[0]);

  } catch (error) {
    console.error('Erro ao cadastrar servicos:', error.message);
    res.status(500).json({ error: 'Erro ao cadastrar servicos' });
  }

});

router.put ('/servicos/:id_servicos', async (req, res) => {

  const { id_servicos } = req.params;
  const { nome, descricao } = req.body;

  try {

    const comando = `
      UPDATE servicos
      SET nome = $1, descricao = $2
      WHERE id_servicos = $3
      RETURNING *
    `;

    const valores = [nome, descricao, id_servicos];

    const resultado = await BD.query(comando, valores);

    res.status(200).json(resultado.rows[0]);

  } catch (error) {
    console.error('Erro ao atualizar servicos:', error.message);
    res.status(500).json({ error: 'Erro ao atualizar servicos' });
  }
})
export default router;