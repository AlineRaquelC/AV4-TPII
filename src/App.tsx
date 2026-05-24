import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import Hospedes from "./pages/Hospedes";
import Acomodacoes from "./pages/Acomodacoes";
import Hospedagens from "./pages/Hospedagens";
import CadastroHospede from "./pages/CadastroHospede";
import DetalhesHospede from "./pages/DetalhesHospede";

function App() {
  return (
    <BrowserRouter>

      <Sidebar />

      <div style={styles.pageContainer}>

  <div style={styles.pageContent}>

        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route path="/hospedes" element={<Hospedes />} />

          <Route path="/acomodacoes" element={<Acomodacoes />} />

          <Route path="/hospedagens" element={<Hospedagens />} />

          <Route path="/cadastro-hospede" element={<CadastroHospede />} />

          <Route path="/hospede/:id" element={<DetalhesHospede />} />


    

        </Routes>

      </div>

        <Footer />
        </div>
    </BrowserRouter>
  );
}

const styles = {
  pageContainer: {
    marginLeft: "260px",
    height: "100vh",
    backgroundColor: "#F5F7FA",
    display: "flex",
    flexDirection: "column" as const,
    boxSizing: "border-box" as const
  },

  pageContent: {
    flex: 1,
    padding: "30px",
    overflowY: "auto" as const
  }
};

export default App;

/*
 █████╗ ████████╗██╗      █████╗ ███╗   ██╗████████╗██╗███████╗
██╔══██╗╚══██╔══╝██║     ██╔══██╗████╗  ██║╚══██╔══╝██║██╔════╝
███████║   ██║   ██║     ███████║██╔██╗ ██║   ██║   ██║███████╗
██╔══██║   ██║   ██║     ██╔══██║██║╚██╗██║   ██║   ██║╚════██║
██║  ██║   ██║   ███████╗██║  ██║██║ ╚████║   ██║   ██║███████║
╚═╝  ╚═╝   ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚═╝╚══════╝

              A CIDADE PERDIDA
*/