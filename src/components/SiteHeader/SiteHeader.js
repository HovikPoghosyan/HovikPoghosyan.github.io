import { useEffect, useState } from 'react';
import styles from './SiteHeader.module.css';

export default function SiteHeader({ initials, name, navigation, cvUrl }) {
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.find(entry => entry.isIntersecting);
      if (visible) setActiveSection(`#${visible.target.id}`);
    }, { rootMargin: '-10% 0px -60% 0px' });

    navigation.forEach(item => {
      const section = document.getElementById(item.href.slice(1));
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [navigation]);

  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#home" aria-label={`${name} — home`}>
        <span className={styles.monogram} aria-hidden="true">{initials.charAt(0)}</span>
        <span className={styles.brandName}>{name.split(' ')[0]}</span>
      </a>
      <nav aria-label="Main navigation" className={styles.navigation}>
        {navigation.map(item => <a key={item.href} href={item.href} aria-current={activeSection === item.href ? 'location' : undefined}>{item.label}</a>)}
      </nav>
      {cvUrl ? <a className={styles.download} href={cvUrl} download>Download CV <span aria-hidden="true">↓</span></a> : <button className={styles.download} type="button" disabled title="CV file coming soon">Download CV <span aria-hidden="true">↓</span></button>}
    </header>
  );
}
