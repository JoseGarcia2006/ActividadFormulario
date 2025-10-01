import React, { useState } from "react";
import Navbar from "./Formulario/navbar";
import Formulario from "./Formulario/formulario";
import Tabla from "./Formulario/tabla";

function App() {
  const [datos, setDatos] = useState([]);

  const agregarDato = (nuevoDato) => {
    setDatos([...datos, nuevoDato]);
  };

  return (
    <div>
      <Navbar />

      <h2 style={{ textAlign: "center", marginTop: "20px" }}>Gestión de Datos</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
        <Formulario onAgregar={agregarDato} />
        <Tabla datos={datos} />
      </div>
    </div>
  );
}

export default App;
