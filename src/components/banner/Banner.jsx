import "./Banner.css";

function Banner({ data }) {
  return (
    <div className="banner">
     
      <h2 className="section-title">Courses</h2>
      {data.courses.map((item, index) => (
        <div key={index} className="card course-card">
          <h3 className="card-title">{item.title}</h3>
          <p className="card-text">{item.category}</p>
        </div>
      ))}

     +
      <h2 className="section-title">Tasks</h2>
      {data.tasks.map((item, index) => (
        <div key={index} className="card task-card">
          <p className="card-title">{item.subject}</p>
          <small className="card-text">{item.date}</small>
        </div>
      ))}


      <h2 className="section-title">Scores</h2>
      {data.scores.map((item, index) => (
        <div key={index} className="card score-card">
          <span className="card-title">{item.subject}</span>
          <b className="score">{item.score}</b>
        </div>
      ))}

      <h2 className="section-title">Assignments</h2>
      {data.assignments.map((item, index) => (
        <div key={index} className="card assignment-card">
          <p className="card-title">{item.subject}</p>
          <small className="card-text">{item.status}</small>
        </div>
      ))}
    </div>
  );
}

export default Banner;
