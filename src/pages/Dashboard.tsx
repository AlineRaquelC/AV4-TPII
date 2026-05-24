function Dashboard() {
  return (
    <div>

      <h1 style={styles.title}>Dashboard</h1>

      <div style={styles.cardsContainer}>

        <div style={styles.card}>
          <h2 style={styles.cardNumber}>128</h2>
          <p style={styles.cardText}>Hóspedes</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardNumber}>42</h2>
          <p style={styles.cardText}>Acomodações</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardNumber}>27</h2>
          <p style={styles.cardText}>Hospedagens Ativas</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardNumber}>89%</h2>
          <p style={styles.cardText}>Taxa de Ocupação</p>
        </div>

      </div>

    </div>
  );
}

const styles = {
  title: {
    fontSize: "32px",
    marginBottom: "30px",
    color: "#071739",
    fontFamily: "Poppins, sans-serif"
  },

  cardsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px"
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "18px",
    padding: "25px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
  },

  cardNumber: {
    fontSize: "36px",
    margin: 0,
    color: "#0B1F4D"
  },

  cardText: {
    marginTop: "10px",
    color: "#666",
    fontSize: "16px"
  }
};

export default Dashboard;