import React, { useEffect, useState } from "react";
import "./Home.css";

const Home = () => {
  const [counts, setCounts] = useState({
    questions: 0,
    exams: 0,
  });

  // 🔥 ANIMATED COUNTERS
  useEffect(() => {
    let q = 0;
    let e = 0;

    const interval = setInterval(() => {
      if (q < 700) q += 10;
      if (e < 50) e += 1;

      setCounts({ questions: q, exams: e });

      if (q >= 700 && e >= 50) clearInterval(interval);
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">

      {/* ================= HERO ================= */}
      <section className="hero">
        <h1>
          Crack Interviews Like a <span>Pro 🚀</span>
        </h1>
        <p>
          Practice real interview questions, get instant feedback, and level up
          your skills faster than ever.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Start Now</button>
          <button className="btn-secondary">Explore</button>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="stats">
        <div className="stat-card">
          <h2>{counts.questions}+</h2>
          <p>Questions</p>
        </div>

        <div className="stat-card">
          <h2>{counts.exams}+</h2>
          <p>Mock Exams</p>
        </div>
      </section>

      {/* ================= LIVE PREVIEW ================= */}
      <section className="live-preview">
        <h2>Live Interview Experience</h2>

        <div className="preview-card">
          <p className="question">
            What is React Virtual DOM?
          </p>

          <textarea placeholder="Type your answer..." />

          <button className="btn-primary">Submit Answer</button>

          <div className="feedback">
            AI Feedback: <span>Good explanation but missing diffing concept ⚡</span>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="testimonials">
        <h2>What Users Say 💬</h2>

        <div className="testimonial-grid">
          <div className="testimonial">
            <p>
              “This platform helped me crack my first internship in 2 weeks!”
            </p>
            <span>- Aditi</span>
          </div>

          <div className="testimonial">
            <p>
              “Feels like real interview practice. Way better than YouTube.”
            </p>
            <span>- Rahul</span>
          </div>

          <div className="testimonial">
            <p>
              “The feedback system is insane. I improved so fast.”
            </p>
            <span>- Kunal</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;