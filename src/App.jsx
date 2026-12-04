
import { useEffect, useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import SkillCard from "./components/SkillCard";
import Roadmap from "./components/Roadmap";
import "./App.css";

const initialSkills = [
  {
    id: 1,
    name: "HTML",
    description: "Learn the structure of web pages.",
    topics: ["Introduction to HTML", "HTML Tags", "Forms", "Semantic HTML"]
  },
  {
    id: 2,
    name: "CSS",
    description: "Learn to design beautiful websites.",
    topics: ["Introduction to CSS", "Selectors", "Flexbox", "Responsive Design"]
  },
  {
    id: 3,
    name: "JavaScript",
    description: "Learn programming for the web.",
    topics: ["Variables", "Functions", "Arrays", "DOM Manipulation"]
  },
  {
    id: 4,
    name: "React",
    description: "Build interactive user interfaces.",
    topics: ["Introduction to React", "JSX", "Components", "useState"]
  }
];

function App() {
  const [skills, setSkills] = useState(() => {
    const savedSkills = localStorage.getItem("skillpath");
    return savedSkills ? JSON.parse(savedSkills) : initialSkills;
  });

  const [selectedSkill, setSelectedSkill] = useState(null);

  useEffect(() => {
    localStorage.setItem("skillpath", JSON.stringify(skills));
  }, [skills]);

  function handleComplete(skillId, topicName) {
    const updatedSkills = skills.map((skill) => {
      if (skill.id === skillId) {
        return {
          ...skill,
          completed: skill.completed || [],
          topics: skill.topics,
          completed: [
            ...(skill.completed || []).includes(topicName)
              ? skill.completed
              : [...(skill.completed || []), topicName]
          ]
        };
      }
      return skill;
    });

    setSkills(updatedSkills);
  }

  function handleUndo(skillId, topicName) {
    const updatedSkills = skills.map((skill) => {
      if (skill.id === skillId) {
        return {
          ...skill,
          completed: (skill.completed || []).filter(
            (topic) => topic !== topicName
          )
        };
      }
      return skill;
    });

    setSkills(updatedSkills);
  }

  const totalTopics = skills.reduce(
    (total, skill) => total + skill.topics.length,
    0
  );

  const completedTopics = skills.reduce(
    (total, skill) => total + (skill.completed || []).length,
    0
  );

  return (
    <div className="app">
      <Header />

      <main className="container">
        <Dashboard
          totalTopics={totalTopics}
          completedTopics={completedTopics}
          totalSkills={skills.length}
        />

        <section className="skills-section">
          <div className="section-heading">
            <h2>My Learning Paths</h2>
            <p>Select a skill and start learning.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                onClick={() => setSelectedSkill(skill)}
              />
            ))}
          </div>
        </section>

        {selectedSkill && (
          <Roadmap
            skill={skills.find(
              (skill) => skill.id === selectedSkill.id
            )}
            onComplete={handleComplete}
            onUndo={handleUndo}
            onClose={() => setSelectedSkill(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
