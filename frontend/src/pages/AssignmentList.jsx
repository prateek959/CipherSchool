import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AssignmentList() {

  const [assignments, setAssignments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    fetch("http://localhost:5000/assignments")
      .then(res => res.json())
      .then(data => setAssignments(data))
      .catch(err => console.log(err));

  }, []);

  const getDifficultyClass = (difficulty) => {
    if (difficulty === "Easy") return "easy";
    if (difficulty === "Medium") return "medium";
    if (difficulty === "Hard") return "hard";
  };

  return (
    <div className="container">

      <h2>SQL Assignments</h2>

      {assignments.map((assignment) => (

        <div
          key={assignment._id}
          className="assignment-card"
          onClick={() => navigate(`/assignment/${assignment._id}`)}
        >

          <div className="assignment-card__title">
            {assignment.title}
          </div>

          <div className="assignment-card__desc">
            {assignment.description}
          </div>

          <span
            className={`assignment-card__difficulty ${getDifficultyClass(assignment.difficulty)}`}
          >
            {assignment.difficulty}
          </span>

        </div>

      ))}

    </div>
  );
}

export default AssignmentList;