import {Link} from 'react-router-dom';
import {CTA, Logos, Title, Wall} from '../components/SiteChrome.jsx';
import {trainingImages} from '../data/assets.js';

export default function Placements() {
  return <>
    <Title title="Learning that opens doors. Skills that build careers." sub="Practical learning, interview preparation and placement assistance." img="team"/>
    <section className="placement-intro"><div><span className="story-kicker">Career readiness</span><h2>Build confidence for your next opportunity.</h2><p>Our learner support includes interview practice, resume guidance and technical assessment preparation.</p><Link className="btn" to="/contact">TALK TO OUR TEAM</Link></div><img src={trainingImages.desktopSupport} alt="IT professional practising a desktop support task" loading="lazy"/></section>
    <section className="dark student-section"><span className="story-kicker">Student moments</span><h2>Every skill starts with practice.</h2><Wall count={35}/></section>
    <Logos/>
    <section className="placement-support"><span className="story-kicker">Your next step</span><h2>Placement assistance</h2><ul><li>Interview preparation</li><li>Resume guidance</li><li>Technical assessment practice</li><li>Mock interviews</li></ul></section>
    <CTA/>
  </>;
}
