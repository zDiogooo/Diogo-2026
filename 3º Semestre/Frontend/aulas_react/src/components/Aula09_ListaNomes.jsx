import React, { useState } from "react";
import Aula09_Nome from "./Aula09_Nome";
import "../style/Aula09_ListaNomes.css";

function Aula09_ListaNomes() {
  const [listaPresenca, setListaPresenca] = useState([]);
  const [nome, setNome] = useState("");

  function adicionarNome() {
    if (!nome) return;

    const novaPessoa = {
      id: Date.now(),
      texto: nome
    };

    setListaPresenca([...listaPresenca, novaPessoa]);
    setNome("");
  }

  function excluirNome(id) {
    const novaLista = listaPresenca.filter((pessoa) => pessoa.id !== id);
    setListaPresenca(novaLista);
  }

  function limparLista() {
    setListaPresenca([]);
  }

 return (
  <div className="container">
    <h1>Lista de Presença do Churrasco</h1>

    <div className="input-area">
      <input
        type="text"
        placeholder="Digite seu nome e o que vai levar"
        value={nome}
        onChange={(input) => setNome(input.target.value)}
      />

      <button className="btn-adicionar" onClick={adicionarNome}>
        Adicionar
      </button>
    </div>

    <div>
      {listaPresenca.map((pessoa, index) => (
        <Aula09_Nome
          key={pessoa.id}
          id={pessoa.id}
          ordem={index + 1}
          texto={pessoa.texto}
          excluirNome={excluirNome}
        />
      ))}
    </div>

    <button className="btn-limpar" onClick={limparLista}>
      Limpar Lista
    </button>
  </div>
);
}

export default Aula09_ListaNomes;
