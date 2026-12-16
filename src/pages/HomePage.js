import SiteHeader from '../components/SiteHeader/SiteHeader';
import Hero from '../components/Hero/Hero';
import FeaturedWork from '../components/FeaturedWork/FeaturedWork';
import SiteFooter from '../components/SiteFooter/SiteFooter';
import SkillsSection from '../components/SkillsSection/SkillsSection';
import ExperienceSection from '../components/ExperienceSection/ExperienceSection';
import { portfolio, navigation, projects, skillGroups, experience } from '../data/portfolio';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <SiteHeader initials={portfolio.initials} name={portfolio.name} navigation={navigation} cvUrl={portfolio.cvUrl} />
      <main id="main">
        <Hero profile={portfolio} />
        <FeaturedWork projects={projects} />
        <section id="about" className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div><p>{portfolio.about}</p><p className={styles.currentWork}>{portfolio.currentWork}</p>
            <dl className={styles.details}>
              <div><dt>Education</dt><dd>{portfolio.education}</dd></div>
              <div><dt>Languages</dt><dd>{portfolio.languages.join(' · ')}</dd></div>
            </dl>
          </div>
        </section>
        <SkillsSection groups={skillGroups} />
        <ExperienceSection experience={experience} />
        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <h2 id="contact-title">Let's connect.</h2>
          {portfolio.contact.email ? <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email} ↗</a> : <p>Contact details coming soon.</p>}
        </section>
      </main>
      <SiteFooter name={portfolio.name} contact={portfolio.contact} />
    </div>
  );
}
