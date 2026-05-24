import { Link } from "react-router-dom";

function Hospedes() {

  const hospedes = [
    {
      id: 1,
      nome: "Ana Beatriz",
      quarto: "101",
      acompanhantes: 2
    },
    {
      id: 2,
      nome: "Carlos Eduardo",
      quarto: "205",
      acompanhantes: 1
    },
    {
      id: 3,
      nome: "Marina Souza",
      quarto: "310",
      acompanhantes: 0
    }
  ];

  return (
    <div>

      <div style={styles.header}>

        <div>
          <h1 style={styles.title}>Hóspedes</h1>

          <p style={styles.subtitle}>
            Hóspedes atualmente hospedados
          </p>
        </div>

        

        <Link to="/cadastro-hospede">

          <button style={styles.button}>
            Novo Hóspede
          </button>

        </Link>

      </div>

      <input
        type="text"
        placeholder="Buscar hóspede..."
        style={styles.search}
      />

      <div style={styles.tableContainer}>

        <table style={styles.table}>

          <thead>
            
            <tr>
              <th style={styles.th}>Nome</th>
              <th style={styles.th}>Quarto</th>
              <th style={styles.th}>Dependentes</th>
              <th style={styles.th}>Ações</th>
            </tr>

          </thead>

          <tbody>

            {hospedes.map((hospede) => (

              <tr key={hospede.id}>
                

                <td style={styles.td}>{hospede.nome}</td>

                <td style={styles.td}>{hospede.quarto}</td>

                <td style={styles.td}>
                  {hospede.acompanhantes}
                </td>

                <td style={styles.td}>
                <Link to={`/hospede/${hospede.id}`}><button style={styles.detailsButton}>
                    Ver Detalhes </button>
                </Link>

                <button style={styles.deleteButton}>
                    Excluir
                </button>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

const styles = {

    

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },

  detailsButton: {
  backgroundColor: "#071739",
  color: "#FFF",
  border: "none",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer"
 },

 actions: {
  display: "flex",
  gap: "10px"
},

deleteButton: {
  backgroundColor: "#B22222",
  color: "#FFF",
  border: "none",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer"
},

  title: {
    color: "#071739",
    fontSize: "32px",
    margin: 0
  },

  subtitle: {
    color: "#666",
    marginTop: "5px"
  },

  button: {
    backgroundColor: "#071739",
    color: "#FFF",
    border: "none",
    padding: "12px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "15px"
  },

  search: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #DDD",
    marginBottom: "25px",
    fontSize: "15px",
    boxSizing: "border-box" as const
  },

  tableContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: "18px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse" as const
  },

  th: {
    textAlign: "left" as const,
    padding: "14px",
    borderBottom: "2px solid #EAEAEA",
    color: "#071739"
  },

  td: {
    padding: "14px",
    borderBottom: "1px solid #F0F0F0"
  }
};

export default Hospedes;