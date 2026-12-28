
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import { Heart, Target, Eye, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="GET TO KNOW US"
        title="About Grace & Mercy School"
        description="Discover our educational philosophy, our values and our commitment to helping children grow."
      />

      <section className="section">
        <div className="container interior-grid">
          <div>
            <div className="eyebrow">OUR STORY</div>
            <h2 className="section-title">Education With Purpose and Meaning.</h2>
            <p className="section-description">
              Grace & Mercy School is an educational institution
              located in Akobo, Ibadan, providing nursery, primary
              and secondary education.
            </p>
            <p className="section-description">
              We believe every child deserves an opportunity to
              discover their abilities, develop knowledge and
              build the confidence needed to pursue their future.
            </p>
          </div>
          <img className="interior-image"
            src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=85"
            alt="Students learning"
          />
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <div className="eyebrow">OUR DIRECTION</div>
          <h2 className="section-title">What Guides Our School</h2>
          <div className="info-grid">
            {[
              [Target, 'Our Mission', 'To provide a supportive educational environment that encourages academic development, good character and personal growth.'],
              [Eye, 'Our Vision', 'To support the development of knowledgeable, confident and responsible individuals.'],
              [Heart, 'Our Values', 'Respect, integrity, responsibility, compassion and a commitment to learning.'],
              [BookOpen, 'Our Philosophy', 'Education should develop the whole child, preparing learners for opportunities both inside and outside the classroom.']
            ].map(([Icon, title, description]) => (
              <motion.article className="info-card" key={title} whileHover={{y:-5}}>
                <Icon color="#b78c48" size={30}/>
                <h3>{title}</h3>
                <p>{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container centered">
          <div className="eyebrow">CONTINUE EXPLORING</div>
          <h2 className="section-title">Discover What We Offer</h2>
          <Link to="/academics" className="primary-button">Explore Academics →</Link>
        </div>
      </section>
    </>
  );
}
