import React, { useState, useEffect } from "react";
import "./App.css";
function TituloDinamico() {
  const [titulo, setTitulo] = useState("");
  // Atualiza o título da página sempre que o estado 'titulo' muda
  useEffect(() => {
    document.title = titulo === "" ? "Título Dinâmico" : titulo;
  }, [titulo]); // Dependência: 'titulo'
  return (
    <div style={{ textAlign: "center", marginTop: 50, padding: "20px" }}>
      <h1>Título Dinâmico</h1>
      <input
        type="text"
        placeholder="Digite algo..."
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        style={{ padding: 8, width: "100%", maxWidth: 300, marginBottom: 20 }}
      />
      <p>Texto digitado: {titulo || "Nenhum texto digitado ainda."}</p>
    </div>
  );
}
export default TituloDinamico;
