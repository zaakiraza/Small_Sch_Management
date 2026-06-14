const StudentDashboard = ({ tasks }) => {
  return (
    <main className="container" style={{padding:'2rem 0'}}>
      <h1>Student Dashboard</h1>
      <div className="tasks" style={{marginTop:'1.5rem'}}>
        <section className="task-list">
          <div className="card">
            <h2>Today's Tasks</h2>
            {tasks.map((task) => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <span>{task.title}</span>
                <button className="btn" style={{padding:'0.4rem 0.8rem'}}>{task.completed ? 'Done' : 'Mark done'}</button>
              </div>
            ))}
          </div>
        </section>
        <aside className="card">
          <h2>Add a new task</h2>
          <p className="muted">Enter a task, then press add to keep learning on track.</p>
          <div className="field">
            <label>Name</label>
            <input type="text" placeholder="Task title" />
          </div>
          <div className="field">
            <label>Description</label>
            <input type="text" placeholder="Short description" />
          </div>
          <button className="btn">Add Task</button>
        </aside>
      </div>
    </main>
  );
};

export default StudentDashboard;