import {Link} from 'react-router-dom';
import {Checklist, CTA, Title} from '../components/SiteChrome.jsx';
import {trainingImages} from '../data/assets.js';

const values = ['Excellence', 'Integrity', 'Quality', 'Partnership', 'Innovation', 'Student-Centric', 'Career Growth', 'Trust', 'Efficiency', 'Global Standards', 'Continuous Learning', 'Commitment'];

export default function About() {
  return <>
    <Title title="The people behind technical career transformation" sub="Building industry-ready IT professionals through practical technical education." img="cls"/>
    <section className="split about-purpose"><div><span className="story-kicker">Our vision</span><h2>Confidence comes from learning and discipline.</h2><p>To be Chennai’s most trusted launchpad for practical IT infrastructure careers, where every learner can find a fault, fix it and explain it with confidence.</p></div><div><span className="story-kicker">Our mission</span><h2>Build skills that work in the real world.</h2><p>We empower individuals and teams through practical, skill-based technical training grounded in professionalism, clear practice and continuous learning.</p></div></section>
    <section className="soft about-story"><img className="photo" src={trainingImages.teamPlanning} alt="IT professionals collaborating on an infrastructure plan" loading="lazy"/><div><span className="story-kicker">Our story</span><h2>Rooted in practical learning.</h2><p>Lambiga Resource Management Pvt. Ltd. was incorporated on 13 November 2020 and registered under ROC Chennai.</p><h3>How we teach</h3><Checklist items={['Learn the technology', 'Watch a demonstration', 'Practise it yourself', 'Troubleshoot realistic scenarios', 'Assess your skills', 'Prepare for your career']}/></div></section>
    <section className="about-values"><span className="story-kicker">The way we work</span><h2>Our core values</h2><div className="chips">{values.map(value => <span key={value}>{value}</span>)}</div></section>
    <section className="about-infrastructure"><div><span className="story-kicker">Our training focus</span><h2>Infrastructure skills for a connected world.</h2><p>Hardware, networking, Windows Server, Linux, cloud and security skills practised in guided lab environments.</p><Link className="btn" to="/courses">DISCOVER OUR COURSES</Link></div><img className="photo" src={trainingImages.networkRack} alt="Network racks in a modern infrastructure environment" loading="lazy"/></section>
    <CTA/>
  </>;
}
