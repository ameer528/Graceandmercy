
import { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import PageHero from '../components/PageHero';

const SCHOOL_PHONE = '';

export default function Contact() {
  const [form,setForm] = useState({
    name:'',
    phone:'',
    email:'',
    subject:'Admission enquiry',
    message:''
  });

  const update = e => setForm({...form,[e.target.name]:e.target.value});

  const submit = e => {
    e.preventDefault();

    if (!SCHOOL_PHONE) {
      alert('The school phone number has not yet been configured.');
      return;
    }

    const message = `Hello Grace & Mercy School.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}`;

    window.open(
      `https://wa.me/${SCHOOL_PHONE}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  return (
    <>
      <PageHero eyebrow="CONTACT US" title="We Would Love to Hear From You." description="Have a question about admissions or our educational programmes? Get in touch."/>
      <section className="section cream">
        <div className="container contact-grid">
          <div>
            <div className="eyebrow">GET IN TOUCH</div>
            <h2 className="section-title">Let's Start a Conversation.</h2>
            <p className="section-description">
              Our contact information and location details are
              provided below. Send us an enquiry for assistance.
            </p>

            <div className="contact-card">
              <MapPin/>
              <div><strong>Our Location</strong><p>Akobo, Ibadan, Oyo State, Nigeria</p></div>
            </div>
            <div className="contact-card">
              <Phone/>
              <div><strong>Telephone</strong><p>School telephone number to be confirmed.</p></div>
            </div>
            <div className="contact-card">
              <Mail/>
              <div><strong>Email</strong><p>School email address to be confirmed.</p></div>
            </div>
          </div>

          <form className="contact-form" onSubmit={submit}>
            <h3>Send an Enquiry</h3>
            <label>Your Name</label>
            <input name="name" value={form.name} onChange={update} required placeholder="Parent or guardian name"/>
            <label>Phone Number</label>
            <input name="phone" value={form.phone} onChange={update} required placeholder="Your phone number"/>
            <label>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={update} placeholder="Your email"/>
            <label>Enquiry Type</label>
            <select name="subject" value={form.subject} onChange={update}>
              <option>Admission enquiry</option>
              <option>Nursery education</option>
              <option>Primary education</option>
              <option>Secondary education</option>
              <option>School information</option>
              <option>Other</option>
            </select>
            <label>Message</label>
            <textarea name="message" value={form.message} onChange={update} required placeholder="How can we assist you?"/>
            <button className="primary-button" type="submit">Send Enquiry <Send size={15}/></button>
          </form>
        </div>
      </section>
    </>
  );
}
