describe("Fetch Joke App", () => {
  const url = "https://x-fetch-joke-virid.vercel.app/";
  const jokeUrl = "https://v2.jokeapi.dev/joke/Any?type=single";

  beforeEach(() => {
    cy.visit(url);
  });

  it("loads the page and shows heading & button", () => {
    cy.contains("h1", "Random Joke").should("be.visible");
    cy.contains("button", "Fetch joke")
      .should("be.visible")
      .and("not.be.disabled");
    cy.contains("Click the button to fetch a fresh one.").should("be.visible");
  });

  it("fetches and displays a joke (stubbed API)", () => {
    cy.intercept("GET", jokeUrl, {
      statusCode: 200,
      body: {
        error: false,
        category: "Misc",
        type: "single",
        joke: "Why do programmers prefer dark mode? Because light attracts bugs!",
      },
    }).as("getJoke");

    cy.contains("button", "Fetch joke").click();
    cy.wait("@getJoke");

    cy.contains(
      "Why do programmers prefer dark mode? Because light attracts bugs!",
    ).should("be.visible");
  });

  it("disables button during loading and re-enables after", () => {
    cy.intercept("GET", jokeUrl, {
      delay: 800,
      statusCode: 200,
      body: {
        error: false,
        category: "Misc",
        type: "single",
        joke: "Mock single joke",
      },
    }).as("getJokeSlow");

    cy.contains("button", "Fetch joke").click().should("be.disabled");
    cy.contains("button", "Fetching...").should("exist");
    cy.wait("@getJokeSlow");
    cy.contains("button", "Fetch joke").should("not.be.disabled");
  });

  it("shows error and allows retry", () => {
    cy.intercept("GET", jokeUrl, {
      statusCode: 500,
      body: { error: true },
    }).as("getJokeFail");

    cy.contains("button", "Fetch joke").click();
    cy.wait("@getJokeFail");
    cy.contains("Could not fetch a joke. Try again.").should("be.visible");
    cy.contains("button", "Try again").should("be.visible");
  });
});
