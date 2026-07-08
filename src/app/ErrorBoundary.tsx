import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Heat Quest crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: 32,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            height: "100%",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 48 }}>🧪</div>
          <h2>Oops! The lab needs a reset.</h2>
          <button
            style={{
              minHeight: 56,
              borderRadius: 999,
              background: "#ff9f45",
              fontWeight: 800,
              padding: "0 24px",
            }}
            onClick={() => window.location.reload()}
          >
            Restart
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
