import React from "react";

export default function Tabla({ datos }) {
  return (
    <table border="1" cellPadding="5" cellSpacing="0">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Edad</th>
        </tr>
      </thead>
      <tbody>
        {datos.length > 0 ? (
          datos.map((item, index) => (
            <tr key={index}>
              <td>{item.nombre}</td>
              <td>{item.edad}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="2" style={{ textAlign: "center" }}>No hay datos</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
