import { estFilmes } from "../styles/Aula04_filmes"

const Aula04_Filmes = ({ foto, titulo, genero }) => {
    return (
        <div style={estFilmes.conteudo}>
            <div>
                <img style={estFilmes.img} src={foto} alt="foto" />
            </div>

            <h2>{titulo}</h2>
            <p style={estFilmes.genero}>Gênero: {genero}</p>
            <div>
                <button style={estFilmes.btoAss}> Assitir</button>
            </div>

        </div>
    )
}

//tambem da para por os estilos aqui em baixo
1 

export default Aula04_Filmes