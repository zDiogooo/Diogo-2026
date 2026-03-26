import { estilos } from "../style/Estilos";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Aula14 = () => {
   const navigate = useNavigate();
   
    return (
        <div style={estilos.cardAula}>
            <h2> aula 14 - react router - navegação em react</h2>
            <h3>biblioteca de navegação </h3>
            <hr />
            <h3> navegação com link do react router</h3>        
            <Link> pagina principal</Link>
        <Link to='/'> pagina sobre</Link>
        <br />
        <Link to='/sobre'> pagina sobre</Link>
        <br />
        <Link to='/senai'> pagina inesistente</Link>
        <h3> navegação com useNavigate do react router</h3>
        <button onClick={() => navigate('/sobre')}> pagina sobre</button>
       
       <hr />
        <h3> rota dinamica com useParams</h3>
        <button onClick={() => navigate('/perfil/luiz')}> luiz</button>
        <button onClick={() => navigate('/perfil/2')}> perfil 2</button>
        <button onClick={() => navigate('/perfil/3')}> perfil 3</button>
        </div>

    ) 

}
export default Aula14