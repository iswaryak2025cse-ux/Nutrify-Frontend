
import React from "react";
import "./Home.css";

function Home({ setPage }) {
  return (
    <div className="nutrify-home">

      {/* NAVBAR */}
      <nav className="nutrify-navbar">
        <div className="nutrify-logo">
          <span className="logo-icon">N</span>
          <span>NUTRIFY<span className="logo-dot">.</span></span>
        </div>

        <div className="nutrify-nav-links">
          <button className="active" onClick={() => setPage("Home")}>Home</button>
          <button onClick={() => setPage("Foods")}>Foods</button>
          <button onClick={() => setPage("Track")}>Track</button>
        </div>

        <div className="nav-actions">
          <button className="nav-login" onClick={() => setPage("Login")}>
            Login
          </button>
          <button className="nav-register" onClick={() => setPage("Register")}>
            Get Started <span>↗</span>
          </button>
        </div>
      </nav>

      {/* HERO */}
      <main className="nutrify-main">

        <section className="nutrify-hero">

          <div className="hero-left">
            <div className="hero-tag">
              <span className="live-dot"></span>
              YOUR PERSONAL NUTRITION COMPANION
            </div>

            <h1>
              Eat Better.
              <br />
              <span>Live Greener.</span>
              <br />
              Feel Stronger.
            </h1>

            <p>
              Make every meal count. Discover foods, track your daily
              nutrition and build healthier habits with Nutrify.
            </p>

            <div className="hero-actions">
              <button
                className="hero-primary"
                onClick={() => setPage("Track")}
              >
                Start Tracking <span>↗</span>
              </button>

              <button
                className="hero-secondary"
                onClick={() => setPage("Foods")}
              >
                Explore Foods <span>→</span>
              </button>
            </div>

            <div className="hero-note">
              <span className="note-icon">✦</span>
              Your health journey starts with one meal.
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="hero-right">
            <div className="glow-circle"></div>

            <div className="dashboard-preview">

              <div className="preview-top">
                <div>
                  <span className="preview-label">NUTRITION OVERVIEW</span>
                  <h3>Daily Snapshot</h3>
                </div>
                <span className="preview-menu">•••</span>
              </div>

              <div className="calorie-card">
                <div>
                  <span className="small-label">DAILY CALORIES</span>
                  <h2>2,000 <small>kcal</small></h2>
                  <p>Your daily goal</p>
                </div>

                <div className="calorie-ring">
                  <div className="ring-inner">
                    <span>75%</span>
                    <small>GOAL</small>
                  </div>
                </div>
              </div>

              <div className="macro-heading">
                <span>MACRONUTRIENTS</span>
                <span>DAILY GOALS</span>
              </div>

              <div className="macro-item">
                <div className="macro-info">
                  <span className="macro-dot protein"></span>
                  <span>Protein</span>
                  <b>75g</b>
                </div>
                <div className="macro-bar">
                  <span className="protein-fill"></span>
                </div>
              </div>

              <div className="macro-item">
                <div className="macro-info">
                  <span className="macro-dot carbs"></span>
                  <span>Carbs</span>
                  <b>180g</b>
                </div>
                <div className="macro-bar">
                  <span className="carbs-fill"></span>
                </div>
              </div>

              <div className="macro-item">
                <div className="macro-info">
                  <span className="macro-dot fats"></span>
                  <span>Fats</span>
                  <b>55g</b>
                </div>
                <div className="macro-bar">
                  <span className="fats-fill"></span>
                </div>
              </div>

              <div className="preview-footer">
                <span>✦ Small steps. Better habits.</span>
                <span className="footer-status">● DEMO</span>
              </div>

            </div>

            <div className="floating-card">
              <span className="floating-icon">✦</span>
              <div>
                <b>Stay Consistent</b>
                <small>One meal at a time</small>
              </div>
            </div>
          </div>

        </section>

        {/* FEATURES */}
        <section className="nutrify-features">

          <div className="section-heading">
            <div>
              <span className="section-tag">WHAT YOU GET</span>
              <h2>Everything your nutrition needs.</h2>
            </div>
            <p>Simple tools to make healthier choices every day.</p>
          </div>

          <div className="feature-grid">

            <div className="nutri-feature-card">
              <div className="feature-icon">◉</div>
              <span className="feature-number">01</span>
              <h3>Track Nutrition</h3>
              <p>Keep an eye on your daily food intake and nutrition details.</p>
              <button onClick={() => setPage("Track")}>Explore Track ↗</button>
            </div>

            <div className="nutri-feature-card">
              <div className="feature-icon">✿</div>
              <span className="feature-number">02</span>
              <h3>Discover Foods</h3>
              <p>Explore food items and learn about their nutritional values.</p>
              <button onClick={() => setPage("Foods")}>Explore Foods ↗</button>
            </div>

            <div className="nutri-feature-card">
              <div className="feature-icon">⌁</div>
              <span className="feature-number">03</span>
              <h3>Build Better Habits</h3>
              <p>Make mindful food choices and stay consistent with your goals.</p>
              <button onClick={() => setPage("Register")}>Join Nutrify ↗</button>
            </div>

          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="nutrify-cta">
          <div>
            <span className="section-tag">YOUR JOURNEY STARTS HERE</span>
            <h2>Make your next meal a better choice.</h2>
          </div>
          <button onClick={() => setPage("Register")}>
            Get Started <span>↗</span>
          </button>
        </section>

        <footer className="nutrify-footer">
          <div className="nutrify-logo">
            <span className="logo-icon">N</span>
            <span>NUTRIFY<span className="logo-dot">.</span></span>
          </div>
          <p>Eat smart. Live well. © 2026 Nutrify.</p>
        </footer>

      </main>
    </div>
  );
}

export default Home;

