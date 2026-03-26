import express from 'express';
import {BD, testarConexao } from './db.js';
import rotas_Usuarios from './src/routes/rotas_Usuarios.js';



import swaggerUI from 'swagger-ui-express';
import documentação from './config/swagger.js';

const app = express();
app.use(express.json());
app.use('/swagger', swaggerUI.serve, swaggerUI.setup(documentação));


app.use(rotas_Usuarios);
app.get('/', async (req, res) => {
   // res.status(200).json("API Funcionando");
   res.redirect('/swagger');
});


const porta = 3000;
app.listen(porta, () => {
    console.log(`Servidor http://localhost:${porta}`);
});