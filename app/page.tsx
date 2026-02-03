"use client";

import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Demo Banner */}
      <div className="demo-banner">
        ✨ This is a free redesign mockup created by Byldr — <a href="https://ryancwynar.github.io">Learn More</a>
      </div>

      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <a href="#" className="logo">Shawn &amp; Sons Plumbing</a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="tel:9549359909" className="nav-cta">📞 (954) 935-9909</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>South Florida&apos;s Trusted Plumber for 25+ Years</h1>
          <p>Fast, reliable plumbing solutions for Broward, Palm Beach &amp; Miami-Dade Counties. From emergency repairs to bathroom remodels — we get the job done right, every time.</p>
          <div className="hero-buttons">
            <a href="tel:9549359909" className="btn btn-primary">Call Now: (954) 935-9909</a>
            <a href="#services" className="btn btn-secondary">View Services</a>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="trust-section">
        <div className="trust-badges">
          <div className="trust-badge">
            <span className="badge-icon">⭐</span>
            <span className="badge-text">Highly Rated</span>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">🛡️</span>
            <span className="badge-text">Licensed &amp; Insured</span>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">⏰</span>
            <span className="badge-text">24/7 Emergency Service</span>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">👨‍👦</span>
            <span className="badge-text">Family Owned</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="section-container">
          <h2>Our Plumbing Services</h2>
          <p className="section-subtitle">Comprehensive residential &amp; commercial plumbing for the Tri-County area</p>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🚿</div>
              <h3>Stoppages &amp; Drain Cleaning</h3>
              <p>Clogged drain or stopped-up toilet? We clear stoppages fast with professional drain cleaning services.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💧</div>
              <h3>Leak Detection &amp; Repair</h3>
              <p>Expert leak detection and repair services. We find and fix hidden leaks before they cause costly damage.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛁</div>
              <h3>Bathroom Remodeling</h3>
              <p>Transform your bathroom with professional plumbing installation, fixture upgrades, and complete remodels.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔄</div>
              <h3>Backflow Prevention</h3>
              <p>Certified backflow preventer installation, testing, and repair to keep your water supply safe and compliant.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔥</div>
              <h3>Water Heaters</h3>
              <p>Installation, repair &amp; maintenance for traditional and tankless water heaters. Same-day service available.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Commercial Plumbing</h3>
              <p>Full-service commercial plumbing for property managers, condo associations, and businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <div className="about-content">
            <div className="about-text">
              <h2>Why Choose Shawn &amp; Sons?</h2>
              <p>For over 25 years, Shawn And Son&apos;s Plumbing Inc. has proudly served Broward, Palm Beach, and Miami-Dade Counties. We&apos;re a family-managed business that truly appreciates our community. Whether it&apos;s a quick faucet repair or a complete bathroom remodel, we deliver reliable, professional service.</p>
              <ul className="about-list">
                <li><span className="check">✓</span> 25+ Years of Experience</li>
                <li><span className="check">✓</span> Licensed &amp; Fully Insured</li>
                <li><span className="check">✓</span> Upfront, Honest Pricing</li>
                <li><span className="check">✓</span> Family Owned &amp; Operated</li>
                <li><span className="check">✓</span> 24/7 Emergency Service Available</li>
              </ul>
            </div>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">25+</span>
                <span className="stat-label">Years in Business</span>
              </div>
              <div className="stat">
                <span className="stat-number">3</span>
                <span className="stat-label">Counties Served</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Emergency Service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="reviews-section">
        <div className="section-container">
          <h2>What Our Customers Say</h2>
          <div className="reviews-grid">
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>&quot;Professional, on time, and did excellent work. They&apos;ve handled our condo association&apos;s plumbing for years. Highly recommend!&quot;</p>
              <span className="reviewer">— Property Manager, Tamarac</span>
            </div>
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>&quot;Shawn &amp; Sons have been our go-to plumber for years. Always reliable, fair prices, and the team is always courteous. Best in the Tri-County!&quot;</p>
              <span className="reviewer">— Homeowner, Coral Springs</span>
            </div>
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>&quot;Called for an emergency on the weekend and they came right out. Fixed our leak same day. Family-run business that truly cares!&quot;</p>
              <span className="reviewer">— Homeowner, Pompano Beach</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="areas-section">
        <div className="section-container">
          <h2>Proudly Serving the Tri-County Area</h2>
          <div className="areas-grid">
            <span>Tamarac</span>
            <span>Coral Springs</span>
            <span>Pompano Beach</span>
            <span>Fort Lauderdale</span>
            <span>Boca Raton</span>
            <span>Deerfield Beach</span>
            <span>Margate</span>
            <span>Miami</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>Ready to schedule service or have questions? We&apos;re here to help!</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:9549359909">(954) 935-9909</a>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:shawnandsonsplumbing@gmail.com">shawnandsonsplumbing@gmail.com</a>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <strong>Service Area</strong>
                    <span>Broward, Palm Beach &amp; Miami-Dade Counties</span>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕐</span>
                  <div>
                    <strong>Hours</strong>
                    <span>Mon-Fri: 8:30AM-6PM<br/>24/7 Emergency Available</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-cta">
              <h3>Need Plumbing Help?</h3>
              <p>Don&apos;t wait until a small problem becomes a big one. Call us today for fast, reliable service.</p>
              <a href="tel:9549359909" className="btn btn-primary btn-large">Call (954) 935-9909</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <span className="logo">Shawn &amp; Sons Plumbing</span>
            <p>South Florida&apos;s trusted plumber for over 25 years.</p>
          </div>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <p className="footer-copy">© 2026 Shawn And Son&apos;s Plumbing Inc. All rights reserved. | Licensed &amp; Insured</p>
        </div>
      </footer>

      {/* Tracking pixel */}
      <script dangerouslySetInnerHTML={{__html: `
        (function() {
          var params = new URLSearchParams(window.location.search);
          var ref = params.get('ref');
          if (ref) {
            var img = new Image();
            img.src = 'https://convex-actions.byldr.co/track?ref=' + encodeURIComponent(ref) + '&url=' + encodeURIComponent(window.location.href);
          }
        })();
      `}} />

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #1e40af;
          --primary-dark: #1e3a8a;
          --accent: #0ea5e9;
          --dark: #0f172a;
          --gray: #64748b;
          --light: #f8fafc;
          --white: #ffffff;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
          line-height: 1.6;
          color: var(--dark);
        }

        /* Demo Banner */
        .demo-banner {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: #f59e0b;
          color: white;
          text-align: center;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 500;
          z-index: 1001;
        }
        .demo-banner a {
          color: white;
          text-decoration: underline;
        }

        /* Navigation */
        nav {
          position: fixed;
          top: 36px;
          left: 0;
          right: 0;
          background: var(--white);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          z-index: 1000;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
          text-decoration: none;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          color: var(--dark);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-links a:hover {
          color: var(--primary);
        }

        .nav-cta {
          background: var(--primary);
          color: var(--white) !important;
          padding: 0.75rem 1.25rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: background 0.2s;
        }

        .nav-cta:hover {
          background: var(--primary-dark);
        }

        /* Hero Section */
        .hero {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          padding: 10rem 2rem 6rem;
          color: var(--white);
          text-align: center;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero h1 {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .hero p {
          font-size: 1.25rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Buttons */
        .btn {
          display: inline-block;
          padding: 1rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s;
          cursor: pointer;
          border: none;
          font-size: 1rem;
        }

        .btn-primary {
          background: var(--accent);
          color: var(--white);
        }

        .btn-primary:hover {
          background: #0284c7;
          transform: translateY(-2px);
        }

        .btn-secondary {
          background: rgba(255,255,255,0.15);
          color: var(--white);
          border: 2px solid var(--white);
        }

        .btn-secondary:hover {
          background: var(--white);
          color: var(--primary);
        }

        .btn-large {
          padding: 1.25rem 2.5rem;
          font-size: 1.1rem;
        }

        /* Trust Section */
        .trust-section {
          background: var(--light);
          padding: 2rem;
        }

        .trust-badges {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .trust-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .badge-icon {
          font-size: 1.5rem;
        }

        .badge-text {
          font-weight: 600;
          color: var(--dark);
        }

        /* Section Styles */
        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        section h2 {
          font-size: 2.5rem;
          text-align: center;
          margin-bottom: 1rem;
          color: var(--dark);
        }

        .section-subtitle {
          text-align: center;
          color: var(--gray);
          font-size: 1.1rem;
          margin-bottom: 3rem;
        }

        /* Services Section */
        .services-section {
          padding: 5rem 2rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .service-card {
          background: var(--white);
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.12);
        }

        .service-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .service-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          color: var(--dark);
        }

        .service-card p {
          color: var(--gray);
        }

        /* About Section */
        .about-section {
          padding: 5rem 2rem;
          background: var(--light);
        }

        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .about-text h2 {
          text-align: left;
          margin-bottom: 1.5rem;
        }

        .about-text p {
          color: var(--gray);
          margin-bottom: 2rem;
        }

        .about-list {
          list-style: none;
        }

        .about-list li {
          padding: 0.5rem 0;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .check {
          color: #22c55e;
          font-weight: bold;
        }

        .about-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .stat {
          text-align: center;
          padding: 2rem;
          background: var(--white);
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }

        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--primary);
        }

        .stat-label {
          color: var(--gray);
          font-size: 0.9rem;
        }

        /* Reviews Section */
        .reviews-section {
          padding: 5rem 2rem;
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .review-card {
          background: var(--white);
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }

        .stars {
          margin-bottom: 1rem;
        }

        .review-card p {
          color: var(--gray);
          font-style: italic;
          margin-bottom: 1rem;
        }

        .reviewer {
          font-weight: 600;
          color: var(--dark);
        }

        /* Service Areas */
        .areas-section {
          padding: 4rem 2rem;
          background: var(--primary);
          color: var(--white);
        }

        .areas-section h2 {
          color: var(--white);
        }

        .areas-grid {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem 2rem;
          margin-top: 2rem;
        }

        .areas-grid span {
          padding: 0.5rem 1rem;
          background: rgba(255,255,255,0.15);
          border-radius: 20px;
          font-weight: 500;
        }

        /* Contact Section */
        .contact-section {
          padding: 5rem 2rem;
          background: var(--light);
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }

        .contact-info h2 {
          text-align: left;
          margin-bottom: 1rem;
        }

        .contact-info > p {
          color: var(--gray);
          margin-bottom: 2rem;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .contact-icon {
          font-size: 1.5rem;
        }

        .contact-item strong {
          display: block;
          margin-bottom: 0.25rem;
        }

        .contact-item a {
          color: var(--primary);
          text-decoration: none;
        }

        .contact-item a:hover {
          text-decoration: underline;
        }

        .contact-cta {
          background: var(--white);
          padding: 3rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          text-align: center;
        }

        .contact-cta h3 {
          font-size: 1.75rem;
          margin-bottom: 1rem;
        }

        .contact-cta p {
          color: var(--gray);
          margin-bottom: 2rem;
        }

        /* Footer */
        footer {
          background: var(--dark);
          color: var(--white);
          padding: 3rem 2rem;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .footer-brand {
          margin-bottom: 1.5rem;
        }

        .footer-brand .logo {
          color: var(--white);
          font-size: 1.5rem;
        }

        .footer-brand p {
          color: var(--gray);
          margin-top: 0.5rem;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 1.5rem;
        }

        .footer-links a {
          color: var(--gray);
          text-decoration: none;
        }

        .footer-links a:hover {
          color: var(--white);
        }

        .footer-copy {
          color: var(--gray);
          font-size: 0.9rem;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .demo-banner {
            font-size: 0.7rem;
            padding: 0.4rem 0.75rem;
          }

          nav {
            top: 28px;
            padding: 0.5rem 0;
          }

          .nav-container {
            padding: 0.5rem 1rem;
          }

          .logo {
            font-size: 1rem;
          }

          .nav-links {
            display: none;
          }

          .nav-cta {
            padding: 0.5rem 0.75rem;
            font-size: 0.85rem;
            white-space: nowrap;
          }

          .hero {
            padding: 8rem 1.5rem 4rem;
          }

          .hero h1 {
            font-size: 2rem;
          }

          .hero p {
            font-size: 1rem;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }

          .trust-badges {
            gap: 1rem;
          }

          .trust-badge {
            font-size: 0.9rem;
          }

          section h2 {
            font-size: 1.75rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .about-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .about-stats {
            grid-template-columns: 1fr;
          }

          .stat {
            padding: 1.5rem;
          }

          .stat-number {
            font-size: 2rem;
          }

          .reviews-grid {
            grid-template-columns: 1fr;
          }

          .contact-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .contact-cta {
            padding: 2rem;
          }

          .footer-links {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
    </>
  );
}
