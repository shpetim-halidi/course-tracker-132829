export default function StudentCard({ course }) {
    return (
        <div className="card">
            <h3>{course.name}</h3>
            <p>Credits: {course.credits} | Difficulty: {course.difficulty}</p>
            {/* Conditional Indicators */}
            {course.grade < 50 && !course.attending && <b style={{color: 'red'}}>⚠️ AT RISK</b>}
            {course.grade >= 85 && <b style={{color: 'green'}}>⭐ DISTINCTION ELIGIBLE</b>}
        </div>
    );
}