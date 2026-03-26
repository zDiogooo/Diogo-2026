import { useState } from "react";
import { estilos } from "../style/Estilos";

const Aula12_CEP = () => {

  const [cep, setCep] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");

  const buscarCEP = async () =>  
    const cep = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    const dados = await cep.json();
    console.log(dados);
    setLogradouro(dados.logradouro);
    setBairro(dados.bairro);
    setCidade(dados.localidade);
    setEstado(dados.uf);
  };

  return (
    <div style={estilos.cardAula}>
      <h2>Aula 12 - Busca de CEP</h2>
      <h3>Consumindo uma API</h3>
      <hr />
      <input
        type="text"
        placeholder="Digite o CEP"
        value={cep}
        onChange={(e) => setCep(e.target.value)}
      />
      <button onClick={buscarCEP}>Buscar</button>
      <p>Logradouro: {logradouro}</p>
      <p>Bairro: {bairro}</p>
      <p>Cidade: {cidade}</p>
      <p>Estado: {estado}</p>
    </div>
  );
};  
    