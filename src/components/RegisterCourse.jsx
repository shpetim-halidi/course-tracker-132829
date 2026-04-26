export default function RegisterCourse({ onAdd, inputRef }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newCourse = {
            id: Date.now(),
            name: formData.get('name'),
            credits: Number(formData.get('credits')),
            grade: Number(formData.get('grade')),
            attending: formData.get('attending') === 'on',
            difficulty: formData.get('difficulty'),
        };

        if (!newCourse.name.trim()) return alert("Name is required");
        if (newCourse.grade < 5 || newCourse.grade > 10) return alert("Grade must be between 5 and 10");

        onAdd(newCourse);
        e.target.reset();
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Attached the ref here to fix the "unused" warning */}
            <input name="name" ref={inputRef} placeholder="Course Name" required />
            <input name="credits" type="number" placeholder="Credits" required />
            <input name="grade" type="number" placeholder="Grade (5-10)" required />
            <label>Attending <input name="attending" type="checkbox" /></label>
            <select name="difficulty">
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Hard">Hard</option>
            </select>
            <button type="submit">Register</button>
        </form>
    );
}