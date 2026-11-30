import {CTA, Logos, Title, logos} from '../components/SiteChrome.jsx';

export default function Clients() {
  return <><Title title="Trust built through people. Relationships built through skills." sub="Learner placement logos shown for informational purposes; logos do not imply a current partnership." img="team"/><Logos/><section className="soft"><span className="story-kicker">Learner destinations</span><h2>Companies represented in our learner outcomes</h2><div className="grid">{logos.map(index => <img key={index} src={`/img/co${index}.webp`} alt="Company logo" loading="lazy"/>)}</div></section><CTA/></>;
}
