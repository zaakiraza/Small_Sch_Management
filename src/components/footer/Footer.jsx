import { Link } from "react-router-dom";    

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="col">
          <h3>Uni Courses</h3>
          <p className="muted">
            Learn from industry-expert teachers and hands-on courses.
          </p>
        </div>
        <div className="col">
          <h4>Quick Links</h4>
          <ul className="muted">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/courses">Courses</Link>
            </li>
            <li>
              <Link to="/teachers">Teachers</Link>
            </li>
          </ul>
        </div>
        <div className="col">
          <h4>Follow</h4>
          <div className="socials">
            <a href="#">FB</a>
            <a href="#">TW</a>
            <a href="#">IG</a>
          </div>
        </div>
      </div>
      <div
        style={{
          textAlign: "center",
          marginTop: 16,
          color: "rgba(255,255,255,0.7)",
        }}
      >
        © {new Date().getFullYear()} Uni Courses. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
