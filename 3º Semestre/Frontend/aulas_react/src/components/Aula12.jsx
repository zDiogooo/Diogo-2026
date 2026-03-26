import { estilos } from "../style/Estilos";

const Aula12 = () => {
  
  const buscarDados = async () => {
  try {
  
    const res = await fetch("https://dog.ceo/api/breeds/image/random");
    const dados = await res.json();
    console.log(dados.message);
    setImagem(dados.message);
  } catch (error) {
    console.log(error);
  }
};
  
    return (
    <div style={estilos.cardAula}>
      <h2>aula 12 - consumo de api</h2>
      <h3>aprendendo a utilizar api</h3>
      <hr />

      <p>imagem de cachorro</p>

      <img src="" width={300} />

      <button>exibir imagem</button>
    </div>
  );
}

async function exibirImagem() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random");
  const json = await res.json();
  console.log(json.message);
}   


export default Aula12; 
