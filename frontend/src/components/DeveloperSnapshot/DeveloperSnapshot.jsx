import "./DeveloperSnapshot.css";

function DeveloperSnapshot() {
  return (
    <section className="snapshot">

      <h2>Developer Snapshot</h2>

      <div className="identity-card">

        <h3>Current Identity</h3>

        <p>AI Engineer in Progress</p>

      </div>

      <div className="stats">

        <div className="stat-card">

          <span>Repositories</span>

          <h3>14</h3>

        </div>

        <div className="stat-card">

          <span>Primary Language</span>

          <h3>Python</h3>

        </div>

        <div className="stat-card">

          <span>Documentation</span>

          <h3>Improving ↑</h3>

        </div>

      </div>

      <div className="reflection">

        <h3>Reflection</h3>

        <p>

          Your projects show a clear shift towards
          AI-driven software development.

        </p>

      </div>

    </section>
  );
}

export default DeveloperSnapshot;