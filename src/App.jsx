import React, { useState } from "react";

const JOKE_API_URL = "https://official-joke-api.appspot.com/random_joke";
const ERROR_MESSAGE = "Could not fetch a joke. Try again.";

function JokeApp() {
  const [joke, setJoke] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchJoke() {
    setJoke(null);
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(JOKE_API_URL);
      if (!response.ok) {
        throw new Error(`Joke request failed with status ${response.status}`);
      }

      const result = await response.json();
      if (
        typeof result.setup !== "string" ||
        typeof result.punchline !== "string"
      ) {
        throw new Error("The joke response was incomplete");
      }

      setJoke({ setup: result.setup, punchline: result.punchline });
    } catch (requestError) {
      console.error("Unable to fetch a joke:", requestError);
      setError(ERROR_MESSAGE);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="joke-card" aria-labelledby="page-title">
        <p className="eyebrow">A little laugh, on demand</p>
        <h1 id="page-title">Random Joke</h1>
        <p className="intro">Click the button to fetch a fresh one.</p>

        <button
          className="fetch-button"
          type="button"
          onClick={fetchJoke}
          disabled={isLoading}
        >
          {isLoading ? "Fetching..." : error ? "Try again" : "Fetch joke"}
        </button>

        <div className="result" aria-live="polite" aria-atomic="true">
          {isLoading && <p className="status">Finding a joke for you...</p>}
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}
          {joke && (
            <div className="joke-content">
              <div className="joke-part">
                <h2>Setup</h2>
                <p>{joke.setup}</p>
              </div>
              <div className="joke-part punchline">
                <h2>Punchline</h2>
                <p>{joke.punchline}</p>
              </div>
            </div>
          )}
          {!isLoading && !error && !joke && (
            <p className="empty-message">No joke yet.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default JokeApp;
