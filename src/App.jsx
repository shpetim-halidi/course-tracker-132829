import { useState, useCallback, useRef } from 'react';
import StudentCard from './components/StudentCard';
import RegisterCourse from './components/RegisterCourse';

function App() {
  const [courses, setCourses] = useState([
    { id: 1, name: "Client Side Programming", credits: 6, grade: 9, attending: true, difficulty: 'Moderate' }
  ]);

  // Ref removed type annotations to fix red underline
  const nameInputRef = useRef(null);

  // useCallback memoizes the function for performance
  // I decided to memoize this because it prevents child component re-renders
  // when the parent state (courses) has not changed, ensuring efficiency.
  const addCourse = useCallback((newCourse) => {
    setCourses((prev) => [...prev, newCourse]);
  }, []);

  return (
      <div>
        <h1>Shpetim Halidi</h1>
        <p>Student ID: 132829</p>
        <p>These are my enrolled courses for this semester:</p>

        {courses.map((c) => <StudentCard key={c.id} course={c} />)}

        <hr />
        <h2>Register New Course</h2>
        {/* Pass the ref to the child component */}
        <RegisterCourse onAdd={addCourse} inputRef={nameInputRef} />
      </div>
  );
}

export default App;