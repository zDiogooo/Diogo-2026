import logoReact from '../assets/react.svg'
import '../style/Cabecalho.css'

const Cabecalho = ( {aula}) => {
    return (
        <header className="cabecalho">
            <img src={logoReact} alt="" />
            <div>
                <h1> SENAI - Desenvolvimento de sistemas</h1>
                <p> aulas de front end</p>
            </div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcaN6f38sQfuiMYqKtuYzLHCtQfiIH9dNEEQ&s"/>
        </header>
    )
}

export default Cabecalho 