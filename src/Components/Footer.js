import React from 'react';
// 'Linkedin' ki jagah 'Briefcase' (Professional) aur 'X' ki jagah 'Share2' (Social)
import { X, Briefcase, Mail, ArrowUpCircle, CodeXml } from 'lucide-react'; 
import "./Footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-elite">
      <div className="footer-glow"></div>
      <div className="footer-container">
        
        <div className="footer-section brand-info">
          <h2 className="footer-logo">Interview<span>IQ</span></h2>
          <p>Master your craft. Ace the interview. Build the future with India's most advanced prep platform.</p>
          <div className="social-links">
            {/* Github replacement */}
            <a href="#"><CodeXml size={20} /></a> 
            {/* Twitter replacement */}
            <a href="#"><X size={20} /></a>
            {/* Linkedin replacement: 'Briefcase' icon is 100% in your list */}
            <a href="#"><Briefcase size={20} /></a>
            {/* Mail is also confirmed */}
            <a href="#"><Mail size={20} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Platform</h4>
          <ul>
            <li><a href="#">Dashboard</a></li>
            <li><a href="#">Prep Modules</a></li>
            <li><a href="#">Mock Exams</a></li>
          </ul>
        </div>

        <div className="footer-section scroll-top-area">
           <button onClick={scrollToTop} className="scroll-btn">
             <ArrowUpCircle size={32} />
           </button>
           <span>Back to Top</span>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 <span>InterviewIQ</span>. Designed for Engineers.</p>
      </div>
    </footer>
  );
}

export default Footer;