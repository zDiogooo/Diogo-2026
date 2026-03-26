import React from "react";

function Aula09_Nome({ id, ordem, texto, excluirNome }) {
  return (
    <div className="item">
      <p>
        {ordem}.{texto}
      </p>

      <button
        className="btn-excluir"
        onClick={() => excluirNome(id)}
      >
        Excluir
      </button>
    </div>
  );
}

export default Aula09_Nome;