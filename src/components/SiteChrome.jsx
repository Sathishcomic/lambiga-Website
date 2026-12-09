import {useEffect,useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import data from '../data/site.json';
import {courseImages, titleImages, trainingImages} from '../data/assets.js';
import moduleData from '../data/moduleData.js';
import LeadForm from './LeadForm.jsx';
export const {courses,modules,logos}=data;

export const Checklist=({items})=><ul className="ticks">{items.map(item=><li key={item}>{item}</li>)}</ul>;

export function Header(){
  const [open,setOpen]=useState(false); const [coursesDismissed,setCoursesDismissed]=useState(false); const {pathname}=useLocation();
  useEffect(()=>setOpen(false),[pathname]);
  const menu=[['/','Home'],['/about','About Us'],['/courses','Courses'],['/modules','Short Modules'],['/services','Services'],['/placements','Placements'],['/clients','Clients'],['/careers','Careers'],['/contact','Contact Us']];
  return <>
    <div className="topbar"><span>☎ <a href="tel:+917305745741">+91 73057 45741</a> <i>·</i> <a href="tel:+919677444632">+91 96774 44632</a></span><span>✉ <a href="mailto:lambiga.technologies@gmail.com">lambiga.technologies@gmail.com</a><a className="top-social" href="https://www.instagram.com/lambiga.technologies/?hl=en" target="_blank" rel="noreferrer" aria-label="Visit Lambiga on Instagram">◎ Instagram</a><a className="top-social" href="https://www.facebook.com/profile.php?id=61597291497135" target="_blank" rel="noreferrer" aria-label="Visit Lambiga on Facebook">Facebook</a></span></div>
    <div className="brand"><Link to="/" aria-label="Lambiga Technologies home"><img src="/img/logo.webp" alt="Lambiga Technologies"/></Link><div className="motto"><b>From Learning to Earning</b><small>Practical IT education · West Tambaram</small></div><span className="badge">PRACTICAL IT TRAINING</span></div>
    <nav className={open?'menu open':'menu'}><button onClick={()=>setOpen(!open)} aria-expanded={open}>☰ MENU</button><div className="items">
      {menu.map(([to,n])=>to==='/courses'
        ?<div className={coursesDismissed?'drop dismissed':'drop'} key={to} onMouseEnter={()=>setCoursesDismissed(false)}><NavLink to={to}>{n} ▾</NavLink><div className="mega" onClick={()=>setCoursesDismissed(true)}><div><h4>Career Pathways</h4>{courses.map(c=><Link key={c.slug} to={'/courses/'+c.slug}>{c.name}</Link>)}</div><div className="two-col"><h4><Link to="/modules">Short-Term Modules · View all</Link></h4>{moduleData.map(m=><Link key={m.slug} to={'/modules/'+m.slug}>{m.name}</Link>)}</div></div></div>
        :<NavLink key={to} to={to} end>{n}</NavLink>)}
      <Link className="nav-enroll" to="/contact">ENROLL NOW <span aria-hidden="true">↗</span></Link>
    </div></nav></>;
}

export const EnquiryForm=({title = 'Start your career today'})=> <LeadForm type="contact" title={title}/>;

const slides=[[trainingImages.hero,'Hardware & Desktop Engineering','Open it. Fix it. Master it.','Build a strong foundation with practical IT support training and guided labs.'],[trainingImages.networkRack,'Networking Engineering','Connect every device.','Learn to configure, understand and troubleshoot the networks businesses rely on.'],[trainingImages.serverSpecialist,'Servers & System Administration','Run what runs the business.','Practise the systems, tools and workflows behind modern IT infrastructure.']];
export function Slider(){
  const [n,setN]=useState(0);
  useEffect(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t=setTimeout(()=>setN((n+1)%slides.length),5000);return()=>clearTimeout(t)},[n]);
  return <div className="slider">{slides.map(([img,tag,title,description],i)=><div key={img} className={i===n?'slide on':'slide'}><div className="bg" style={{backgroundImage:`url(${img})`}}/><div className="cap"><span>{tag} · CAREER-READY SKILLS</span><h1>{title}</h1><p>{description}</p><div className="hero-actions"><Link className="btn" to="/contact">ENROLL NOW</Link></div></div></div>)}
    <div className="dots">{slides.map((s,i)=><button key={s[0]} aria-label={`Show ${s[1]} slide`} aria-pressed={i===n} className={i===n?'on':''} onClick={()=>setN(i)}/>)}</div></div>;
}

