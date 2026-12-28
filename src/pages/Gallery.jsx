
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import PageHero from '../components/PageHero';

const photos = [
  'photo-1509062522246-3755977927d7',
  'photo-1588072432836-e10032774350',
  'photo-1503454537195-1dcabb73ffb9',
  'photo-1503676260728-1c00da094a0b',
  'photo-1580582932707-520aed937b7b',
  'photo-1427504494785-3a9ca7044f45'
];

export default function Gallery() {
  const [selected,setSelected] = useState(null);

  const image = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;

  return (
    <>
      <PageHero eyebrow="SCHOOL GALLERY" title="Moments, Memories and Learning." description="Explore a visual collection of educational experiences and school life."/>
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {photos.map((photo,index)=>(
              <button className="gallery-item" key={photo} onClick={()=>setSelected(index)}>
                <img src={image(photo)} alt={`School gallery photograph ${index+1}`}/>
                <span>VIEW IMAGE ↗</span>
              </button>
            ))}
          </div>
          <p className="image-disclaimer">Sample images are used temporarily. Actual school photographs will replace these before publication.</p>
        </div>
      </section>

      {selected!==null && (
        <div className="lightbox" onClick={()=>setSelected(null)}>
          <button className="lightbox-close" aria-label="Close"><X/></button>
          <button className="lightbox-prev" aria-label="Previous" onClick={e=>{e.stopPropagation();setSelected((selected+photos.length-1)%photos.length)}}><ChevronLeft/></button>
          <img src={image(photos[selected])} alt="Selected gallery image" onClick={e=>e.stopPropagation()}/>
          <button className="lightbox-next" aria-label="Next" onClick={e=>{e.stopPropagation();setSelected((selected+1)%photos.length)}}><ChevronRight/></button>
        </div>
      )}
    </>
  );
}
