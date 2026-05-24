function Footer() {
  return (
    <footer style={styles.footer}>
      Atlantis © 2026 — Sistema de Gestão Hoteleira
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "40px",
    backgroundColor: "#071739",
    color: "#F5F5F5",
    padding: "16px",
    textAlign: "center" as const,
    fontSize: "14px",
    fontFamily: "Poppins, sans-serif"
  }
};

export default Footer;