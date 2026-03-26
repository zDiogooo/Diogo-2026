import { estilos } from "../styles/Estilos"
import Aula05_exercicio from "./Aula05_exercicio"

const Aula05 = () => {
    function botaoClique() {
        alert('Você clicou no Botão')
        console.log('Evento onClick');

    };
    function alteracao(event) {
        alert(event.target.value)
    };
    function entradaMouse(event) {
        console.log('Mouse entrou');
        event.target.style.backgroundColor = '#0091ff'
    };
    function saidaMouse(event) {
        console.log('Mouse saiu');
        event.target.style.backgroundColor = '#00ff37'
    };
    function alterarCor(event) {
        if (event.key == 'a') {
            event.target.style.backgroundColor = '#653eff'
        }
        if (event.key == 'v') {
            event.target.style.backgroundColor = '#01ffb7'
        }
        if (event.key == 'c') {
            event.target.style.backgroundColor = '#929292'
        }
        if (event.key == 'r') {
            event.target.style.backgroundColor = '#610d64'
        }
    }

    return (
        <div style={estilos.cardAula}>
            <h2>Aula 05 - Eventos de um componete</h2>
            <h3>Os eventos são fundamentais para criar interatividade em aplicações</h3>
            <hr />
            <p>Evento onClick - Clique dousuário em qualquer elemento HTML</p>
            <p onClick={botaoClique}>Clique Aqui</p>
            <p onClick={() => alert('Clique no Botâo 2')}>Este é outro parágrafo clicável, mas com Arrow function</p>
            <hr />
            <p onDoubleClick={() => alert('Duplo Clique')}>Este é um parágrafo que recebe um duplo clique</p>
            <hr />
            <p>Evento onChange - funciona sempre que um campo de entrada é alterado</p>
            <input type="text" placeholder="Digite algo..." onChange={alteracao} />
            <select name="" id="" onChange={alteracao}>
                <option value="1a">1º A EM</option>
                <option value="1b">1º B EM</option>
                <option value="2a">2º A EM</option>
                <option value="2b">2º B EM</option>
                <option value="3a">3º A EM</option>
                <option value="3b">3º B EM</option>
            </select>
            <hr />
            <p>Evento onMouseEnter/ onMouseLeave </p>
            <p onMouseEnter={entradaMouse} onMouseLeave={saidaMouse} >Passe o mouse aqui</p>
            <hr />
            <p>Evento onKeyDown - Aciona um evento quando pressiona a tecla</p>
            <input type="text" onKeyDown={(event) => alert(event.key)} />
            <hr />
            <p>Evento onKeyDown</p>
            <input type="text" onKeyDown={(event) => alert(event.key)} />
            <input type="text" onKeyDown={alterarCor}
                placeholder="a-azul, v-verde, r-roxa, c-cinza" />

                <hr />
            <Aula05_exercicio />
        
        </div>
    )
}

export default Aula05