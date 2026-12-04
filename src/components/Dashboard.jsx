
function Dashboard({ totalTopics, completedTopics, totalSkills }) {
  const progress = totalTopics === 0
    ? 0
    : Math.round((completedTopics / totalTopics) * 100);

  return (
    <section className="dashboard">
      <p className="tagline">YOUR PERSONAL LEARNING SPACE</p>

      <h1>Build your skills, one step at a time.</h1>

      <p className="dashboard-text">
        Follow your roadmap and track your learning progress.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{totalSkills}</h2>
          <p>Total Skills</p>
        </div>

        <div className="stat-card">
          <h2>{totalTopics}</h2>
          <p>Total Topics</p>
        </div>

        <div className="stat-card">
          <h2>{completedTopics}</h2>
          <p>Completed Topics</p>
        </div>
      </div>

      <div className="progress-box">
        <div className="progress-heading">
          <h3>Overall Progress</h3>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
