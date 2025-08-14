import React from "react";
import "../styles/style.css";

const Contribution: React.FC = () => {
  return (
    <main className="container">
      <section id="contribCard" className="card glass"></section>
      <div className="actions">
        <button id="upvoteBtn" className="btn primary">▲ Upvote</button>
        <button id="claimBtn" className="btn ghost">Claim Points</button>
      </div>
      <section className="card glass">
        <h2>Similar submissions</h2>
        <div id="similar" className="list"></div>
      </section>
    </main>
  );
};

export default Contribution;