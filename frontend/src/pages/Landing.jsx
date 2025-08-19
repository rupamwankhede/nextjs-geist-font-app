import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="landing">
      <div className="hero">
        <h1>WanderLog</h1>
        <p>Your modern travel blog and itinerary planner.</p>
        <div className="actions">
          <Link className="btn primary" to="/signup">Get Started</Link>
          <Link className="btn" to="/blog">Explore Blog</Link>
        </div>
      </div>
      <div className="card newsletter">
        <h3>Subscribe</h3>
        <form className="row" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Email address" required />
          <button className="btn">Subscribe</button>
        </form>
      </div>
    </div>
  );
}

