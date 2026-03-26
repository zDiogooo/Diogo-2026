import { estilos } from "../styles/estilos";
import jogo from '../assets/jogoNumber.png'

const Aula08 = () => {
    return (
        <div style={estilos.cardAula}>
            <h2>aula 08 - revisão</h2>
            <h3>revisão de conteudo com o jogo numero secreto</h3>
            <a href="https://jogo-numero-secreto-delta-pink.vercel.app/">
                <img src={jogo} style={{ width: '100%' }} />
                link do jogo
            </a>
        </div>
    )
}

export default Aula08;