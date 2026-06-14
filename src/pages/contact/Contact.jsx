const Contact = ({ contactInfo }) => {
  const info = contactInfo[0] || {};
  return (
    <main className="container" style={{padding:'2rem 0'}}>
      <h1>Contact Us</h1>
      <div className="card contact-form" style={{marginTop:'1.5rem'}}>
        <div className="field">
          <label>Name</label>
          <input type="text" placeholder="Your full name" />
        </div>
        <div className="field">
          <label>Email</label>
          <input type="email" placeholder="you@example.com" />
        </div>
        <div className="field">
          <label>Message</label>
          <textarea rows="6" placeholder="Write your message here"></textarea>
        </div>
        <button className="btn">Send Message</button>
      </div>
      <div className="card" style={{marginTop:'1.5rem'}}>
        <h2>Office Info</h2>
        <p className="meta">Email: {info.email}</p>
        <p className="meta">Phone: {info.phone}</p>
        <p className="meta">Address: {info.address}</p>
      </div>
    </main>
  );
};

export default Contact;
