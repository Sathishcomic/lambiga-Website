import {useEffect, useRef, useState} from 'react';
import impactStats from '../data/impactStats.js';

function AnimatedValue({value, suffix}) {
  const [count, setCount] = useState(0);
  const valueRef = useRef(null);

  useEffect(() => {
    const node = valueRef.current;
    if (!node) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCount(value);
      return undefined;
    }

    let frame = 0;
    let observer;
    const animate = () => {
      const start = performance.now();
      const duration = 1500;
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          cancelAnimationFrame(frame);
          setCount(0);
          animate();
        } else {
          cancelAnimationFrame(frame);
          frame = 0;
          setCount(0);
        }
      }, {threshold: 0.35});
      observer.observe(node);
    } else {
      animate();
    }

    return () => {
      if (observer) observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={valueRef} className="impact-value">{count.toLocaleString('en-IN')}{suffix}</span>;
}

export default function ImpactStats() {
  return <section className="impact-section" aria-labelledby="impact-title">
    <div className="impact-heading">
      <span className="impact-eyebrow">Practical learning. Real momentum.</span>
      <h2 id="impact-title">The Lambiga impact</h2>
    </div>
    <div className="impact-stat-grid">
      {impactStats.map((stat, index) => <div className="impact-stat" key={stat.label} style={{'--stat-index': index}}>
        <AnimatedValue value={stat.value} suffix={stat.suffix}/>
        <span className="impact-label">{stat.label}</span>
      </div>)}
    </div>
  </section>;
}
