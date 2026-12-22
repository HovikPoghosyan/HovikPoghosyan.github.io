import TechnologyOrbit from './TechnologyOrbit';
import CosmicScene from './CosmicScene';
import styles from './Hero.module.css';

export default function Hero({ profile }) {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <CosmicScene />
      <div className={styles.copy}>
        {/* <p className={styles.role}><span aria-hidden="true" />{profile.role}</p> */}
        <h1 id="hero-title" aria-label={`Hi, I'm ${profile.name}. I build digital experiences.`}>
          <span className={styles.greeting}>Hi, I'm <span className={styles.name}>{profile.firstName || profile.name}</span></span>
          <span className={styles.headline}>I turn ideas into</span>
          <span className={styles.gradientText}>digital experiences.</span>
        </h1>
        <p className={styles.tagline}>For web and mobile. Built with care.</p>
        <span className={styles.divider} aria-hidden="true" />
        <p className={styles.summary}>{profile.summary}</p>
        <p className={styles.currentWork}>{profile.currentWork}</p>
        <div className={styles.actions}>
          <a className={styles.primaryAction} href="#experience">Explore my work <span aria-hidden="true">→</span></a>
          <a className={styles.secondaryAction} href="#contact">Let's talk <span aria-hidden="true">↗</span></a>
          {/* {profile.cvUrl && <a className={styles.cvAction} href={profile.cvUrl} download>Download CV <span aria-hidden="true">↓</span></a>} */}
        </div>
        <ul className={styles.highlights} aria-label="Engineering focus">
          <li><span aria-hidden="true">&lt;/&gt;</span><div><strong>React & Next.js</strong><small>Web development</small></div></li>
          <li><span aria-hidden="true">✦</span><div><strong>EPAM Systems</strong><small>Professional experience</small></div></li>
          <li><span aria-hidden="true">↗</span><div><strong>Web & mobile</strong><small>Cross-platform development</small></div></li>
        </ul>
      </div>
      <div className={styles.visual}>
        <div className={styles.aura} aria-hidden="true" />
        <div className={styles.orbitTrack} aria-hidden="true" />
        <div className={styles.secondTrack} aria-hidden="true" />
        <div className={styles.portraitFrame}>
          {profile.portrait ? (
            <img className={styles.portrait} src={profile.portrait.src} alt={profile.portrait.alt} width="864" height="1152" fetchPriority="high" />
          ) : (
            <div className={styles.portraitPlaceholder} aria-label="Portrait placeholder"><span>{profile.initials}</span><small>Portrait coming soon</small></div>
          )}
        </div>
        <TechnologyOrbit technologies={profile.technologies} />
      </div>
      {/* <a className={styles.scrollPrompt} href="#work"><span className={styles.mouse} aria-hidden="true"><i /></span>Scroll to explore</a> */}
    </section>
  );
}
