
function SkillCard({ skill, onClick }) {
  const completed = skill.completed || [];

  const progress = Math.round(
    (completed.length / skill.topics.length) * 100
  );

  return (
    <div className="skill-card">
      <div className="skill-icon">
        {skill.name.charAt(0)}
      </div>

      <h3>{skill.name}</h3>

      <p>{skill.description}</p>

      <div className="card-progress">
        <div className="card-progress-heading">
          <span>Progress</span>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <p className="topic-count">
        {completed.length} / {skill.topics.length} topics completed
      </p>

      <button onClick={onClick}>
        View Roadmap
      </button>
    </div>
  );
}

export default SkillCard;
