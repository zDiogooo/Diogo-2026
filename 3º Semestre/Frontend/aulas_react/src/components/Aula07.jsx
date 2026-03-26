import { estilos } from "../style/Estilos";
import Aula07_Perfil from "./Aula07_perfil";

const Aula07 = () => {
    return (
        <div style={estilos.cardAula}>
            <h2> aula 07 - introdução ao react router dom</h2>
            <h3>conceitos básicos e configurações do ambiante </h3>
            <p>aprendemos os fundamentos do react, a criação e o conhecimento da estrutura do primeiro projeto</p>
         
         <Aula07_Perfil />
        
        </div>

    );
};

export default Aula07;