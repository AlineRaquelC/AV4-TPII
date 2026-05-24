import { Link } from "react-router-dom";
import logo from "../assets/logo-horizontal.png";
import logoIcon from "../assets/logo-icon.png";

function Sidebar() {
  return (
    <div style={styles.sidebar}>

      <div style={styles.logoContainer}>
        <img src={logo} alt="Atlantis" style={styles.logo} />
      </div>

      <nav style={styles.nav}>

        <Link to="/" style={styles.link}>
          Dashboard
        </Link>

        <Link to="/hospedes" style={styles.link}>
          Hóspedes
        </Link>

        <Link to="/acomodacoes" style={styles.link}>
          Acomodações
        </Link>

        <Link to="/hospedagens" style={styles.link}>
          Hospedagens
        </Link>

      </nav>

      <div style={styles.footerLogo}>
        <img
          src={logoIcon}
          alt="Atlantis"
          style={styles.footerLogoImage}
        />
      </div>

    </div>
  );
}

const styles = {
  sidebar: {
    width: "260px",
    height: "100vh",
    backgroundColor: "#071739",
    position: "fixed" as const,
    left: 0,
    top: 0,
    display: "flex",
    flexDirection: "column" as const,
    padding: "25px",
    boxSizing: "border-box" as const,
    borderRight: "1px solid rgba(255,255,255,0.1)"
  },

  logoContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "50px"
  },

  logo: {
    width: "180px",
    objectFit: "contain" as const
  },

  nav: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "15px"
  },

  link: {
    textDecoration: "none",
    color: "#F5F5F5",
    backgroundColor: "#0B1F4D",
    padding: "14px",
    borderRadius: "12px",
    fontFamily: "Poppins, sans-serif",
    fontSize: "16px",
    transition: "0.3s"
  },

  footerLogo: {
    marginTop: "auto",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: "20px"
  },

  footerLogoImage: {
    width: "90px",
    opacity: 0.35,
    transition: "0.3s"
  }
};

export default Sidebar;