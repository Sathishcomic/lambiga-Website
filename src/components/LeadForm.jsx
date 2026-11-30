import {useState} from 'react';
import {useLocation} from 'react-router-dom';
import data from '../data/site.json';
import moduleData from '../data/moduleData.js';
import {createWhatsAppUrl, sendLeadToSheet} from '../utils/leadCapture.js';

const courseOptions = [...data.courses.map(course => course.name), ...moduleData.map(module => module.name)];

export default function LeadForm({type = 'contact', title}) {
  const {search} = useLocation();
  const selectedCourse = new URLSearchParams(search).get('course') || '';
  const isCareer = type === 'career';
  const [status, setStatus] = useState('');
  const [whatsappFallback, setWhatsappFallback] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const fields = Object.fromEntries(formData.entries());
    if (fields.website) return;

    const whatsappUrl = createWhatsAppUrl(fields, isCareer ? 'career application' : 'course enquiry');
    const popup = window.open('about:blank', '_blank');
    if (popup) popup.opener = null;
    setWhatsappFallback('');
    setSubmitting(true);

    try {
      await sendLeadToSheet({...fields, formType: isCareer ? 'Career application' : 'Course enquiry'});
      setStatus('Thank you. Your details have been submitted.');
      if (popup && !popup.closed) popup.location.href = whatsappUrl;
      else setWhatsappFallback(whatsappUrl);
      form.reset();
    } catch (error) {
      if (popup) popup.close();
      console.error('Unable to submit the enquiry to Google Sheets.', error);
      setStatus(error instanceof Error ? error.message : 'Unable to send this form to Google Sheets. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return <form className={`enquiry lead-form${isCareer ? ' career-lead-form' : ''}`} onSubmit={handleSubmit}>
    {title && <h3>{title}</h3>}
    <input type="hidden" name="formType" value={isCareer ? 'Career application' : 'Course enquiry'} readOnly/>
    <label className="form-field">Full name<input name="name" autoComplete="name" placeholder="Your full name" required maxLength="120"/></label>
    <label className="form-field">Mobile number<input name="mobile" type="tel" autoComplete="tel" inputMode="tel" pattern="[+0-9 ()-]{10,18}" placeholder="+91 98765 43210" required maxLength="18"/></label>
    <label className="form-field">Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength="160"/></label>
    {isCareer ? <>
      <label className="form-field">Area of interest<select name="role" required defaultValue=""><option value="" disabled>Select an area</option>{['IT Trainer', 'Lab / Technical Support', 'Student Career Support', 'Other'].map(role => <option key={role} value={role}>{role}</option>)}</select></label>
      <label className="form-field">Experience level<select name="experience" defaultValue=""><option value="">Select experience</option>{['Entry level', '1–3 years', '4–6 years', '7+ years'].map(level => <option key={level} value={level}>{level}</option>)}</select></label>
      <label className="form-field">Resume or portfolio link <span className="optional-label">Optional</span><input name="resumeLink" type="url" placeholder="https://..." maxLength="500"/></label>
    </> : <>
      <label className="form-field">Course<select name="course" aria-label="Course" defaultValue={selectedCourse} required><option value="" disabled>Select a course</option>{courseOptions.map((course, index) => <option key={`${course}-${index}`} value={course}>{course}</option>)}</select></label>
      <label className="form-field">Preferred batch <select name="batch" defaultValue=""><option value="">Choose a preferred batch</option>{['Morning', 'Afternoon', 'Evening', 'Weekend'].map(batch => <option key={batch} value={batch}>{batch}</option>)}</select></label>
    </>}
    <label className="form-field">Message<textarea name="message" rows="3" placeholder={isCareer ? 'Tell us a little about your experience and interests' : 'What would you like to learn?'} maxLength="1500"/></label>
    <label className="form-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off"/></label>
    <button className="btn" type="submit" disabled={submitting}>{submitting ? 'SENDING DETAILS…' : isCareer ? 'SUBMIT APPLICATION' : 'SUBMIT ENQUIRY'}</button>
    <p className="form-status" role="status" aria-live="polite">{status}</p>
    {whatsappFallback && <a className="form-whatsapp-fallback" href={whatsappFallback} target="_blank" rel="noreferrer">Open WhatsApp to share your details</a>}
  </form>;
}
