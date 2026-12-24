import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error("App error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "system-ui, sans-serif", background: "#fafaf8", color: "#1f2328" }}>
          <div style={{ maxWidth: 520, textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎁</div>
            <h1 style={{ fontSize: 28, margin: "0 0 12px", fontFamily: "Georgia, serif" }}>Something went wrong</h1>
            <p style={{ color: "#666", lineHeight: 1.7, margin: "0 0 24px" }}>
              We hit an unexpected error. Please refresh the page. If you were opening a gift link, ask the sender to share it again.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{ padding: "14px 28px", background: "#1E5FFF", color: "#fff", border: "none", borderRadius: 999, fontWeight: 700, fontSize: 16, cursor: "pointer" }}
            >
              Refresh page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
