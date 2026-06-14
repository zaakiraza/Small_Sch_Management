const Teachers = ({ teachers }) => {
  return (
    <main className="container" style={{padding:'2rem 0'}}>
      <h1>Meet Our Teachers</h1>
      <div className="featured-grid" style={{marginTop:'1.5rem'}}>
        {teachers.map((teacher, index) => (
          <article key={`${teacher.name}-${index}`} className="card teacher-card">
            <img src={teacher.teacherImage} alt={teacher.name} />
            <div>
              <h3>{teacher.name}</h3>
              <div className="meta">Subject: {teacher.subject}</div>
              <div className="meta">Experience: {teacher.experience}</div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Teachers;
