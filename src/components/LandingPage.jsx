import React, { useState } from "react";
import "./LandingPage.css";
import peopleImg from "../assets/hero-image.png"
import googleLogo from "../assets/Google.png"
import claudeLogo from "../assets/claude.png";
import deepseekLogo from "../assets/deepseek.png";
import geminiLogo from "../assets/gemini.png";
import gradioLogo from "../assets/gradio.png";
import copilotLogo from "../assets/copilot.png";
import star from "../assets/star.png"
import img1 from "../assets/white1.png"
import img2 from "../assets/blue2.jpg"
import img3 from "../assets/share.png"
import img4 from "../assets/email.png"
import img5 from "../assets/candidates.png"
import img6 from "../assets/Employers.jpg"
import img7 from "../assets/Institutions.jpg"
import img8 from "../assets/tick.png"
import img9 from "../assets/container.png"
import img10 from "../assets/left.png"
import img11 from "../assets/right.png"
import img12 from "../assets/watermark.png"
 
 
const LandingPage = () => {
    return (
        <div className="page">
            {/* Header */}
            <header className="header">
                <span className="logo">EduHire</span>
                <div className="header-actions">
                    <button className="btn-text">Log In</button>
                    <button className="btn-primary">Get Started</button>
                </div>
            </header>
 
            {/* Hero */}
            <section className="hero">
                <div className="hero-inner">
 
                    <div className="hero-content">
 
                        <span className="badge">
                            ● NOW POWERED BY AI 2.0
                        </span>
 
                        <h1 className="hero-title">
                            Bridging <span className="accent-text">Ambition</span> with
                            <br />
                           <span className="opportunity-text">Opportunity.</span>
                        </h1>
 
                          <p className="hero-desc">
                              Empowering the next generation of talent by connecting high-performing
                              <br />
                              candidates with industry-leading organizations through AI-driven matching.
                         </p>
 
 
                        <div className="hero-social-proof">
 
                            <div className="avatar-stack">
                                
                                <img src={img9} alt="Container" />
                            
                                
                            </div>
 
                            <span className="social-proof-text">
                                Join 50k+ professionals hired this month
                            </span>
 
                        </div>
 
                    </div>
 
                    <div className="hero-image-container">
                        <img
                            src={peopleImg}
                            alt="Hero"
                            className="hero-image"
                        />
                    </div>
 
                </div>
            </section>
 
            {/* Trusted by */}
            <section className="trusted">
 
                <p className="trusted-label">
                    TRUSTED BY INDUSTRY LEADERS
                </p>
 
                <div className="trusted-wrapper">
 
                    <button className="carousel-btn">
                        <img src={img10} alt="left" />
                    </button>
 
                    <div className="trusted-logos">
                        {[
                            { name: "Google", src: googleLogo },
                            { name: "Claude", src: claudeLogo },
                            { name: "DeepSeek", src: deepseekLogo },
                            { name: "Gemini", src: geminiLogo },
                            { name: "Gradio", src: gradioLogo },
                            { name: "Copilot", src: copilotLogo },
                        ].map((logo) => (
                            <img
                                key={logo.name}
                                src={logo.src}
                                alt={logo.name}
                                className="trusted-logo"
                            />
                        ))}
                    </div>
 
                    <button className="carousel-btn">
                      <img src={img11} alt="right" />
                    </button>
 
                </div>
 
            </section>
 
            {/* Solutions */}
            <section className="solutions">
                <div className="solutions-heading">
                    <h2>Tailored Solutions for Everyone</h2>
                    <p>
                        Seamlessly connecting talent, growth, and institutional
                        excellence with a modern, human-centric approach.
                    </p>
                </div>
 
                <div className="solutions-grid">
                    {[
                        {
                            title: "For Candidates",
                            desc: "Accelerate your career growth with AI-powered job matching and direct access to top-tier hiring managers across the globe.",
                            points: ["Personalized Job Alerts", "AI Resume Optimization"],
                            cta: "Get Started",
                            img:img5,
                        },
                        {
                            title: "For Employers",
                            desc: "Build a sustainable talent pipeline with automated screening and high-precision sourcing tools designed for modern recruitment.",
                            points: ["Instant Talent Sourcing", "Hiring Analytics Dashboard"],
                            cta: "Start Hiring",
                            img:img6,
                        },
                        {
                            title: "For Institutions",
                            desc: "Streamline placement tracking and strengthen industry partnerships with a centralized hub for student success and alumni engagement.",
                            points: ["Placement Success Metrics", "Corporate Network Access"],
                            cta: "Partner with Us",
                            img:img7,
                        },
                    ].map((card) => (
                        <div key={card.title} className="solution-card">
                            <img src={card.img} alt="" className="solution-icon" />
                            <h3>{card.title}</h3>
                            <p>{card.desc}</p>
                            <ul>
                                {card.points.map((p) => (
                                    <li key={p}>
                                        <span className="check"><img src={img8} alt="" /></span>
                                        {p}
                                    </li>
                                ))}
                            </ul>
                            <a href="#" className="solution-link">
                                {card.cta} →
                            </a>
                        </div>
                    ))}
                </div>
            </section>
 
            {/* Stats */}
            <section className="stats-wrapper">
                <div className="stats-band">
                    {[
                        ["500k+", "Jobs Posted Annually"],
                        ["10k+", "Hiring Partners"],
                        ["95%", "Placement Rate"],
                    ].map(([stat, label]) => (
                        <div key={label} className="stat-item">
                            <p className="stat-number">{stat}</p>
                            <p className="stat-label">{label}</p>
                            <span className="stat-line"></span>
                        </div>
                    ))}
                </div>
            </section>
 
            {/* Testimonials */}
            <section className="testimonials">
 
                <p className="testimonials-eyebrow">
 
                    SUCCESS STORIES
                </p>
 
                <h2 className="testimonials-heading">
 
                    Voices from our thriving community
                </h2>
 
                <div className="testimonials-grid">
 
                    {[
 
                        {
 
                            image: img2,
 
                            name: "Sarah Chen",
 
                            role: "Product Designer @ Aura Systems",
 
                            quote:
 
                                "ConnectHire transformed my job search. The AI matching felt intuitive, and within two weeks, I was interviewed and hired by my dream company in fintech. The process was seamless.",
 
                        },
 
                        {
 
                            image: img1,
 
                            name: "David Miller",
 
                            role: "Talent Director @ Zenith Capital",
 
                            quote:
 
                                "The quality of candidates on ConnectHire is unmatched. We reduced our time-to-hire by 40% and have found some of our most productive team members through their automated screening.",
 
                        },
 
                    ].map((t) => (
                        <div key={t.name} className="testimonial-card">
                                    <img src={img12} alt="watermark"
                                       className="testimonial-quote-icon"
                                   />
 
 
                            <div className="testimonial-header">
 
                                <img
 
                                    src={t.image}
 
                                    alt={t.name}
 
                                    className="testimonial-avatar"
 
                                />
 
                                <div className="testimonial-info">
 
                                    <div className="testimonial-stars">
                                        <img src={star} alt="" />
                                        <img src={star} alt="" />
                                        <img src={star} alt="" />
                                        <img src={star} alt="" />
                                        <img src={star} alt="" />
                                    </div>
 
                                    <p className="testimonial-name">
 
                                        {t.name}
                                    </p>
 
                                    <p className="testimonial-role">
 
                                        {t.role}
                                    </p>
 
                                </div>
 
                            </div>
 
                            <p className="testimonial-quote">
 
                                "{t.quote}"
                            </p>
 
                        </div>
 
                    ))}
 
                </div>
 
            </section>
 
 
 
            {/* CTA */}
            <section className="cta-wrapper">
                <div className="cta-band">
                    <h2>Ready to build your professional future?</h2>
                    <p>
                        Join thousands of professionals and companies who have already
                        found their perfect match through ConnectHire.
                    </p>
                    <div className="cta-actions">
                        <button className="btn-light">Find Your Next Role</button>
                        <button className="btn-dark">Hire Top Talent</button>
                    </div>
                </div>
            </section>
 
            {/* Footer */}
            <footer className="footer">
 
                <div className="footer-grid">
 
                    {/* Column 1 */}
                    <div>
                        <p className="footer-brand">ConnectHire</p>
 
                        <p className="footer-about">
                            The leading platform for professional placements and talent
                            acquisition. Connecting ambition with industry excellence.
                        </p>
 
                        <div className="footer-social">
                            <img src={img3} alt="share" />
                            <img src={img4} alt="mail" />
                        </div>
                    </div>
 
                    {/* Column 2 */}
                    <div>
                        <p className="footer-heading">COMPANY</p>
 
                        <ul className="footer-list">
                            <li>About Us</li>
                            <li>Success Stories</li>
                            <li>Partner Program</li>
                            <li>Careers</li>
                        </ul>
                    </div>
 
                    {/* Column 3 */}
                    <div>
                        <p className="footer-heading">SUPPORT</p>
 
                        <ul className="footer-list">
                            <li>Contact Support</li>
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                            <li>Cookie Policy</li>
                        </ul>
                    </div>
 
                    {/* Column 4 */}
                    <div>
                        <p className="footer-heading">NEWSLETTER</p>
 
                        <p className="footer-newsletter-text">
                            Get the latest career opportunities delivered to your inbox.
                        </p>
 
                        <div className="footer-form">
                            <input type="email" placeholder="Email" />
                            <button>➤</button>
                        </div>
                    </div>
 
                </div>
 
                <hr className="footer-divider" />
 
                <div className="footer-bottom">
 
                    <span>
                        © 2024 ConnectHire. Empowering professional futures across the globe.
                    </span>
 
                    <div className="footer-bottom-links">
                        <span>Status</span>
                        <span>Sitemap</span>
                        <span>Security</span>
                    </div>
 
                </div>
 
            </footer>
 
            </div>
  );
};
 
            export default LandingPage;