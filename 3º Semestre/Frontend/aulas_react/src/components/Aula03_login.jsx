import { useState } from 'react'

const Aula03_login = () => {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')

    return (

        <div style={estilos.loginConteudo}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcaN6f38sQfuiMYqKtuYzLHCtQfiIH9dNEEQ&s" height="50px" alt=" " />
            <h2>Login</h2>
            <div style={estilos.grupoInput}>
                <label style={estilos.label}>Email </label>
                <input type="text" placeholder="Digite seu email" style={estilos.input} />
            </div>
            <div style={estilos.grupoInput}>
                <label style={estilos.label}>Senha</label>
                <input type="password" placeholder="Digite sua senha" style={estilos.input} />
            </div>


                <button style={estilos.botao}>Entrar</button>
        </div>
    )
}

/** @type {{ [key: string]: import('react').CSSProperties }} **/
const estilos = {
    loginConteudo: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '300px',
        margin: '10px auto',
        backgroundColor: '#fff',
        padding: '20px',
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px',
        gap: '10px',


    },
    logo: {
        height: '50px',
    },
    label: {
        display: 'block',
        fontWeight: 'bold',

    },
    input: {
        width: '100%',
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '4px',
    },
    botao: {
        width: '100%',
        backgroundColor: '#ff0000',
        color: '#fff',
        padding: '10px',
        border: 'none',
        borderRadius: '4px',
        marginTop: '10px',
    },
    grupoInput: {
        width: '100%',
    },
}

export default Aula03_login
