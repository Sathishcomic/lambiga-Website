import {useMemo, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import moduleData from '../data/moduleData.js';
import '../styles/short-term-modules.css';

const categories = ['All modules', ...new Set(moduleData.map(module => module.category))];

export function ModuleCatalog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All modules');
  const filteredModules = useMemo(() => {
    const search = query.trim().toLowerCase();
    return moduleData.filter(module => {
      const matchesCategory = category === 'All modules' || module.category === category;
      const searchable = [module.name, module.summary, module.category, ...module.topics].join(' ').toLowerCase();
      return matchesCategory && (!search || searchable.includes(search));
    });
  }, [category, query]);

  return <>
    <header className="module-hero">
      <div className="module-hero-content">
        <span className="module-kicker">Focused learning. Real-world practice.</span>
        <h1>Short-term courses.<br/><em>Skills that move you forward.</em></h1>
        <p>Build practical IT skills one focused module at a time. Explore the topics, hands-on labs and outcomes before choosing your next step.</p>
        <a className="btn" href="#module-catalog">EXPLORE 14 MODULES <span aria-hidden="true">↓</span></a>
        <div className="module-hero-proof"><span>14 focused modules</span><span>Practical guided labs</span><span>Beginner-friendly options</span></div>
      </div>
      <div className="module-hero-art" aria-hidden="true">
        <div className="orbit-ring orbit-ring-one"></div><div className="orbit-ring orbit-ring-two"></div>
        <div className="hero-terminal"><div className="terminal-dots"><i></i><i></i><i></i><span>learning_lab</span></div><code><b>01</b> learn --by-doing<br/><b>02</b> practise --hands-on<br/><b>03</b> grow --your-career<br/><span className="terminal-cursor">▌</span></code></div>
        <span className="float-chip chip-one">IT SUPPORT</span><span className="float-chip chip-two">CLOUD</span><span className="float-chip chip-three">NETWORKING</span>
      </div>
    </header>
    <section className="module-catalog" id="module-catalog">
      <div className="module-section-heading">
        <div><span className="module-kicker">Find your next skill</span><h2>Explore short-term modules</h2></div>
        <p>Choose a topic to see what you’ll learn, who it’s for and what you’ll practise.</p>
      </div>
      <div className="module-filters">
        <label className="module-search"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search a skill or topic" aria-label="Search short-term modules"/></label>
        <div className="module-category-list" aria-label="Filter modules by category">
          {categories.map(item => <button key={item} type="button" className={category === item ? 'selected' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </div>
      <p className="module-results" aria-live="polite">Showing {filteredModules.length} of {moduleData.length} modules</p>
      {filteredModules.length ? <div className="module-card-grid">
        {filteredModules.map((module, index) => <article className="module-card" key={module.slug} style={{'--card-order': index}}>
          <div className="module-card-top"><span className="module-number">{String(moduleData.indexOf(module) + 1).padStart(2, '0')}</span><span className="module-category">{module.category}</span></div>
          <h3>{module.name}</h3><p>{module.summary}</p>
          <div className="module-card-meta"><span>{module.level}</span><span>Hands-on learning</span></div>
          <Link className="module-card-link" to={`/modules/${module.slug}`}>Explore course <span aria-hidden="true">↗</span></Link>
        </article>)}
      </div> : <div className="module-empty"><h3>No matching modules</h3><p>Try a different search term or select another category.</p><button type="button" onClick={() => {setQuery(''); setCategory('All modules');}}>Clear filters</button></div>}
      <p className="module-note">Course schedules, delivery mode and fees can vary by batch. <Link to="/contact">Talk to our team</Link> for current details.</p>
    </section>
  </>;
}

export function ModuleDetail() {
  const {slug} = useParams();
  const module = moduleData.find(item => item.slug === slug);
  if (!module) return <section className="module-not-found"><h1>Module not found</h1><p>That course may have moved. Browse all available short-term modules.</p><Link className="btn" to="/modules">BROWSE MODULES</Link></section>;

  return <>
    <header className="module-detail-hero">
      <div className="module-detail-inner">
        <div className="module-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/modules">Short-term modules</Link><span>/</span><span>{module.name}</span></div>
        <span className="module-kicker">{module.category} · {module.level}</span>
        <h1>{module.name}</h1><p>{module.summary}</p>
        <div className="module-detail-actions"><Link className="btn" to={`/contact?course=${encodeURIComponent(module.name)}`}>ASK ABOUT THIS COURSE <span aria-hidden="true">↗</span></Link><Link className="module-back-link" to="/modules">← Explore all modules</Link></div>
      </div>
    </header>
    <section className="module-detail-content">
      <article className="module-detail-main">
        <span className="module-kicker">Course overview</span><h2>Learn skills you can put into practice</h2>
        <p>{module.summary} Sessions combine clear explanations with guided practice so you can connect core concepts to typical workplace tasks.</p>
        <h2>What you’ll cover</h2><ul className="module-topic-list">{module.topics.map((topic, index) => <li key={topic}><span>{String(index + 1).padStart(2, '0')}</span>{topic}</li>)}</ul>
        <h2>Guided practical work</h2><p>Build confidence by working through realistic exercises in a supported learning environment.</p>
        <ul className="module-lab-list">{module.labs.map(lab => <li key={lab}><span aria-hidden="true">✓</span>{lab}</li>)}</ul>
        <div className="module-outcome"><span className="module-kicker">Your learning outcome</span><p>{module.outcomes}</p></div>
      </article>
      <aside className="module-detail-aside">
        <div className="module-aside-card"><span className="module-kicker">At a glance</span><h3>{module.name}</h3><dl><div><dt>Best suited for</dt><dd>{module.audience}</dd></div><div><dt>Experience level</dt><dd>{module.level}</dd></div><div><dt>Format</dt><dd>Ask about classroom, online and current batch options</dd></div></dl><Link className="btn" to={`/contact?course=${encodeURIComponent(module.name)}`}>ENQUIRE ABOUT THIS COURSE</Link><small>Course fees and schedule are shared by our team based on your preferred batch.</small></div>
        <div className="module-aside-note"><b>Not sure where to start?</b><p>Tell us what you want to learn and we’ll help you find a suitable module.</p><Link to="/contact">Get course guidance →</Link></div>
      </aside>
    </section>
    <section className="module-related"><span className="module-kicker">Keep exploring</span><h2>More short-term modules</h2><div className="module-related-links">{moduleData.filter(item => item.slug !== module.slug).slice(0, 3).map(item => <Link key={item.slug} to={`/modules/${item.slug}`}>{item.name}<span aria-hidden="true">↗</span></Link>)}</div></section>
  </>;
}
