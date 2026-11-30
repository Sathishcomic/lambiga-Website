import {useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import data from '../data/site.json';
import {Cards, Checklist, CTA, Title, courses} from '../components/SiteChrome.jsx';
import moduleData from '../data/moduleData.js';
import NotFound from './NotFound.jsx';

export function Courses() {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('All');
  const list = courses.filter(course => (level === 'All' || course.level === level) && (course.name + ' ' + course.mods.join(' ')).toLowerCase().includes(query.toLowerCase()));
  return <>
    <Title title="Find your path into the world of IT" sub="Six career pathways with guided labs and practical learning." img="net"/>
    <section><div className="filters"><input type="search" placeholder="Search courses or topics" aria-label="Search courses" value={query} onChange={event => setQuery(event.target.value)}/>{['All', ...new Set(courses.map(course => course.level))].map(item => <button key={item} aria-pressed={item === level} onClick={() => setLevel(item)}>{item}</button>)}</div>{list.length ? <Cards list={list}/> : <p>No courses match your search.</p>}</section>
    <section className="soft course-guidance"><span className="story-kicker">Not sure where to start?</span><h2>Choose a direction</h2><Checklist items={['New to IT: IT Support & Desktop Engineering', 'Interested in networks: Networking Engineering', 'Company servers and users: Windows Server', 'Linux servers: Linux Administration', 'Know basic IT and want cloud: Cloud & Virtualization', 'Keeping systems safe: IT Security']}/></section>
    <section className="module-promo"><div><span className="story-kicker">Learn one skill at a time</span><h2>Explore short-term modules</h2><p>Hardware, networking, server, cloud, security and service desk topics with focused practical details.</p><Link className="btn" to="/modules">VIEW ALL 14 MODULES</Link></div><div className="module-promo-list">{moduleData.slice(0, 4).map(module => <Link key={module.slug} to={`/modules/${module.slug}`}>{module.name}<span>↗</span></Link>)}</div></section>
    <CTA/>
  </>;
}

export function CourseDetails() {
  const {slug} = useParams();
  const index = courses.findIndex(course => course.slug === slug);
  if (index < 0) return <NotFound/>;
  const course = courses[index];
  return <>
    <Title title={course.name} sub={`${course.line} ${course.level} · 45 working days`} img={course.slug}/>
    <div className="detail"><article><h2>Overview</h2><p>{course.plain}</p><h2>Who should join?</h2><p>{course.who}</p><p><b>Eligibility:</b> Any degree with a computer background.</p><h2>Syllabus</h2><ol className="mods">{course.mods.map(item => <li key={item}>{item}</li>)}</ol><h2>Practical labs</h2><Checklist items={course.labs}/><h2>What you will gain</h2><p>{course.gain}</p><h2>Career roles</h2><p>{course.roles}</p><h2>Next exam to aim for</h2><p>{data.exams[index]}</p><small>This training is not official vendor exam preparation.</small><h2>Questions</h2><details><summary>How long is the course?</summary><p>45 working days, Monday to Friday, 2 hours a day, with an optional Saturday lab or assessment.</p></details><details><summary>What are the fees?</summary><p>Contact us for current course details.</p></details><h2>Related courses</h2><div className="chips">{[1, 2].map(offset => {const related = courses[(index + offset) % courses.length]; return <Link key={related.slug} to={`/courses/${related.slug}`}>{related.name}</Link>;})}</div></article><aside><Link className="btn" to={`/contact?course=${encodeURIComponent(course.name)}`}>ENQUIRE ABOUT THIS COURSE</Link></aside></div>
    <CTA/>
  </>;
}
