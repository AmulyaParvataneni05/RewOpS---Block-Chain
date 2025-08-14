import React from "react";
import "../styles/style.css";

const Profile: React.FC = () => {
  return (
    <main className="container grid-2">
      <section className="card glass">
        <h1>Wallet</h1>
        <div className="wallet-info">
            <p>Name:</p>
            <p>Points: </p>
            {/*
          <p>Name : Alice</p>
          <p>Points : 300 </p>
  */}
        </div>
      </section>

      <section className="card glass">
        <h2 className="submit-profile">📄 My Submissions</h2>
        <div id="mine" className="submission-list">
          <div className="submission-card">
            <h3 className="submission-title">Project </h3>
            <p><strong>Points Earned:</strong> </p>
            <p><strong>Date:</strong> </p>
            <p><strong>Status:</strong> </p>
            <p className="submission-desc">
              
            </p>
          </div>
{/*
          <div className="submission-card">
            <h3 className="submission-title">Quiz Master</h3>
            <p><strong>Points Earned:</strong> 90</p>
            <p><strong>Date:</strong> 10 Aug 2025</p>
            <p><strong>Status:</strong> ⏳ Pending Review</p>
            <p className="submission-desc">
              An online multiplayer quiz app built with MERN stack.
            </p>
          </div>

          <div className="submission-card">
            <h3 className="submission-title">Data Visualizer</h3>
            <p><strong>Points Earned:</strong> 120</p>
            <p><strong>Date:</strong> 8 Aug 2025</p>
            <p><strong>Status:</strong> ❌ Rejected</p>
            <p className="submission-desc">
              A dashboard to display IoT sensor data in real time.
            </p>
          </div>
*/}
        </div>
      </section>
    </main>
  );
};

export default Profile;