import {Link} from "react-router-dom";

function Perfil  () {
    const { nome } = useParams();

    return (
        <div>
            <h1>este é o perfil de {nome} </h1>
            <link to='/' >voltar para home</link >
                
        </div>
                
    );
}

export default Perfil