export const Cards=({list=courses})=><div className="cards">{list.map(c=><Link className="card" key={c.slug} to={'/courses/'+c.slug}><div className="pic"><img src={courseImages[c.slug]} alt="" loading="lazy"/><em>45 working days</em></div><h3>{c.name}</h3><p>{c.line}</p><b>View Details →</b></Link>)}</div>;
const Row=({ids,rev})=><div className={rev?'mq rev':'mq'}><div>{[...ids,...ids].map((i,k)=><img key={k} src={`/img/co${i}.webp`} alt={k<ids.length?'Placement company logo':''}/>)}</div></div>;
export const Logos=()=><section className="soft flush"><h2>Where Our Learners Work</h2><Row ids={logos.slice(0,20)}/><Row ids={logos.slice(20)} rev/></section>;
export const Wall=({count})=><div className="wall">{Array.from({length:count},(_,i)=><img key={i} src={`/img/st${i+1}.webp`} alt="Lambiga learner" loading="lazy"/>)}</div>;
export const Title=({title,sub,img})=><header className="phead" style={{backgroundImage:`linear-gradient(90deg,#080b12e8 25%,#080b1290 75%),url(${titleImages[img]||trainingImages.hero})`}}><h1>{title}</h1><p>{sub}</p></header>;
export const CTA=()=><section className="cta"><h2>Ready to start your IT career?</h2><Link className="btn" to="/contact">ENROLL NOW</Link></section>;
export function Footer(){
  const whatsappUrl='https://wa.me/917305745741';
  return <>
    <footer>
      <div>
        <img src="/img/logo.webp" alt="Lambiga Technologies"/>
        <p>Confidence comes from learning and discipline.</p>
        <div className="social-links">
          <a href="https://www.instagram.com/lambiga.technologies/?hl=en" target="_blank" rel="noreferrer" aria-label="Visit Lambiga on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" className="icon-fill"/></svg><span>Instagram</span></a>
          <a href="https://www.facebook.com/profile.php?id=61597291497135" target="_blank" rel="noreferrer" aria-label="Visit Lambiga on Facebook">Facebook</a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Lambiga on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-5A8.4 8.4 0 1 1 20.5 11.7Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.4.8 1.2 1.6 2 2 .2.1.4.1.6-.1l.8-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.7 1.6-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.8-3.9-2-1.1-1-2-2.3-2.2-3.3-.2-.9.1-1.7.6-2.3Z"/></svg><span>WhatsApp</span></a>
        </div>
      </div>
      <div><h4>Explore</h4>{courses.map(c=><Link key={c.slug} to={'/courses/'+c.slug}>{c.name}</Link>)}<Link to="/modules">Explore 14 short-term modules</Link><Link to="/careers">Careers at Lambiga</Link></div>
      <div><h4>Contact</h4><p>No 9, Ground Floor, Anbu Illam, Rajagopal Street, Rajaji Road, West Tambaram, Chennai 600045</p><p><a href="tel:+917305745741">+91 73057 45741</a><br/><a href="tel:+919677444632">+91 96774 44632</a><br/><a href="mailto:lambiga.technologies@gmail.com">lambiga.technologies@gmail.com</a></p></div>
      <small>© 2026 Lambiga Resource Management Pvt. Ltd.</small>
    </footer>
    <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Lambiga on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-5A8.4 8.4 0 1 1 20.5 11.7Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.4.8 1.2 1.6 2 2 .2.1.4.1.6-.1l.8-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.7 1.6-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.8-3.9-2-1.1-1-2-2.3-2.2-3.3-.2-.9.1-1.7.6-2.3Z"/></svg></a>
  </>;
}
