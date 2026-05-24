import { Link } from "react-router-dom";

function Acomodacoes() {

  const acomodacoes = [
    {
      id: 1,
      numero: "101",
      tipo: "Solteiro Simples",
      capacidade: 1,
      status: "Livre",
      diaria: "R$ 120,00"
    },
    {
      id: 2,
      numero: "205",
      tipo: "Casal Luxo",
      capacidade: 2,
      status: "Ocupado",
      diaria: "R$ 350,00"
    },
    {
      id: 3,
      numero: "310",
      tipo: "Família Luxo",
      capacidade: 5,
      status: "Reservado",
      diaria: "R$ 580,00"
    },
    {
      id: 4,
      numero: "402",
      tipo: "Família Simples",
      capacidade: 4,
      status: "Livre",
      diaria: "R$ 420,00"
    }
  ];

  return (
    <div>

      <div style={styles.header}>

        <h1 style={styles.title}>
          Acomodações
        </h1>

        <button style={styles.newButton}>
          Nova Acomodação
        </button>

      </div>

      <input
        type="text"
        placeholder="Buscar acomodação..."
        style={styles.search}
      />

      <div style={styles.grid}>

        {acomodacoes.map((acomodacao) => (

          <div key={acomodacao.id} style={styles.card}>

            <div>

              <h2 style={styles.roomNumber}>
                Quarto {acomodacao.numero}
              </h2>

              <p style={styles.type}>
                {acomodacao.tipo}
              </p>

            </div>

            <div style={styles.infoContainer}>

              <span>
                Capacidade: {acomodacao.capacidade} pessoa(s)
              </span>

              <span>
                {acomodacao.diaria}
              </span>

            </div>

            <div style={styles.statusContainer}>

              <span style={{
                ...styles.status,
                backgroundColor:
                  acomodacao.status === "Livre"
                    ? "#1E8E3E"
                    : acomodacao.status === "Ocupado"
                    ? "#B22222"
                    : "#C9A227"
              }}>
                {acomodacao.status}
              </span>

            </div>

            <div style={styles.actions}>

              <Link to={`/acomodacao/${acomodacao.id}`}>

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
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px"
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: "18px",
    padding: "25px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column" as const,
    gap: "18px",
    transition: "0.2s"
  },

  roomNumber: {
    color: "#071739",
    marginBottom: "6px"
  },

  type: {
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

export default Acomodacoes;