
import React, { useState } from "react";

// Componente Avatar
export function Avatar({ foto }) {
  return (
    <img
      src={foto}
      alt="Foto do usuário"
      style={{
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        objectFit: "cover",
        border: "4px solid #4CAF50"
      }}
    />
  );
}

// Componente InfoUsuario
export function InfoUsuario({ nome, descricao }) {
  return (
    <div>
      <h2 style={{ margin: "10px 0 5px" }}>{nome}</h2>
      <p style={{ color: "gray" }}>{descricao}</p>
    </div>
  );
}

// Componente BotaoSeguir
export function BotaoSeguir() {
  const [seguindo, setSeguindo] = useState(false);

  function alternarSeguir() {
    setSeguindo(!seguindo);
  }

  return (
    <button
      onClick={alternarSeguir}
      style={{
        marginTop: "15px",
        padding: "10px 20px",
        borderRadius: "20px",
        border: "none",
        cursor: "pointer",
        backgroundColor: seguindo ? "#ccc" : "#4CAF50",
        color: seguindo ? "#000" : "#fff",
        fontWeight: "bold",
        transition: "0.3s"
      }}
    >
      {seguindo ? "Seguindo ✅" : "Seguir"}
    </button>
  );
}

// Componente principal (default)
function Aula07_Perfil() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        padding: "30px",
        borderRadius: "15px",
        width: "300px",
        margin: "50px auto",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        backgroundColor: "#fff"
      }}
    >
      <Avatar foto="https://i.pinimg.com/736x/71/f5/69/71f569ad39baef0733e2eaa761056de1.jpg" />
      <InfoUsuario 
        nome="MBAPÉ"
        descricao="Jogado caro"
      />
      <BotaoSeguir />
    </div>
  );
}

export default Aula07_Perfil;
