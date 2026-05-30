import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section bg-[#0f111a] text-white py-20 px-6 text-center">
      <div className="max-w-4xl mx-auto hero-content">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Master the <span className="text-shadow-glow">Technical</span> Interview
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
          The ultimate preparation platform for modern engineers. Access 700+ curated 
          questions, role-specific roadmaps, and real-world mock exams.
        </p>
        <div className="hero-buttons flex flex-col md:flex-row justify-center gap-4">
          <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 btn-primary">
            Get Started Now
          </button>
          <button className="border border-gray-600 hover:border-red-500 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 btn-secondary">
            View Prep Modules
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;