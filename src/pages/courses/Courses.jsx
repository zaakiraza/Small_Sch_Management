const Courses = ({ courses }) => {
  return (
    <main className="container" style={{ padding: "2rem 0" }}>
      <h1>Course Catalog</h1>
      <div className="featured-grid" style={{ marginTop: "1.5rem" }}>
        {courses.map((course) => (
          <article key={course.id} className="card course-card">
            <img src={course.courseImage} alt={course.courseName} />
            <div>
              <h3>{course.courseName}</h3>
              <div className="meta">Instructor: {course.instructorName}</div>
              <div className="meta">Duration: {course.duration}</div>
              <div className="meta">Price: ${course.price}</div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Courses;
