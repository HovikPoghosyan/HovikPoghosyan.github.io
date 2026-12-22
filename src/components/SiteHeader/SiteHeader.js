import { useEffect, useId, useRef, useState } from 'react';
import styles from './SiteHeader.module.css';

export default function SiteHeader({ initials, name, navigation, cvUrl }) {
  const [activeSection, setActiveSection] = useState('#home');

  const headerRef = useRef(null);
  const navigationRef = useRef(null);
  const navigationId = useId();
  const [menuCollapsed, setMenuCollapsed] = useState(false);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);
    let direction = 0;
    let distance = 0;
    let previousWidth = window.innerWidth;
    const resetOnWidthChange = () => {
      // Mobile address bars resize the viewport height during scrolling.
      // Only a width change (rotation or a breakpoint change) resets the menu.
      if (window.innerWidth === previousWidth) return;
      previousWidth = window.innerWidth;
      previousY = Math.max(0, window.scrollY);
      direction = 0;
      distance = 0;
      setMenuCollapsed(false);
    };
    const followScroll = () => {
      previousWidth = window.innerWidth;
      // Clamp overscroll so a bounce at the page edges doesn't toggle the menu.
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.max(0, Math.min(window.scrollY, maxY));
      const delta = y - previousY;
      previousY = y;
      if (window.innerWidth > 600 || y <= 48 || navigationRef.current?.contains(document.activeElement)) {
        distance = 0;
        direction = 0;
        setMenuCollapsed(false);
        return;
      }
      if (!delta) return;
      const nextDirection = Math.sign(delta);
      if (nextDirection !== direction) distance = 0;
      direction = nextDirection;
      distance += Math.abs(delta);
      // Ignore small movements; only collapse after leaving the top of the page.
      if (distance >= 24) {
        setMenuCollapsed(direction > 0 && y > 96);
        distance = 0;
      }
    };
    window.addEventListener('scroll', followScroll, { passive: true });
    window.addEventListener('resize', resetOnWidthChange);
    return () => {
      window.removeEventListener('scroll', followScroll);
      window.removeEventListener('resize', resetOnWidthChange);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const previousHeight = root.style.getPropertyValue('--header-height');
    const measureHeader = () => {
      const header = headerRef.current;
      const height = header?.getBoundingClientRect().height;
      if (!height) return;
      // The mobile menu floats below a stable bar. Reserve its full height
      // whether visible or hidden, so animation never shifts the document.
      const menuHeight = window.innerWidth <= 600 ? (navigationRef.current?.getBoundingClientRect().height || 0) : 0;
      header.style.setProperty('--mobile-nav-height', `${menuHeight}px`);
      root.style.setProperty('--header-height', `${height + menuHeight}px`);
    };
    measureHeader();
    window.addEventListener('resize', measureHeader);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureHeader) : null;
    if (observer && headerRef.current) observer.observe(headerRef.current);
    if (observer && navigationRef.current) observer.observe(navigationRef.current);
    return () => {
      window.removeEventListener('resize', measureHeader);
      observer?.disconnect();
      if (previousHeight) root.style.setProperty('--header-height', previousHeight);
      else root.style.removeProperty('--header-height');
    };
  }, []);

  useEffect(() => {
    const revealActiveLink = () => {
      const menu = navigationRef.current;
      if (menuCollapsed || !menu || menu.scrollWidth <= menu.clientWidth) return;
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
  }, [activeSection, navigation, menuCollapsed]);

  useEffect(() => {
    const sections = navigation
      .map(item => ({ href: item.href, element: document.getElementById(item.href.slice(1)) }))
      .filter(section => section.element);
    if (!sections.length) return;

    let frame = null;
    const updateActiveSection = () => {
      frame = null;
      // Keep section tracking consistent with the stable mobile anchor offset.
      const menuHeight = window.innerWidth <= 600 ? (navigationRef.current?.getBoundingClientRect().height || 0) : 0;
      const threshold = (headerRef.current?.getBoundingClientRect().bottom ?? 0) + menuHeight + 32;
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
    <header ref={headerRef} className={styles.header} data-menu-collapsed={menuCollapsed} onPointerEnter={event => { if (event.pointerType === 'mouse') setMenuCollapsed(false); }} onTouchStart={() => setMenuCollapsed(false)} onFocusCapture={() => setMenuCollapsed(false)}>
      <a className={styles.brand} href="#home" aria-label={`${name} — home`}>
        <span className={styles.monogram} aria-hidden="true">HP</span>
        {/* <span className={styles.brandName}>{name.split(' ')[0]}</span> */}
      </a>
      <nav id={navigationId} ref={navigationRef} inert={menuCollapsed ? true : undefined} aria-label="Main navigation" className={styles.navigation}>
        {navigation.map(item => <a key={item.href} href={item.href} aria-current={activeSection === item.href ? 'location' : undefined}>{item.label}</a>)}
      </nav>
      {cvUrl ? <a className={styles.download} href={cvUrl} download>Download CV <span aria-hidden="true">↓</span></a> : <button className={styles.download} type="button" disabled title="CV file coming soon">Download CV <span aria-hidden="true">↓</span></button>}
    </header>
  );
}
