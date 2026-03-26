import { estilos } from "../styles/Estilos"

const Aula05_exercicio = () => {
    function botaoClique() {
        alert('Você clicou no Botão')
        console.log('Evento onClick');

    };
    function alteracao(event) {
        console.log(event.target.value)
    };
    function entradaMouse(event) {
        event.target.style.backgroundColor = '#0091ff'
    };
    function saidaMouse(event) {
        event.target.style.backgroundColor = '#00ff37'
    };
    function coresSimbolos(event) {
        if (event.key == 'p') {
            event.target.style.color = '#6c6161'
        }
        if (event.key == 'y') {
            event.target.style.color = '#5b9349aa'
        }
        if (event.key == 'v') {
            event.target.style.color = '#ac4040'
        }
        if (event.key == 'g') {
            event.target.style.color = '#3d99ad'
        }
        if (event.key == 'a') {
            event.target.style.color = '#301cb2'
        }
        if (event.key == '+') {
            event.target.style.fontSize = '60px'
        }
        if (event.key == '-') {
            event.target.style.fontSize = '8px'
        }
    }

    return (
        <div style={estilos.cardAula}>
            <h2>Exercícios</h2>
            <hr />

            <p>Evento onClick - Clique dousuário em qualquer elemento HTML</p>
            <p onClick={botaoClique} style={estilos2.botao}>Clique Aqui</p>
            <p onClick={() => alert('Clique no Botâo 2')} style={estilos2.botao}>Clique no Botão 2</p>
            <hr />

            <p>Evento onChange - Clique dousuário em qualquer elemento HTML</p>
            <input type="text" style={{ margin: 10, padding: 10, width: 500 }} placeholder="Digite algo" onChange={alteracao} />
            <hr />

            <p>Eventos onMouseEnter e onMouseLeave - Quadrado que muda de cor</p>
            <p style={{ textAlign: 'center' }}>Passe o mouse </p>
            <p onMouseEnter={entradaMouse} onMouseLeave={saidaMouse} style={estilos2.quadrado}></p>
            <hr />

            <p>Evento onKeyDown </p>
            <input type="text" style={{ margin: 10, padding: 10, width: 500 }} placeholder="selecione e aperte uma tecla" onKeyDown={(event) => alert(event.key)} />
            <hr />

            <p> Evento onKeyDown1 </p>
            <input type="text" style={{ margin: 10, padding: 10, width: 500 }}
                onClick={(event) => alert(`Escreva as letras a,p,v,y,g ou os símbolos + , -.
                    Tudo digitado vai ser exibido no console `, event.target.style.backgroundColor = '#f6c5ff')}
                onKeyDown={coresSimbolos}
                onChange={alteracao}
                onMouseEnter={(event) => event.target.style.backgroundColor = '#a9de64'}
                onMouseLeave={(event) => event.target.style.backgroundColor = '#ffffff'} />

        </div>
    )
}
const estilos2 = {
    botao: {
        borderRadius: 10,
        backgroundColor: '#ff4a4a',
        textAlign: 'center',
        cursor: 'pointer',
        margin: 10,
        padding: 10
    },
    quadrado: {
        borderRadius: 10,
        margin: 10,
        padding: 10,
        height: 40
    }
}

export default Aula05_exercicio