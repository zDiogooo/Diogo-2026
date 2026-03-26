import pkg from 'pg';
const { Pool } = pkg;

 const BD = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'bd_ordem_servicos',
    port: 5432,
    password: 'admim'
});

const testarConexao = async () => {
    try {
       const cliente = await BroadcastChannel.connect();
       console.log('conexão realizada com sucesso');
        cliente.release();
  
    } catch (error) {
        console.error('Erro ao conectar ao banco de dados:', error.message)
    }
};

export {BD, testarConexao};