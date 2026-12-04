
function Roadmap({ skill, onComplete, onUndo, onClose }) {
  const completed = skill.completed || [];

  return (
    <section className="roadmap panel">
      <div className="roadmap-heading">
        <div>
          <p className="tagline">YOUR LEARNING JOURNEY</p>
          <h2>{skill.name} Roadmap</h2>
        </div>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="roadmap-list">
        {skill.topics.map((topic, index) => {
          const isCompleted = completed.includes(topic);

          return (
            <div className="roadmap-item" key={topic}>
              <div className="topic-number">
                {index + 1}
              </div>

              <div className="topic-info">
                <h3>{topic}</h3>
                <p>
                  {isCompleted ? "Completed" : "Not completed yet"}
                </p>
              </div>

              <button
                className={isCompleted ? "undo-btn" : "complete-btn"}
                onClick={() =>
                  isCompleted
                    ? onUndo(skill.id, topic)
                    : onComplete(skill.id, topic)
                }
              >
                {isCompleted ? "Undo" : "Mark Done"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Roadmap;
