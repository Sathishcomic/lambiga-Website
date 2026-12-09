import {EnquiryForm, Title} from '../components/SiteChrome.jsx';
import {trainingImages} from '../data/assets.js';

const mapAddress = encodeURIComponent('LAMBIGA TECHNOLOGIES, No 9, Ground Floor, Anbu Illam, Rajagopal Street, Rajaji Road, West Tambaram, Chennai 600045');

export default function Contact() {
  return <><Title title="Let’s plan your next step." sub="Mon–Sat, 9:45 AM–5:30 PM" img="cls"/><section className="contact-layout"><div className="contact-form-panel"><span className="story-kicker">Tell us what you want to learn</span><EnquiryForm title="Talk with our team"/></div><div className="contact-details"><div className="contact-scene" aria-hidden="true"><img className="contact-scene-main" src={trainingImages.serverSpecialist} alt=""/><img className="contact-scene-small" src={trainingImages.networkRack} alt=""/><svg viewBox="0 0 500 260"><path d="M25 210 C 150 140, 180 38, 300 92 S 400 180, 478 53"/></svg><span>LEARNING IN ACTION</span></div><span className="story-kicker">Visit Lambiga</span><h2>We’re here to help.</h2><p>No 9, Ground Floor, Anbu Illam, Rajagopal Street, Rajaji Road, West Tambaram, Chennai 600045</p><p><a href="tel:+917305745741">+91 73057 45741</a><br/><a href="mailto:lambiga.technologies@gmail.com">lambiga.technologies@gmail.com</a></p><iframe title="Lambiga Technologies map" src={`https://www.google.com/maps?q=${mapAddress}&output=embed`} loading="lazy"/><a className="btn" href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}>OPEN IN GOOGLE MAPS</a></div></section></>;
}
