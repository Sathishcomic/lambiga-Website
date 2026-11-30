import {useEffect, useRef} from 'react';
import {Route, Routes, useLocation} from 'react-router-dom';
import {Footer, Header, courses} from '../components/SiteChrome.jsx';
import moduleData from '../data/moduleData.js';
import About from './About.jsx';
import Careers from './Careers.jsx';
import {CourseDetails, Courses} from './Courses.jsx';
import Clients from './Clients.jsx';
import Contact from './Contact.jsx';
import Home from './Home.jsx';
import NotFound from './NotFound.jsx';
import {ModuleCatalog, ModuleDetail} from '../components/ShortTermModules.jsx';
import Placements from './Placements.jsx';
import Services from './Services.jsx';

export default function App() {
  const {pathname} = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const pageTitle = {
      about: 'About',
      careers: 'Careers',
      courses: 'Courses',
      modules: 'Short-Term Modules',
      services: 'Services',
      placements: 'Placements',
      clients: 'Clients',
      contact: 'Contact'
    }[pathname.split('/')[1]];
    const course = courses.find(item => pathname.endsWith('/' + item.slug));
    const module = moduleData.find(item => pathname.endsWith('/' + item.slug));
    document.title = `${course?.name || module?.name || pageTitle || 'IT Training in West Tambaram'} | Lambiga Technologies`;
  }, [pathname]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const targets = main.querySelectorAll([
      '.phead',
      '.phead > *',
      'section',
      'section > *',
      '.cards > *',
      '.programme-grid > *',
      '.impact-stat-grid > *',
      '.journey > *',
      '.wall > *',
      '.chips > *',
      '.careers-how li',
      '.module-card',
      '.module-related-links > *',
      '.detail article > *'
    ].join(','));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});

    targets.forEach((target, index) => {
      target.classList.add('scroll-reveal');
      target.style.setProperty('--reveal-delay', `${index % 4 * 45}ms`);
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return <><Header/><main key={pathname} ref={mainRef}><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/careers" element={<Careers/>}/>
    <Route path="/courses" element={<Courses/>}/>
    <Route path="/courses/:slug" element={<CourseDetails/>}/>
    <Route path="/modules" element={<ModuleCatalog/>}/>
    <Route path="/modules/:slug" element={<ModuleDetail/>}/>
    <Route path="/services" element={<Services/>}/>
    <Route path="/placements" element={<Placements/>}/>
    <Route path="/clients" element={<Clients/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></main><Footer/></>;
}
