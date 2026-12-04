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
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const pageTitle = {
      about: 'About',
      careers: 'Careers',
      courses: 'Courses',
      modules: 'Short-Term Modules',
      services: 'Services',
      placements: 'Placements',
      clients: 'Clients',
      contact: 'Contact'
    }[normalizedPath.split('/')[1]];
    const course = courses.find(item => normalizedPath.endsWith('/' + item.slug));
    const module = moduleData.find(item => normalizedPath.endsWith('/' + item.slug));
    const pageDescriptions = {
      '/': 'Lambiga Technologies (Lambiga Resource Management Pvt. Ltd.) offers practical IT training in Tambaram, Chennai, including support, networking, Linux, cloud and security.',
      '/about': 'Learn about Lambiga Technologies, a Chennai-based practical IT training provider focused on hands-on infrastructure skills and career development.',
      '/careers': 'Explore career opportunities with Lambiga Resource Management Pvt. Ltd. in practical technical education and IT training.',
      '/courses': 'Explore practical IT courses at Lambiga Technologies in desktop support, networking, Windows Server, Linux, cloud and IT security.',
      '/modules': 'Browse short-term IT training modules at Lambiga Technologies in hardware, networking, servers, cloud, security and service desk support.',
      '/services': 'Discover IT infrastructure and technical services from Lambiga Technologies in Chennai.',
      '/placements': 'Learn about career preparation and placement support at Lambiga Technologies in West Tambaram, Chennai.',
      '/clients': 'Meet organizations connected with Lambiga Technologies and its practical IT education services.',
      '/contact': 'Contact Lambiga Technologies in West Tambaram, Chennai for IT course information, schedules and enquiries.'
    };
    const title = course?.name || module?.name || (normalizedPath === '/' ? 'IT Training Institute in Tambaram, Chennai' : pageTitle || 'Page not found');
    const description = course
      ? `Study ${course.name} in West Tambaram, Chennai. ${course.plain}`
      : module
        ? `${module.name} training in West Tambaram, Chennai. ${module.summary}`
        : pageDescriptions[normalizedPath] || 'Explore practical IT training and technical courses from Lambiga Technologies in Chennai.';
    const metaDescription = description.length > 160 ? `${description.slice(0, 157).trimEnd()}...` : description;
    const canonicalUrl = `https://www.lambiga.com${normalizedPath === '/' ? '/' : normalizedPath}`;
    const isNotFound = normalizedPath !== '/' && !pageTitle && !course && !module;

    document.title = `${title} | Lambiga Technologies`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', metaDescription);
    document.querySelector('meta[name="robots"]')?.setAttribute('content', isNotFound ? 'noindex,follow' : 'index,follow');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metaDescription);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', metaDescription);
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
