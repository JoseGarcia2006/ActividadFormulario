import React from "react";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.title}>App ejemplo Nacho</h1>
    </nav>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    backgroundColor: "#282c34",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "center", // centramos el título
    alignItems: "center",
    color: "#fff",
    zIndex: 1000,
  },
  title: {
    margin: 0,
    fontSize: "24px",
  },
};
