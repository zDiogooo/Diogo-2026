import { estilos } from '../styles/estilos'
import { useState } from 'react'

import Aula07_perfil from './Aula07_perfil'
import Aula09_ListaNomes from './Aula09_ListaNomes'

const Aula09 = () => {
    const [numerosSorteados,setNumerosSorteados] = useState ( [10, 43, 28, 2])
    const [listaPerfis, setListaPerfis] = useState([
        {nome:'Joao', foto: 'https://br.pinterest.com/pin/5277724559434178/'}
    ])

    function botaoSortear() {
        const novoNumero = Math.floor(Math.random() * 60 ) + 1
        setNumerosSorteados([...numerosSorteados,novoNumero])
       
    }

    function botaoExcluir(nr) {
        setNumerosSorteados(numerosSorteados.filter( (numero) => numero !== nr))
        
        
    }


    return (
        <div style={estilos.cardAula}>
            <h2>Aula 09 - Listas e Key</h2>
            <h3>Compreendendo listas e key</h3>
            <hr />

            <button onClick={botaoSortear}>Novo Número</button>


            <h3>Lista de numeros sorteados:</h3>
            {
                numerosSorteados.map((numero,index) => (
                    <p key={index}>{numero}</p>

                ))
            }

            {
                listaPerfis.map((perfil,index)  => (
                   
               
                    <Aula07_perfil key={index}  nome={perfil.nome} foto={perfil.foto}/>

                ))

            }

            <hr />

            <Aula09_ListaNomes />
           

        </div>
    )
}

export default Aula09