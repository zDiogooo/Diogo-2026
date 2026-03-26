import { estilos } from "../style/Estilos.jsx";
import Aula04_Filmes from "./Aula04_Filmes.jsx";
import Aula04_imc from "./Aula04_imc";
const Aula04 = () => {
    return (
        <div style={estilos.cardAula}>
            <h2> aula 04 - props</h2>
            <h3>conceitos básicos e configurações do ambiante </h3>
            <p>criando componentes reutilizaveis</p>
            <Aula04_imc nome='joao' peso={75} altura={1.70}cor = 'vermelho'/>
            <Aula04_imc nome='nariga' peso={55} altura={1.60} cor = 'azul'/>
            <Aula04_imc nome='pedro lucca' peso={40} altura={1.90} cor = 'amarelo'/>

            
            <Aula04_Filmes titulo='taxi driver' genero='acao' imagem='https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg'/>
            <Aula04_Filmes titulo='o silencio dos inocentes' genero='terror' imagem='https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg'/>
            <Aula04_Filmes titulo='scarface' genero='acao' imagem='https://m.media-amazon.com/images/M/MV5BZjRjNDIzNjUtNjJhZi00ZTQ5LWJmNjQtMzE1NTIyNzA0ODhhXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg'/>
        
        </div>
    ) 

}
export default Aula04           