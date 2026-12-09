
import React, { Component, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

class AppErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("The app failed to render:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="page">
          <section className="joke-card" role="alert">
            <h1>Something went wrong</h1>
            <p className="intro">
              The page hit an error while loading. Refresh to try again.
            </p>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Missing app mount element with id "root".');
}

createRoot(rootElement).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
);
