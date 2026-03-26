import '../style/Aula03.css'
import { estilos } from '../style/Estilos'
import Aula03_login from './Aula03_login'

const Aula03 = () => {
    return (
        <div style={estilos.cardAula}>
            <h2> aula 03 - \Componentes e estilização</h2>
            <h3>criação de componetes reutilizaveis e suas estilizações  </h3>
            <p>aprendendo a criar e reutilizar componentes e estilizaçao para melhorar a ui </p>

            <hr />
            <p className="texto"> css externo</p>
            <p className="descricao">  a forma mais simples e classica de estilização</p>

            <hr />
            <p style={{ color: 'blues', fontWeight: 'bold' }} >estilização inline</p>
            <p style={{ fontstyle: 'italic' }}>estilos aplicados diretamente nos elementos como objetos</p>

            <hr />
            <p style={estilos.titulomodulo}>css modules</p>
            <p style={estilos.descricaoModulo}> css modularizado é a forma mais comum para mobile</p>

            <hr />
            <Aula03_login />
        </div>
    )

}


export default Aula03