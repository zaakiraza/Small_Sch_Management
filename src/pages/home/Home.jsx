const Home = ({ featuredCourses }) => {
    return (
        <main>
          <section className="hero">
            <div className="container hero-inner">
              <div>
                <div className="badge" style={{marginBottom:'1rem',display:'inline-flex',padding:'0.45rem 0.8rem',borderRadius:'999px',background:'rgba(255,255,255,0.12)',color:'white',fontSize:'0.9rem'}}>
                  Featured Learning Hub
                </div>
                <h1 style={{fontSize:'clamp(2rem,4vw,3rem)',marginBottom:'1rem'}}>Learn skills for today and tomorrow.</h1>
                <p className="lead">Explore interactive courses, meet inspiring teachers, and stay on top of your student tasks in one polished dashboard.</p>
                <div style={{marginTop:'1.5rem'}}>
                  <button className="btn">Start Learning</button>
                </div>
              </div>
              <div style={{minWidth:'320px',borderRadius:'24px',overflow:'hidden',boxShadow:'0 20px 60px rgba(15,23,42,0.18)'}}>
                <div style={{background:'linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))',padding:'2rem',height:'100%',display:'grid',placeItems:'center',color:'white'}}>
                  <div style={{textAlign:'center'}}>
                    <div style={{fontSize:'3rem',marginBottom:'0.75rem'}}>🎓</div>
                    <p style={{fontSize:'1rem',lineHeight:1.7}}>A modern student experience for tracking courses, teachers, and success.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="container" style={{padding:'1.5rem 0'}}>
            <h2>Featured Courses</h2>
            <div className="featured-grid" style={{marginTop:'1rem'}}>
              {featuredCourses.map((course) => (
                <div key={course.id} className="card course-card">
                  <img src={course.courseImage} alt={course.courseName} />
                  <div>
                    <h3>{course.courseName}</h3>
                    <div className="meta">Instructor: {course.instructorName} · {course.duration} · ${course.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
    )
}

export default Home;