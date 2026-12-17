import ContactLinks from '../ContactLinks/ContactLinks';
import styles from './SiteFooter.module.css';

export default function SiteFooter({ name, contact }) {

  return (
    <footer className={styles.footer}>
      <p>&copy; 2026 {name}</p>
      {/* <ContactLinks contact={contact} compact /> */}
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
