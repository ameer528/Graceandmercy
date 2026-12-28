
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { ArrowRight, ClipboardList, Phone, FileText, CheckCircle } from 'lucide-react';

export default function Admissions() {
  const steps = [
    ['Make an enquiry','Contact the school to discuss the class and admission availability.',Phone],
    ['Obtain requirements','Ask for the relevant documents and admission requirements.',FileText],
    ['Complete application','Obtain and submit the official school application.',ClipboardList],
    ['Receive confirmation','Follow the school’s instructions regarding assessment and enrolment.',CheckCircle]
  ];

  return (
    <>
      <PageHero
        eyebrow="JOIN OUR SCHOOL"
        title="Your Child's Next Chapter Starts Here."
        description="Learn about the admission process at Grace & Mercy School, Akobo."
      />

      <section className="section">
        <div className="container centered">
          <div className="eyebrow">ADMISSIONS</div>
          <h2 className="section-title">Take the First Step.</h2>
          <p className="section-description">
            We welcome enquiries from parents and guardians interested
            in nursery, primary and secondary education.
          </p>
          <div className="admission-levels">
            {['Nursery','Primary','Secondary'].map(level=>(
              <div className="admission-level" key={level}>
                <span>GRACE & MERCY SCHOOL</span>
                <h3>{level}</h3>
                <p>Enquire about available classes and entry requirements.</p>
                <Link to="/contact">Make an enquiry <ArrowRight size={14}/></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <div className="eyebrow">THE PROCESS</div>
          <h2 className="section-title">How Admission Works</h2>
          <div className="info-grid">
            {steps.map(([title,description,Icon],i)=>(
              <div className="info-card" key={title}>
                <Icon size={30} color="#b78c48"/>
                <span className="step-number">STEP 0{i+1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container centered">
          <div className="eyebrow">NEED MORE INFORMATION?</div>
          <h2 className="section-title">Speak With the School.</h2>
          <p className="section-description">Contact us for current fees, admission dates, entry requirements and availability.</p>
          <Link to="/contact" className="primary-button">Contact Admissions →</Link>
        </div>
      </section>
    </>
  );
}
