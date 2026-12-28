
import PageHero from '../components/PageHero';

const items = [
  ['Learning Spaces','An environment designed to support classroom learning.','https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=85'],
  ['Classroom Activities','Opportunities for participation, discussion and discovery.','https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85'],
  ['Early Learning','Experiences that introduce younger learners to education.','https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85'],
  ['Learning Resources','Resources that support exploration and understanding.','https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85'],
  ['School Environment','A place where learners can grow and participate.','https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=900&q=85'],
  ['Student Experiences','Learning experiences beyond textbooks.','https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85']
];

export default function Facilities() {
  return (
    <>
      <PageHero eyebrow="OUR ENVIRONMENT" title="A Place to Learn and Grow." description="Discover the spaces and learning experiences that form part of the school environment."/>
      <section className="section">
        <div className="container">
          <div className="eyebrow">THE SCHOOL EXPERIENCE</div>
          <h2 className="section-title">Learning Beyond Four Walls.</h2>
          <div className="facility-cards">
            {items.map(([title,description,image])=>(
              <article className="facility-card" key={title}>
                <img src={image} alt={title}/>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
          <p className="image-disclaimer">These are illustrative images, not verified photographs of the school's actual facilities.</p>
        </div>
      </section>
    </>
  );
}
