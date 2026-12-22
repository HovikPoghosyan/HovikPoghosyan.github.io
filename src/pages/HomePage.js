import SiteHeader from '../components/SiteHeader/SiteHeader';
import Hero from '../components/Hero/Hero';
import AboutSection from '../components/AboutSection/AboutSection';
import SiteFooter from '../components/SiteFooter/SiteFooter';
import ContactLinks from '../components/ContactLinks/ContactLinks';
import SkillsSection from '../components/SkillsSection/SkillsSection';
import ExperienceSection from '../components/ExperienceSection/ExperienceSection';
import CertificationsSection from '../components/CertificationsSection/CertificationsSection';
import { portfolio, navigation, skillGroups, experience, certificationGroups } from '../data/portfolio';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <SiteHeader initials={portfolio.initials} name={portfolio.name} navigation={navigation} cvUrl={portfolio.cvUrl} />
      <main id="main">
        <Hero profile={portfolio} />
        <AboutSection profile={portfolio} />
        <SkillsSection groups={skillGroups} />
        <ExperienceSection experience={experience} />
        <CertificationsSection groups={certificationGroups} />
        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <h2 id="contact-title">Let's connect.</h2>
          <ContactLinks contact={portfolio.contact} />
        </section>
      </main>
      <SiteFooter name={portfolio.name} contact={portfolio.contact} />
    </div>
  );
}
