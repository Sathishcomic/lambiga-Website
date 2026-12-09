import {Link} from 'react-router-dom';
import {CTA, Title} from '../components/SiteChrome.jsx';
import LeadForm from '../components/LeadForm.jsx';
import {trainingImages} from '../data/assets.js';

export default function Careers() {
  const email = 'mailto:lambiga.technologies@gmail.com?subject=Career%20opportunities%20at%20Lambiga';
  const whatsapp = 'https://wa.me/917305745741?text=Hello%2C%20I%27m%20interested%20in%20career%20opportunities%20at%20Lambiga.';
  return <>
    <Title title="Build the next generation of IT professionals." sub="Careers at Lambiga Resource Management Pvt. Ltd." img="team"/>
    <section className="careers-intro"><div><span className="hiring-pill"><i/> WE’RE HIRING</span><span className="story-kicker">Careers at Lambiga</span><h2>Bring your experience. Help people grow.</h2><p>We’re interested in meeting people who care about practical technical education and helping learners move forward. Ask us about current openings and share your profile with our team.</p><div className="career-actions"><a className="btn" href="#career-application">SHARE YOUR PROFILE</a><a className="career-whatsapp" href={whatsapp} target="_blank" rel="noreferrer">ASK ABOUT CURRENT OPENINGS ↗</a></div></div><div className="career-image-frame"><img src={trainingImages.trainingTeam} alt="Professionals collaborating during a technical training session" loading="lazy"/><span>Make practical skills matter.</span></div></section>
    <section className="careers-how"><div><span className="story-kicker">Interested?</span><h2>Let’s start a conversation.</h2><p>Send your resume or portfolio link and a short note about your experience, the kind of work you’re looking for, and how you’d like to contribute.</p></div><ol><li><b>01</b><span>Submit your profile using the application form</span></li><li><b>02</b><span>Tell us the role or area you’re interested in</span></li><li><b>03</b><span>Our team will respond about current opportunities</span></li></ol></section>
    <section className="career-application" id="career-application"><div><span className="story-kicker">Career enquiry</span><h2>Tell us about yourself.</h2><p>Your details go to the Lambiga enquiries sheet. Add a resume or portfolio link if you have one.</p><a href={email}>Prefer email? Contact HR directly ↗</a></div><LeadForm type="career" title="Share your profile"/></section>
    <section className="careers-contact"><div><span className="story-kicker">Questions about roles?</span><h2>Contact our team for current openings.</h2></div><div><a className="btn" href={email}>EMAIL HR</a><p><a href="mailto:lambiga.technologies@gmail.com">lambiga.technologies@gmail.com</a></p><Link to="/contact">Contact Lambiga →</Link></div></section>
    <CTA/>
  </>;
}
