
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BookOpen,
  GraduationCap, Heart, Lightbulb,
  Users, Star
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 }
};

const departments = [
  {
    name: 'Nursery School',
    level: 'EARLY YEARS',
    description: 'Creating a joyful introduction to learning through discovery, creativity and foundational skills.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Primary School',
    level: 'FOUNDATIONAL EDUCATION',
    description: 'Building strong academic foundations, confidence, curiosity and essential life skills.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Secondary School',
    level: 'ADVANCED EDUCATION',
    description: 'Developing independent thinkers prepared for higher education and future opportunities.',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85'
  }
];

const values = [
  {
    icon: BookOpen,
    title: 'Academic Growth',
    description: 'Encouraging a genuine love of learning and the pursuit of knowledge.'
  },
  {
    icon: Heart,
    title: 'Character Development',
    description: 'Building integrity, respect, responsibility and positive values.'
  },
  {
    icon: Lightbulb,
    title: 'Creative Thinking',
    description: 'Inspiring children to ask questions, explore ideas and solve problems.'
  }
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-overlay" />
        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: .9 }}
          >
            <div className="eyebrow">
              WELCOME TO GRACE & MERCY SCHOOL
            </div>

            <h1>
              Where Bright Minds
              <br />
              <span>Find Their Future.</span>
            </h1>

            <p>
              More than a place to learn. A place to discover potential,
              develop character and build the foundations for a
              meaningful future.
            </p>

            <div className="hero-actions">
              <Link to="/admissions" className="primary-button">
                Explore Admissions <ArrowUpRight size={16} />
              </Link>

              <Link to="/about" className="hero-secondary">
                Discover Our School <ArrowRight size={16} />
              </Link>
            </div>

            <div className="hero-note">
              <span className="hero-line" />
              NURSERY · PRIMARY · SECONDARY
            </div>
          </motion.div>

          <div className="hero-side-note">
            <span>G&M</span>
            <p>Growing minds.<br />Building futures.</p>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="container hero-bottom-inner">
            <span>01 — A PLACE TO GROW</span>
            <span>AKOBO, IBADAN, NIGERIA</span>
          </div>
        </div>
      </section>

      <section className="intro-section section">
        <div className="container intro-grid">
          <motion.div
            className="intro-image"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1100&q=85"
              alt="Students learning in a classroom"
            />
            <div className="image-caption">
              <span>THE JOURNEY BEGINS HERE</span>
              <strong>Every child deserves an opportunity to thrive.</strong>
            </div>
          </motion.div>

          <motion.div
            className="intro-copy"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >
            <div className="eyebrow">A LITTLE ABOUT US</div>
            <h2 className="section-title">
              An Education That Goes Beyond the Classroom.
            </h2>

            <p className="section-description">
              At Grace & Mercy School, we believe education is an
              important foundation for a child's future. Our school
              brings together nursery, primary and secondary education
              under one educational community.
            </p>

            <p className="section-description">
              We believe in nurturing curiosity, supporting academic
              development and encouraging the personal growth of every
              learner.
            </p>

            <Link to="/about" className="underlined-link">
              MORE ABOUT OUR SCHOOL <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="department-section section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <div className="eyebrow">OUR ACADEMIC STRUCTURE</div>
              <h2 className="section-title">
                Three Stages.<br />One Educational Journey.
              </h2>
            </div>

            <Link to="/academics" className="underlined-link">
              EXPLORE ACADEMICS <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="department-grid">
            {departments.map((department, index) => (
              <motion.article
                className="department-card"
                key={department.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: .6, delay: index * .15 }}
              >
                <div className="department-image">
                  <img src={department.image} alt={department.name} />
                  <span>0{index + 1}</span>
                </div>

                <div className="department-info">
                  <div className="eyebrow">{department.level}</div>
                  <h3>{department.name}</h3>
                  <p>{department.description}</p>
                  <Link to="/academics">
                    DISCOVER MORE <ArrowUpRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="values-section section">
        <div className="container">
          <div className="values-heading">
            <div className="eyebrow">WHAT WE BELIEVE</div>
            <h2 className="section-title">
              Education Is About<br />Developing the Whole Child.
            </h2>
            <p>
              Knowledge matters. So do character, curiosity and the
              confidence to become something greater.
            </p>
          </div>

          <div className="values-grid">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  className="value-card"
                  key={value.title}
                  whileHover={{ y: -8 }}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * .12 }}
                >
                  <Icon size={29} strokeWidth={1.3} />
                  <span>0{index + 1}</span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="school-life section">
        <div className="container school-life-grid">
          <div>
            <div className="eyebrow">BEYOND THE BOOKS</div>
            <h2 className="section-title">
              Every School Day Is an Opportunity to Grow.
            </h2>
            <p className="section-description">
              Learning is not limited to textbooks. It also happens
              through friendships, experiences, creativity and
              discovering new interests.
            </p>
            <Link to="/facilities" className="primary-button">
              Explore School Life <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="school-life-image">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1100&q=85"
              alt="Students participating in learning activities"
            />
          </div>
        </div>
      </section>

      <section className="gallery-preview section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <div className="eyebrow">A GLIMPSE OF SCHOOL LIFE</div>
              <h2 className="section-title">Moments Worth Remembering.</h2>
            </div>
            <Link to="/gallery" className="underlined-link">
              VIEW GALLERY <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="preview-gallery">
            <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=85" alt="School environment" />
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85" alt="Classroom" />
            <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85" alt="Children learning" />
          </div>
          <p className="image-disclaimer">
            Illustrative photographs. Actual school images will be
            added after receiving photographs from the school.
          </p>
        </div>
      </section>

      <section className="admission-banner">
        <div className="container admission-banner-inner">
          <div>
            <div className="eyebrow">TAKE THE NEXT STEP</div>
            <h2>Every Great Journey<br />Begins With a First Step.</h2>
            <p>
              Discover the learning opportunities available at
              Grace & Mercy School.
            </p>
          </div>

          <Link to="/admissions" className="gold-button">
            Explore Admissions <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
