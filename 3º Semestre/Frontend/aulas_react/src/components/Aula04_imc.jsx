const Aula04_imc = ({nome,peso,altura,cor}) =>{
    
    //let nome = 'joao'
    //let peso = 75
    //let altura = 1.70
    let imc = peso / (altura * altura)

    return (
        <div>
            <h3> calculadora de imc </h3>
            <p> nome: {nome} </p>
            <p> peso: {peso} </p>
            <p> altura: {altura} </p>
            <p> imc: {imc.toFixed(1)} kg/m² </p>

        </div>

    )
}
export default Aula04_imc
