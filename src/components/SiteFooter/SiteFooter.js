import styles from './SiteFooter.module.css';

export default function SiteFooter({ name, contact }) {
  const links = [
    { label: 'GitHub', url: contact.github },
    { label: 'LinkedIn', url: contact.linkedin },
  ].filter(link => link.url);

  return (
    <footer className={styles.footer}>
      <p>{name}</p>
      {links.length > 0 && <nav aria-label="Social links">{links.map(link => <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</nav>}
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
