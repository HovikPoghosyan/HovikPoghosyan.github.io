import { useEffect, useRef, useState } from 'react';
import styles from './SiteHeader.module.css';

export default function SiteHeader({ initials, name, navigation, cvUrl }) {
  const [activeSection, setActiveSection] = useState('#home');

  const headerRef = useRef(null);
  const navigationRef = useRef(null);

  useEffect(() => {
    const revealActiveLink = () => {
      const menu = navigationRef.current;
      if (!menu || menu.scrollWidth <= menu.clientWidth) return;
      const link = menu.querySelector('[aria-current="location"]');
      if (!link) return;

      const menuBounds = menu.getBoundingClientRect();
      const linkBounds = link.getBoundingClientRect();
      let left = menu.scrollLeft;
      if (link === menu.firstElementChild) {
        left = 0;
      } else if (linkBounds.left < menuBounds.left + 8) {
        left += linkBounds.left - menuBounds.left - 8;
      } else if (linkBounds.right > menuBounds.left + menu.clientWidth - 8) {
        left += linkBounds.right - menuBounds.left - menu.clientWidth + 8;
      }
      left = Math.max(0, Math.min(left, menu.scrollWidth - menu.clientWidth));
      if (left === menu.scrollLeft) return;

      // Scroll only the menu, never the document or the sticky header.
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (typeof menu.scrollTo === 'function') {
        menu.scrollTo({ left, behavior: reducedMotion ? 'instant' : 'smooth' });
      } else {
        menu.scrollLeft = left;
      }
    };
    revealActiveLink();
    window.addEventListener('resize', revealActiveLink);
    return () => window.removeEventListener('resize', revealActiveLink);
  }, [activeSection, navigation]);

  useEffect(() => {
    const sections = navigation
      .map(item => ({ href: item.href, element: document.getElementById(item.href.slice(1)) }))
      .filter(section => section.element);
    if (!sections.length) return;

    let frame = null;
    const updateActiveSection = () => {
      frame = null;
      // Use the actual header height, including its wrapped mobile navigation.
      const threshold = (headerRef.current?.getBoundingClientRect().bottom ?? 0) + 32;
      const orderedSections = sections
        .map(section => ({ ...section, top: section.element.getBoundingClientRect().top }))
        .sort((a, b) => a.top - b.top);
      let current = orderedSections[0];
      orderedSections.forEach(section => {
        if (section.top <= threshold) current = section;
      });
      // Short final sections may never reach the header before scrolling ends.
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = orderedSections[orderedSections.length - 1];
      }
      setActiveSection(current.href);
    };
    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleUpdate) : null;
    if (resizeObserver) resizeObserver.observe(document.documentElement);
    if (resizeObserver && headerRef.current) resizeObserver.observe(headerRef.current);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [navigation]);

  return (
    <header ref={headerRef} className={styles.header}>
      <a className={styles.brand} href="#home" aria-label={`${name} — home`}>
        <span className={styles.monogram} aria-hidden="true">HP</span>
        {/* <span className={styles.brandName}>{name.split(' ')[0]}</span> */}
      </a>
      <nav ref={navigationRef} aria-label="Main navigation" className={styles.navigation}>
        {navigation.map(item => <a key={item.href} href={item.href} aria-current={activeSection === item.href ? 'location' : undefined}>{item.label}</a>)}
      </nav>
      {cvUrl ? <a className={styles.download} href={cvUrl} download>Download CV <span aria-hidden="true">↓</span></a> : <button className={styles.download} type="button" disabled title="CV file coming soon">Download CV <span aria-hidden="true">↓</span></button>}
    </header>
  );
}
