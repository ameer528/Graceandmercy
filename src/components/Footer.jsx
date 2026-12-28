
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="brand-symbol">G<span>&</span>M</div>
            <h3>Grace & Mercy School</h3>
            <p>
              Providing an environment where children can learn,
              grow and prepare for the opportunities of tomorrow.
            </p>
            <div className="footer-location">
              <MapPin size={16} />
              Akobo, Ibadan, Nigeria
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <Link to="/about">About the School</Link>
            <Link to="/academics">Our Academics</Link>
            <Link to="/facilities">Facilities</Link>
            <Link to="/gallery">Gallery</Link>
          </div>

          <div>
            <h4>Admissions</h4>
            <Link to="/admissions">Admission Process</Link>
            <Link to="/admissions">Nursery</Link>
            <Link to="/admissions">Primary</Link>
            <Link to="/admissions">Secondary</Link>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <Link to="/contact">Contact Us</Link>
            <Link to="/news">School News</Link>
            <Link to="/contact">Find Our Location</Link>
            <Link to="/contact">Make an Enquiry</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Grace & Mercy School.</span>
          <span>Learning. Character. Excellence.</span>
          <a href="#top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </footer>
  );
}
