import {Link} from 'react-router-dom';
import {CTA, Checklist, Title} from '../components/SiteChrome.jsx';

const services = [
  ['Career Pathway Training', 'Six structured pathways with guided labs.', 'Anyone starting or growing in IT', 'Six pathways from desktop support to security', 'A route towards entry-level infrastructure roles'],
  ['Short-Term Modules', 'Pick one skill from 14 focused modules.', 'People who need one skill', '14 focused modules', 'Targeted learning'],
  ['College Training', 'Workshops, assessments, projects and batch programmes.', 'Colleges and institutions', 'Workshops, labs, assessments and projects', 'Practical exposure for student batches'],
  ['Interview Preparation', 'Technical questions and mock interviews.', 'Learners getting ready to interview', 'Technical questions and mock interviews', 'Practice explaining your skills'],
  ['Resume Guidance', 'A role-focused resume and job-search readiness.', 'Freshers and job seekers', 'Role-focused resume and job-search readiness', 'A clearer job application'],
  ['Placement Assistance', 'Career preparation and job-search support for learners.', 'Lambiga learners', 'Interview and placement preparation', 'Support with your job search']
];

export default function Services() {
  return <><Title title="Practical training. Career-focused support." sub="Classroom, live online or hybrid learning." img="lab"/>{services.map(([name, summary, audience, coverage, benefit], index) => <section key={name} className={index % 2 ? 'soft service-row reverse' : 'service-row'}><div><span className="story-kicker">0{index + 1} / Lambiga services</span><h2>{name}</h2><p>{summary}</p><Link className="btn" to={name === 'Short-Term Modules' ? '/modules' : '/contact'}>{name === 'Short-Term Modules' ? 'EXPLORE MODULES' : 'ENQUIRE NOW'}</Link></div><Checklist items={['Who it’s for: ' + audience, 'What is covered: ' + coverage, 'Learner benefit: ' + benefit]}/></section>)}<CTA/></>;
}
