import { Link } from "react-router-dom";

function Hospedagens() {

  const hospedagens = [
    {
      id: 1,
      hospede: "Ana Beatriz",
      quarto: "205",
      acomodacao: "Casal Luxo",
      checkin: "20/05/2026",
      checkout: "25/05/2026",
      status: "Ativa"
    },
    {
      id: 2,
      hospede: "Carlos Eduardo",
      quarto: "101",
      acomodacao: "Solteiro Simples",
      checkin: "18/05/2026",
      checkout: "22/05/2026",
      status: "Finalizada"
    },
    {
      id: 3,
      hospede: "Família Oliveira",
      quarto: "310",
      acomodacao: "Família Luxo",
      checkin: "21/05/2026",
      checkout: "28/05/2026",
      status: "Ativa"
    }
  ];

  return (
    <div>

      <div style={styles.header}>

        <h1 style={styles.title}>
          Hospedagens
        </h1>

        <button style={styles.newButton}>
          Nova Hospedagem
        </button>

      </div>

      <input
        type="text"
        placeholder="Buscar hospedagem..."
        style={styles.search}
      />

      <div style={styles.grid}>

        {hospedagens.map((hospedagem) => (

          <div key={hospedagem.id} style={styles.card}>

            <div>

              <h2 style={styles.name}>
                {hospedagem.hospede}
              </h2>

              <p style={styles.room}>
                Quarto {hospedagem.quarto} • {hospedagem.acomodacao}
              </p>

            </div>

            <div style={styles.infoContainer}>

              <span>
                Check-in: {hospedagem.checkin}
              </span>

              <span>
                Check-out: {hospedagem.checkout}
              </span>

            </div>

            <div style={styles.statusContainer}>

              <span style={{
                ...styles.status,
                backgroundColor:
                  hospedagem.status === "Ativa"
                    ? "#1E8E3E"
                    : "#666"
              }}>
                {hospedagem.status}
              </span>

            </div>

            <div style={styles.actions}>

              <Link to={`/hospedagem/${hospedagem.id}`}>

                <button style={styles.detailsButton}>
                  Ver Detalhes
                </button>

              </Link>

              <button style={styles.deleteButton}>
                Excluir
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

const styles = {

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px"
  },

  title: {
    color: "#071739"
  },

  newButton: {
    backgroundColor: "#071739",
    color: "#FFF",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer"
  },

  search: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #DDD",
    marginBottom: "30px",
    fontSize: "15px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "25px"
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: "18px",
    padding: "25px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column" as const,
    gap: "18px"
  },

  name: {
    color: "#071739",
    marginBottom: "8px"
  },

  room: {
    color: "#666"
  },

  infoContainer: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
    color: "#444"
  },

  statusContainer: {
    display: "flex"
  },

  status: {
    color: "#FFF",
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: "bold"
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },

  detailsButton: {
    backgroundColor: "#071739",
    color: "#FFF",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  deleteButton: {
    backgroundColor: "#B22222",
    color: "#FFF",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Hospedagens;