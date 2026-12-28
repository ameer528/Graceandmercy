
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const programmes = [
  {
    number: "01",
    title: "Nursery School",
    age: "Early Years",
    description:
      "A warm and engaging learning environment where young children develop confidence, creativity, communication and essential early learning skills.",
    subjects: ["Early Literacy", "Numeracy", "Creative Play", "Social Skills"],
  },
  {
    number: "02",
    title: "Primary School",
    age: "Primary Education",
    description:
      "A balanced educational foundation designed to develop strong academic abilities, curiosity, independent thinking and good character.",
    subjects: ["English Language", "Mathematics", "Basic Science", "Social Studies"],
  },
  {
    number: "03",
    title: "Secondary School",
    age: "Secondary Education",
    description:
      "A structured learning experience that prepares students for examinations, higher education and the responsibilities of the future.",
    subjects: ["Sciences", "Arts", "Commercial Studies", "Technology"],
  },
];

export default function Academics() {
  return (
    <main className="academics-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">LEARNING AT GRACE & MERCY</p>
          <h1>Education that builds a brighter future.</h1>
          <p>
            Discover a learning journey designed to nurture knowledge,
            character, confidence and lifelong curiosity.
          </p>
          <Link to="/admissions" className="btn btn-primary">
            Explore Admissions
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">OUR PROGRAMMES</p>
            <h2>Learning at every stage</h2>
            <p>
              We provide educational pathways that support children
              as they grow and discover their potential.
            </p>
          </div>

          <div className="programmes-grid">
            {programmes.map((programme, index) => (
              <motion.article
                className="programme-card"
                key={programme.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <span className="programme-number">
                  {programme.number}
                </span>
                <p className="eyebrow">{programme.age}</p>
                <h3>{programme.title}</h3>
                <p>{programme.description}</p>

                <h4>Learning areas</h4>
                <ul>
                  {programme.subjects.map((subject) => (
                    <li key={subject}>{subject}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">OUR APPROACH</p>
            <h2>More than classroom learning</h2>
            <p>
              We believe education should encourage academic excellence,
              creativity, discipline, teamwork and personal development.
            </p>
          </div>

          <div className="learning-features">
            <article>
              <h3>Academic Development</h3>
              <p>Building strong foundations through purposeful learning.</p>
            </article>
            <article>
              <h3>Character Building</h3>
              <p>Encouraging respect, responsibility and good values.</p>
            </article>
            <article>
              <h3>Creative Expression</h3>
              <p>Giving learners opportunities to explore their interests.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section admissions-cta">
        <div className="container">
          <h2>Ready to begin the journey?</h2>
          <p>Find out more about joining Grace & Mercy School.</p>
          <Link to="/admissions" className="btn btn-primary">
            View Admissions
          </Link>
        </div>
      </section>
    </main>
  );
}
