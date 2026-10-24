import * as React from "react";

type State = { error: Error | null; confirmingReset: boolean };

/**
 * Catches any rendering crash so the user sees a recovery screen instead of a
 * blank white window. Uses plain HTML/inline styles only (no theme or store),
 * since those may be what failed.
 */
class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { error: null, confirmingReset: false };

  static getDerivedStateFromError(error: Error): State {
    return { error, confirmingReset: false };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[CommsCenter] UI crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    const button: React.CSSProperties = {
      padding: "10px 18px",
      fontSize: 15,
      fontWeight: 600,
      borderRadius: 6,
      border: "none",
      cursor: "pointer",
      marginRight: 10,
      marginTop: 10,
    };

    return (
      <div
        style={{
          fontFamily: "Segoe UI, Arial, sans-serif",
          background: "#111827",
          color: "#f9fafb",
          minHeight: "100vh",
          padding: 32,
          boxSizing: "border-box",
        }}
      >
        <h1 style={{ color: "#f87171", marginTop: 0 }}>Something went wrong</h1>
        <p style={{ fontSize: 16, maxWidth: 640 }}>
          CommsCenter hit a problem displaying itself, most likely because a setting has a bad value. Your channels,
          API key and sounds have not been touched.
        </p>
        <p style={{ fontFamily: "Consolas, monospace", fontSize: 13, color: "#fca5a5", maxWidth: 720 }}>
          {String(this.state.error.message || this.state.error)}
        </p>

        <div>
          <button
            style={{ ...button, background: "#16a34a", color: "#fff" }}
            onClick={() => window.electron.repairSettings()}
          >
            Repair settings (recommended)
          </button>
          <button style={{ ...button, background: "#374151", color: "#fff" }} onClick={() => window.electron.reload()}>
            Reload
          </button>
        </div>
        <p style={{ fontSize: 13, color: "#9ca3af", maxWidth: 640 }}>
          Repair fixes the WebSocket address, time zone and window layout, and keeps everything else.
        </p>

        <div style={{ marginTop: 24 }}>
          {!this.state.confirmingReset ? (
            <button
              style={{ ...button, background: "#7f1d1d", color: "#fff" }}
              onClick={() => this.setState({ confirmingReset: true })}
            >
              Reset ALL settings...
            </button>
          ) : (
            <>
              <span style={{ marginRight: 10 }}>
                This erases your API key, sounds and layout. Channels and postals are kept. Sure?
              </span>
              <button
                style={{ ...button, background: "#dc2626", color: "#fff" }}
                onClick={() => window.electron.resetAllSettings()}
              >
                Yes, reset everything
              </button>
              <button
                style={{ ...button, background: "#374151", color: "#fff" }}
                onClick={() => this.setState({ confirmingReset: false })}
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
