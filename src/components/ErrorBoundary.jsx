import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error Boundary caught:", error, errorInfo);
  }

  // Tambahkan fungsi baru untuk mereset state error
  handleResetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "2rem", textAlign: "center", color: "red" }}>
          <h2>⚠️ Terjadi kesalahan pada UI</h2>
          <details style={{ whiteSpace: "pre-wrap", marginBottom: "1rem" }}>
            {this.state.error && this.state.error.toString()}
          </details>
          
          {/* GANTI TOMBOL LAMA ANDA DENGAN TOMBOL DI BAWAH INI */}
          <button 
            onClick={this.handleResetError}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#0078d4",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Coba Lagi
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;