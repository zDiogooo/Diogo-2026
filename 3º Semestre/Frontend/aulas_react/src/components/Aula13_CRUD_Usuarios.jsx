import { useState } from "react"
import { useEffect } from "react";

const Aula13_CRUD_Usuarios = () => {

    const [listaUsuarios, setListaUsuarios] = useState([])

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
   

    function botaoAdicionar() {
        const novoUsuario = {
            nome: nome,
            email: email,
            senha: senha,
        }
        const novaListaUsuarios = [...listaUsuarios, novoUsuario]
        setListaUsuarios(novaListaUsuarios)
        localStorage.setItem("vetorListaUsuarios", JSON.stringify(novaListaUsuarios))
       

        setNome("")
        setEmail("")
        setSenha("")
       
    }
    useEffect(() => {
        buscarDados()

    },  [])

    async function buscarDados(){
        try{
            const resposta = await fetch('http://10.130.42.68:3001/produtos')
            const dados = await resposta.json()
            setListaUsuarios(dados)

        }catch (Erro){
            console.error ('Erro ao carregar os dados', Erro.message)
        }
    }



    const adicionarUsuarios = () => {

        const novoUsuario = {
            nome,
            email,
            senha
        }

        const novaLista = [...listaUsuarios, novoUsuario]

        setListaProdutos(novaLista)

        localStorage.setItem("Usuarios", JSON.stringify(novaLista))

        setNome("")
        setEmail("")
        setSenha("")
       
    }


    return (

        <div style={estilos.container}>

            <h1>Cadastro de Usuarios</h1>

            <input
                type="text"
                style={estilos.input}
                placeholder="Nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

            <input
                type="email"
                style={estilos.input}
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="Senha"
                style={estilos.input}
                placeholder="Senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />
       

            <button style={estilos.botao} onClick={adicionarUsuarios}>
                Adicionar Usuario
            </button>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>


                </div>

        </div>
)
}


const estilos = {

    container: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",

    },

    input: {
        padding: "8px"
    },

    botao: {
        color: "white",
        backgroundColor: "red",
        padding: "10px",
        borderRadius: "8px"
    }
}


export default Aula13_CRUD_Usuarios;