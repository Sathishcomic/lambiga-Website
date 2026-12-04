import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Cards, Checklist, CTA, EnquiryForm, Logos, Slider, Wall, courses} from '../components/SiteChrome.jsx';
import ImpactStats from '../components/ImpactStats.jsx';
import {trainingImages} from '../data/assets.js';
import moduleData from '../data/moduleData.js';

const services = [
  ['College Training', 'Hands-on workshops, assessments and project-based programmes.'],
  ['Interview Preparation', 'Technical question practice and supportive mock interviews.'],
  ['Resume Guidance', 'Role-focused resume feedback and job-search readiness.'],
  ['Placement Assistance', 'Career preparation and placement assistance for learners.']
];
const skills = ['Hardware Engineering', 'Network Engineering', 'IT Support', 'Desktop Engineering', 'Server Administration', 'Network Security', 'Cloud Computing'];

function Marquee({words, reverse = false}) {
  const repeatedWords = [...words, ...words, ...words, ...words];
  return <div className={`mq words${reverse ? ' rev' : ''}`} aria-hidden="true"><div>{repeatedWords.map((word, index) => <span key={`${word}-${index}`}>{word}</span>)}</div></div>;
}

function BrandMarquee() {
  return <div className="brand-marquee"><Marquee words={skills}/><Marquee words={['From Learning to Earning', 'Build Skills', 'Build Confidence', 'Build Careers']} reverse/></div>;
}

function LearningStory() {
  return <section className="learning-story">
    <div className="learning-story-copy"><span className="story-kicker">Learn by doing</span><h2>Training built around the real work.</h2><p>From desktop troubleshooting to network configuration, learners build confidence by practising the tasks behind everyday IT operations.</p><Link className="btn" to="/courses">EXPLORE CAREER PATHWAYS</Link></div>
    <div className="learning-story-images"><img className="story-image-main" src={trainingImages.serverSpecialist} alt="IT professional working in a server room" loading="lazy"/><img className="story-image-small" src={trainingImages.networkStudent} alt="Learner practising network cabling" loading="lazy"/><span className="story-image-tag">PRACTICAL IT TRAINING</span></div>
  </section>;
}

function Programmes() {
  return <section className="programmes-section"><div className="section-intro"><span className="story-kicker">Find your starting point</span><h2>Choose your path into IT</h2><p>Build a broad career foundation or focus on a single skill with one of our short-term modules.</p></div><div className="programme-grid">
    <article className="programme-panel"><span className="programme-index">01 / CAREER PATHWAYS</span><h3>Build a career foundation</h3>{courses.map(course => <Link key={course.slug} to={`/courses/${course.slug}`}>{course.name}<span aria-hidden="true">↗</span></Link>)}</article>
    <article className="programme-panel module-panel"><span className="programme-index">02 / SHORT-TERM MODULES</span><h3>Focus on one practical skill</h3>{moduleData.slice(0, 6).map(module => <Link key={module.slug} to={`/modules/${module.slug}`}>{module.name}<span aria-hidden="true">↗</span></Link>)}<Link className="programme-all" to="/modules">View all 14 modules <span aria-hidden="true">→</span></Link></article>
    <article className="programme-panel service-panel"><span className="programme-index">03 / CAREER SUPPORT</span><h3>Get ready for your next step</h3>{services.map(([name, description]) => <Link key={name} to="/services" title={description}>{name}<span aria-hidden="true">↗</span></Link>)}<Link className="programme-all" to="/careers">Explore careers at Lambiga <span aria-hidden="true">→</span></Link></article>
  </div></section>;
}

function Journey() {
  return <section className="journey-section"><span className="story-kicker">Your next chapter</span><h2>A practical path to progress</h2><ol className="journey">{['Learn', 'Practise', 'Prepare', 'Interview', 'Grow'].map(step => <li key={step}>{step}</li>)}</ol></section>;
}

export default function Home() {
  const [enquiryOpen, setEnquiryOpen] = useState(true);

  return <>
    <div className={`top home-hero${enquiryOpen ? ' enquiry-open' : ' enquiry-closed'}`}>
      <Slider/>
      <aside className="home-enquiry-shell" id="home-enquiry-panel" aria-label="Quick course enquiry" aria-hidden={!enquiryOpen} inert={!enquiryOpen}>
        <EnquiryForm/>
      </aside>
      <button className="home-enquiry-toggle" type="button" aria-controls="home-enquiry-panel" aria-expanded={enquiryOpen} onClick={() => setEnquiryOpen(open => !open)}>
        {enquiryOpen ? 'HIDE ENROLMENT' : 'SHOW ENROLMENT'} <span aria-hidden="true">{enquiryOpen ? '‹' : '›'}</span>
      </button>
    </div>
    <BrandMarquee/>
    <ImpactStats/>
    <Programmes/>
    <LearningStory/>
    <section className="soft"><span className="story-kicker">Lambiga Resource Management Pvt. Ltd. · West Tambaram</span><h2>IT training institute in Tambaram</h2><p>Lambiga Technologies, operated by Lambiga Resource Management Pvt. Ltd., welcomes learners from across Tambaram to practical courses in IT support, desktop engineering, networking, Windows Server, Linux, AWS, Azure and security, with guided labs and career preparation.</p><Link className="btn" to="/contact">VISIT OR CONTACT LAMBIGA</Link></section>
    <section className="soft"><span className="story-kicker">Choose a career pathway</span><h2>Popular career courses</h2><Cards/></section>
    <section className="home-why"><div><span className="story-kicker">About Lambiga</span><h2>From learning to earning.</h2><p>Practical IT infrastructure training in West Tambaram, Chennai. Learn concepts, practise in guided labs, troubleshoot scenarios and prepare for your next career step.</p><Link className="btn" to="/about">GET TO KNOW US</Link></div><div><h3>Learn through practice</h3><Checklist items={['Hands-on lab activities', 'Structured learning pathways', 'Troubleshooting practice', 'Interview and resume guidance', 'Classroom, online or hybrid options']}/></div></section>
    <Journey/>
    <Logos/>
    <section className="dark future"><span className="story-kicker">Growing horizons</span><h2>More ways to learn, coming soon</h2><p>These programmes are being explored and are not currently launched.</p><div className="orbit">{['Embedded Systems', 'Internet of Things', 'Full-Stack Development', 'UI/UX Design', 'Artificial Intelligence'].map(item => <div key={item}><small>UPCOMING</small>{item}</div>)}</div></section>
    <section className="dark student-section"><span className="story-kicker">Learners at Lambiga</span><h2>Skills grow through practice.</h2><Wall count={14}/><Link className="btn" to="/placements">EXPLORE STUDENT PLACEMENTS</Link></section>
    <CTA/>
  </>;
}
