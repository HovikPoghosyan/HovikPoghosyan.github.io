import SiteHeader from '../components/SiteHeader/SiteHeader';
import Hero from '../components/Hero/Hero';
import FeaturedWork from '../components/FeaturedWork/FeaturedWork';
import SiteFooter from '../components/SiteFooter/SiteFooter';
import ContactLinks from '../components/ContactLinks/ContactLinks';
import SkillsSection from '../components/SkillsSection/SkillsSection';
import ExperienceSection from '../components/ExperienceSection/ExperienceSection';
import CertificationsSection from '../components/CertificationsSection/CertificationsSection';
import { portfolio, navigation, projects, skillGroups, experience, certificationGroups } from '../data/portfolio';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <SiteHeader initials={portfolio.initials} name={portfolio.name} navigation={navigation} cvUrl={portfolio.cvUrl} />
      <main id="main">
        <Hero profile={portfolio} />
        {/* <FeaturedWork projects={projects} /> */}
        <section id="about" className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div><p>{portfolio.about}</p><p className={styles.currentWork}>{portfolio.currentWork}</p>
            <dl className={styles.details}>
              <div><dt>From</dt><dd>{portfolio.location}</dd></div>
              <div><dt>Date of birth</dt><dd><time dateTime={portfolio.dateOfBirth}>{new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${portfolio.dateOfBirth}T00:00:00Z`))}</time></dd></div>
              <div><dt>Education</dt><dd>
                <ol className={styles.education}>
                  {portfolio.education.map(item => <li key={item.institution}>
                    <p className={styles.institution}>{item.institution}</p>
                    <p className={styles.educationPeriod}>{item.period}{item.location && ` · ${item.location}`}</p>
                    <p>{item.qualification}</p>
                    {item.status && <p className={styles.studyStatus}>{item.status}</p>}
                  </li>)}
                </ol>
              </dd></div>
              <div><dt>Languages</dt><dd>{portfolio.languages.join(' · ')}</dd></div>
              <div><dt>Driving licence</dt><dd>{portfolio.drivingLicence}</dd></div>
            </dl>
          </div>
        </section>
        <SkillsSection groups={skillGroups} />
        <ExperienceSection experience={experience} />
        <CertificationsSection groups={certificationGroups} />
        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <h2 id="contact-title">Let's connect.</h2>
          <ContactLinks contact={portfolio.contact} />
          <p>Viber links open in the Viber app.</p>
        </section>
      </main>
      <SiteFooter name={portfolio.name} contact={portfolio.contact} />
    </div>
  );
}
