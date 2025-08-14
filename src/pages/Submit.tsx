import React from "react";
import "../styles/style.css";
import { wallet, registerProfile } from "../lib/rewopsApi";

const Submit: React.FC = () => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      // Collect form data
      const formData = new FormData(e.currentTarget);
      const name = String(formData.get("name") || "");
      const github = String(formData.get("github") || "");
      const email = String(formData.get("email") || "");
      const website = String(formData.get("website") || "");
      const bio = String(formData.get("bio") || "");

      // Ensure wallet connected
      let account = await wallet.account();
      if (!account) {
        await wallet.connect();
        account = await wallet.account();
      }

      // Call Move contract
      const txHash = await registerProfile(name, github, email, website, bio);

      alert(`✅ Profile submitted! Transaction hash: ${txHash}`);

    } catch (err) {
      console.error(err);
      alert(`❌ Failed to submit profile: ${err}`);
    }
  };

  return (
    <main className="container">
      <section className="card">
        <h1>Create Your Profile</h1>
        <form id="submitForm" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              className="input"
              name="name"
              required
              maxLength={120}
              placeholder="Eg. Alice Johnson"
            />
          </label>

          <label>
            GitHub Username or URL
            <input
              className="input"
              name="github"
              required
              placeholder="Eg. alice-github or https://github.com/alice"
            />
          </label>

          <label>
            Email
            <input
              className="input"
              name="email"
              type="email"
              required
              placeholder="alice@example.com"
            />
          </label>

          <label>
            Website
            <input
              className="input"
              name="website"
              type="url"
              placeholder="https://alice.dev"
            />
          </label>

          <label>
            Bio
            <textarea
              className="textarea"
              name="bio"
              rows={5}
              placeholder="Tell us about yourself"
              required
            ></textarea>
          </label>

          <div className="muted">
            All details will be stored on-chain in your profile.
          </div>

          <button className="btn" type="submit">
            Submit to Chain
          </button>
          <button className="btn secondary" type="button">
            Back to Home
          </button>
        </form>
      </section>
    </main>
  );
};

export default Submit;
