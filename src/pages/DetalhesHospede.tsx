function DetalhesHospede() {

  return (
    <div>

      <h1 style={styles.title}>
        Detalhes do Hóspede
      </h1>

      <div style={styles.card}>

        <div style={styles.infoGroup}>
          <strong>Nome:</strong>
          <span>Ana Beatriz</span>
        </div>

        <div style={styles.infoGroup}>
          <strong>Check-in:</strong>
          <span>20/05/2026</span>
        </div>

        <div style={styles.infoGroup}>
          <strong>Check-out:</strong>
          <span>25/05/2026</span>
        </div>

        <div style={styles.infoGroup}>
          <strong>Acomodação:</strong>
          <span>Luxo Master</span>
        </div>

        <div style={styles.infoGroup}>
          <strong>Dependentes:</strong>
          <span>2</span>
        </div>

        <div style={styles.infoGroup}>
          <strong>Telefone:</strong>
          <span>(11) 99999-9999</span>
        </div>

        <div style={styles.infoGroup}>
          <strong>E-mail:</strong>
          <span>ana@email.com</span>
        </div>

        <div style={styles.buttonContainer}>

          <button style={styles.editButton}>
            Editar Hóspede
          </button>

          <button style={styles.finishButton}>
            Finalizar Hospedagem
          </button>

        </div>

      </div>

    </div>
  );
}

const styles = {

  title: {
    color: "#071739",
    marginBottom: "25px"
  },

  card: {
    backgroundColor: "#FFF",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column" as const,
    gap: "18px"
  },

  infoGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "6px",
    borderBottom: "1px solid #EEE",
    paddingBottom: "12px"
  },

  buttonContainer: {
    display: "flex",
    gap: "15px",
    marginTop: "20px"
  },

  editButton: {
    backgroundColor: "#071739",
    color: "#FFF",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  },

  finishButton: {
    backgroundColor: "#B22222",
    color: "#FFF",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  }
};

export default DetalhesHospede;
