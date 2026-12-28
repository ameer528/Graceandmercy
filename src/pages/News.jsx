
import PageHero from '../components/PageHero';

export default function News() {
  return (
    <>
      <PageHero eyebrow="NEWS & ANNOUNCEMENTS" title="What's Happening at Our School." description="Updates, announcements and important information from Grace & Mercy School."/>
      <section className="section">
        <div className="container centered">
          <div className="eyebrow">SCHOOL UPDATES</div>
          <h2 className="section-title">Stay Connected.</h2>
          <p className="section-description">
            School announcements, event highlights and academic
            updates will be published here.
          </p>
          <div className="empty-news">
            <div>✦</div>
            <h3>News and updates coming soon.</h3>
            <p>Check back for announcements and activities from the school.</p>
          </div>
        </div>
      </section>
    </>
  );
}
