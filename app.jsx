import React from "react";

function ProductCard({ name, price, status }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{name}</h3>
      <p>Price: ${price}</p>
      <p>Status: {status}</p>
    </div>
  );
}

export default function App() {
  return (
    <div style={styles.container}>
    <h2 style={styles.heading}>Products List</h2>
    <div style={styles.list}>
      <ProductCard name="Wireless Mouse" price={25.99} status="In Stock" />
      <ProductCard name="Keyboard" price={45.5} status="Out of Stock" />
      <ProductCard name="Monitor" price={199.99} status="In Stock" />
    </div>
    </div>
  );
}

const styles = {
  container: {
    border: "1px solid black",
    padding: "20px",
    margin: "20px",
  },
  heading: {
    textAlign: "center",
    fontWeight: "bold",
  },
  list: {
    display: "flex",
    justifyContent: "center",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "16px",
    margin: "10px",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  title: {
    fontWeight: "bold",
  },
};