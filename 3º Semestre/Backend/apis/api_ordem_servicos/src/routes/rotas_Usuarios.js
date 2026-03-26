import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get('/usuarios', async (req, res) => {
    try {
        const query = `SELECT * FROM usuarios ORDER BY id_usuario`
        const usuarios = await BD.query(query);
        res.json(usuarios.rows);
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        res.status(500).json({ error: 'Erro ao buscar usuários' });
    }
});

// router.post('/usuarios', async (req, res) => {
//     const { nome, email, senha } = req.body;
//     try {
//         const query = `INSERT INTO usuarios (nome, email, senha) VALUES (${nome}, ${email}, ${senha})`;

//         await BD.query(query);
//         res.status(201).json({ message: 'Usuário inserido com sucesso!' });
//     } catch (error) {
//         console.error('Erro ao cadastrar usuário:', error);
//         res.status(500).json({ error: 'Erro ao cadastrar usuário' });
//     }
// });

router.post('/usuarios', async (req, res) => {
    const { nome, email, senha } = req.body;
    try {
        const comando = `INSERT INTO USUARIOS(nome, email, senha) VALUES ($1, $2, $3)`;
        const valores = [nome, email, senha];

        await BD.query(comando, valores);

        res.status(201).json("Usuário cadastrado com sucesso");
    } catch (error) {
        console.error('Erro ao cadastrar usuário:', error);
        res.status(500).json("Erro interno no servidor");
    }
})

router.put('/usuarios/:id_usuario', async (req, res) => {
    const { id_usuario } = req.params;
    const { nome, email, senha } = req.body;
    try {
        const verificarUsuario = await BD.query(`SELECT * FROM usuarios
            WHERE id_usuario = $1`, [id_usuario]);

        if (verificarUsuario.rows.length === 0) {
            return res.status(400).json("Usuário não encontrado");
        }

        const query = `UPDATE usuarios SET nome = $1, email = $2, senha = $3 WHERE id_usuario = $4`;
        await BD.query(query, [nome, email, senha, id_usuario]);

        res.status(200).json("Usuário atualizado com sucesso");
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json("Erro interno no servidor");
    }
})

router.patch('/usuarios/:id_usuario', async(req, res) => {
    const { id_usuario } = req.params;
    const { nome, email, senha } = req.body;
    try {
       const verificarUsuario = await BD.query(`SELECT * FROM usuarios
            WHERE id_usuario = $1`, [id_usuario]);

        if (verificarUsuario.rows.length === 0) {
            return res.status(400).json("Usuário não encontrado");
        }

        const campos = [];
        const valores = [];
        let contador = 1;

        if (nome !== undefined) {
            campos.push(`nome = $${contador}`);
            valores.push(nome);
            contador++;
        }
        if (email !== undefined) {
            campos.push(`email = $${contador}`);
            valores.push(email);
            contador++;
        }
        if (senha !== undefined) {
            campos.push(`senha = $${contador}`);
            valores.push(senha);
            contador++;
        }

        if (campos.length === 0) {
            return res.status(400).json("Nenhum campo para atualizar");
        }

        valores.push(id_usuario);
        const comando = `UPDATE USUARIOS SET ${campos.join(', ')} WHERE id_usuario = $${contador}`;
        await BD.query(comando, valores);

        return res.status(200).json("Usuário atualizado com sucesso");
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json("Erro interno no servidor" + error.message);
    }
})

router.delete('/usuarios/:id_usuario', async(req, res) => {
    const { id_usuario } = req.params;
    try {
        const verificarUsuario = await BD.query(`SELECT * FROM usuarios
            WHERE id_usuario = $1`, [id_usuario]);

        if (verificarUsuario.rows.length === 0) {
            return res.status(400).json("Usuário não encontrado");
        }

        const verificarOrdem = await BD.query(`SELECT * FROM ordem_servicos WHERE id_usuario = $1`, [id_usuario]);
        if (verificarOrdem.rows.length > 0) {
            return res.status(400).json("Não é possível deletar. O usuár-+io possui ordens de serviço vinculadas.");
        }

        const comando = `DELETE FROM usuarios WHERE id_usuario = $1`;
        await BD.query(comando, [id_usuario]);
        res.status(200).json("Usuário deletado com sucesso");
    } catch (error) {
        console.error('Erro ao deletar usuário:', error.message);
        res.status(500).json("Erro interno no servidor");
    }
})

router.post('/login', async (req, res) => {
    if(!email || !senha) {
        return res.status(400).json("email e senha obrigatórios");
    }
    try {
        const comando = `SELECT id_usuario, nome, email FROM usuarios WHERE email = $1 AND senha = $2`;
        const valores = [email, senha];
        const resultado = await BD.query(comando, valores);

        if (resultado.rows.length === 0) {
            return res.status(401).json("Usuário ou senha incorretos");
        }

        const usuario = resultado.rows[0];

        if(usuario.senha !== senha) {
            return res.status(401).json("Usuário ou senha incorretos");
        }
        
        
        
        res.status(200).json({
           message: "Usuário logado com sucesso",
           id_usuario: usuario.id_usuario,
           id_usuario: usuario.id_usuario,
           nome: usuario.nome,
           email: usuario.email
        });
        });




        export default