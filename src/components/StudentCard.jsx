export default function StudentCard({ course }) {
    return (
        <div style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h3>{course.name}</h3>
            <p>Credits: {course.credits} | Difficulty: {course.difficulty}</p>
            <p>Grade: {course.grade}</p>
            <p>Attending: {course.attending ? "Yes" : "No"}</p>

            {/* Conditional Indicators */}
            {course.grade < 50 && course.attending === false && (
                <p style={{ color: 'red' }}><strong>Status: At risk</strong></p>
            )}
            {course.grade >= 85 && (
                <p style={{ color: 'green' }}><strong>Status: Eligible for distinction</strong></p>
            )}
        </div>
    );
}