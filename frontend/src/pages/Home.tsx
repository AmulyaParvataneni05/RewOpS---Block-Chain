import React from "react";
import "../styles/style.css";

const Home: React.FC = () => {
  return (
    <main className="container">
      <section className="hero">
        <div className="overlay"></div>
        <ul className="circles">
          <li></li><li></li><li></li><li></li><li></li>
          <li></li><li></li><li></li><li></li><li></li>
        </ul>
        <div className="hero-content">
          <h1>
            Rewarding Open-Source with <span>Aptos + Move</span>
          </h1>
          <p>
            Upvote, earn points, and celebrate unique contributions. Duplicate
            ideas still get 10% to keep the momentum.
          </p>
          <div className="hero-actions">
            <a href="/submit" className="btn accent">
              Submit Contribution
            </a>
            <button id="refreshBtn" className="btn ghost">
              Refresh
            </button>
          </div>
        </div>
      </section>

      <section id="feed" className="grid"></section>

      <section className="leaderboard card glass">
        <h2>🏆 Leaderboard</h2>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Points</th>
            </tr>
          </thead>
          {/*
          <tbody id="leaderboardList">
            <tr>
              <td>Alice</td>
              <td>120</td>
            </tr>
            <tr>
              <td>Bob</td>
              <td>95</td>
            </tr>
            <tr>
              <td>Charlie</td>
              <td>80</td>
            </tr>
          </tbody>
  */}
        </table>
      </section>
    </main>
  );
};

export default Home;