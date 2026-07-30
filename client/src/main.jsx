import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="boot-error">
          <h1>App failed to render</h1>
          <p>React started, but a runtime error stopped the UI from loading.</p>
          <pre>{String(this.state.error.message || this.state.error)}</pre>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);

async function bootstrap() {
  try {
    const { default: App } = await import("./App.jsx");

    root.render(
      <React.StrictMode>
        <AppErrorBoundary>
          <App />
        </AppErrorBoundary>
      </React.StrictMode>,
    );
  } catch (error) {
    root.render(
      <div className="boot-error">
        <h1>App failed to start</h1>
        <p>The frontend loaded, but the application entrypoint threw an error.</p>
        <pre>{String(error.message || error)}</pre>
      </div>,
    );
  }
}

bootstrap();
