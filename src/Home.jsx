

import React from "react";
import "./Home.css";

function Home({ setPage }) {
  return (
    <div className="home-page">

      <nav className="home-navbar">
        <h2 className="brand">
          <span>N+</span> Nutrify
        </h2>

        <div className="home-nav-links">
          <button onClick={() => setPage("Home")}>Home</button>
          <button onClick={() => setPage("Foods")}>Foods</button>
          <button onClick={() => setPage("Track")}>Track</button>
          <button onClick={() => setPage("MyTrack")}>My Track</button>
          <button onClick={() => setPage("Login")}>Login</button>
          <button onClick={() => setPage("Register")}>Register</button>
        </div>
      </nav>

      <main className="home-container">

        <section className="hero-section">
          <div className="hero-content">

            <h1>
              Track Every Meal.
              <br />
              Master Your Nutrition.
            </h1>

            <p>
              Monitor daily calories, protein, carbs, and nutrients
              from Tamil Nadu and modern dishes in one smart dashboard.
            </p>

            <div className="hero-buttons">
              <button
                className="get-started"
                onClick={() => setPage("Foods")}
              >
                Explore Foods
              </button>

              <button
                className="sign-in"
                onClick={() => setPage("Track")}
              >
                Start Tracking
              </button>
            </div>

          </div>
        </section>

        <section className="features">

          <div className="feature-card">
            <h4>DAILY GOAL</h4>
            <h2>2,000 kcal</h2>
          </div>

          <div className="feature-card">
            <h4>MACROS</h4>
            <h2>Protein & Carbs</h2>
          </div>

          <div className="feature-card">
            <h4>DATABASE</h4>
            <h2>Tamil Nadu Foods</h2>
          </div>

          <div className="feature-card">
            <h4>HISTORY</h4>
            <h2>Date-wise Track</h2>
          </div>

        </section>

      </main>
    </div>
  );
}

export default Home;
