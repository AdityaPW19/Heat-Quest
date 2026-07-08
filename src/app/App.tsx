import { useApplySettings } from "../hooks/useApplySettings";
import { ErrorBoundary } from "./ErrorBoundary";
import { GameShell } from "../game/GameShell";

export function App() {
  useApplySettings();
  return (
    <div className="app-stage">
      <ErrorBoundary>
        <GameShell />
      </ErrorBoundary>
    </div>
  );
}
