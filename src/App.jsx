import { useState } from 'react';
import './App.css';

// 1. The hardcoded array of courses
const initialCourses = [
  { id: 1, name: "Client Side Programming", credits: 6, grade: 9, attending: true, difficulty: "Moderate" },
  { id: 2, name: "Database Systems", credits: 5, grade: 4, attending: false, difficulty: "Hard" },
  { id: 3, name: "Web Design", credits: 4, grade: 9, attending: true, difficulty: "Easy" }
];

function App() {
  const [courses, setCourses] = useState(initialCourses);

  return (
      <div className="App">
        {/* 2. Display student info */}
        <h1>John Doe</h1>
        <p>Student ID: 211234</p>
        <p>The courses below are my enrolled courses for this semester:</p>

        {/* 3. Render the list of courses */}
        <div className="course-list">
          {courses.map((course) => (
              <div key={course.id} className="course-item">
                <h3>{course.name}</h3>
                <p>Credits: {course.credits}</p>
                <p>Grade: {course.grade}</p>
                <p>Attending: {course.attending ? "Yes" : "No"}</p>
                <p>Difficulty: {course.difficulty}</p>
              </div>
          ))}
        </div>
      </div>
  );
}

export default App;