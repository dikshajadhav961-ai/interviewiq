import React from 'react';

const featuresData = [
  {
    title: "Role-Based Paths",
    desc: "Customized tracks for Full Stack, Backend, and Frontend roles.",
    icon: "🚀"
  },
  {
    title: "700+ Questions",
    desc: "A massive database of technical questions vetted by industry experts.",
    icon: "📚"
  },
  {
    title: "Mock Assessments",
    desc: "Timed simulations to prepare you for high-pressure environments.",
    icon: "⏱️"
  }
];

const Features = () => {
  return (
    <section className="features bg-[#0f111a] py-20 px-6">
      <div className="features-grid">
        {featuresData.map((f, i) => (
          <div key={i} className="feature-card bg-[#1a1d29] p-8 rounded-xl border border-gray-800 transition-all cursor-default">
            <div className="text-4xl mb-4 icon-float">{f.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
            <p className="text-gray-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;