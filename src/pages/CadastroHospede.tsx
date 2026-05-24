function CadastroHospede() {

  return (
    <div>

      <h1 style={styles.title}>
        Cadastro de Hóspede
      </h1>

      <div style={styles.formContainer}>

        <input
          type="text"
          placeholder="Nome completo"
          style={styles.input}
        />

        <input
          type="text"
          placeholder="CPF"
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Telefone"
          style={styles.input}
        />

        <input
          type="email"
          placeholder="E-mail"
          style={styles.input}
        />

        <textarea
          placeholder="Dependentes"
          style={styles.textarea}
        />

        <button style={styles.button}>
          Cadastrar Hóspede
        </button>

      </div>

    </div>
  );
}

const styles = {

  title: {
    color: "#071739",
    marginBottom: "25px"
  },

  formContainer: {
    backgroundColor: "#FFF",
    padding: "30px",
    borderRadius: "18px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "18px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
  },

  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #DDD",
    fontSize: "15px"
  },

  textarea: {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #DDD",
    minHeight: "120px",
    fontSize: "15px",
    resize: "none" as const
  },

  button: {
    backgroundColor: "#071739",
    color: "#FFF",
    border: "none",
    padding: "14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px"
  }
};

export default CadastroHospede;