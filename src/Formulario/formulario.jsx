import React, { useState } from "react";

export default function Formulario({ onAgregar }) {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !edad) {
      alert("Completa todos los campos");
      return;
    }
    onAgregar({ nombre, edad });
    setNombre("");
    setEdad("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="number"
        placeholder="Edad"
        value={edad}
        onChange={(e) => setEdad(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}
