import instagramLogo from '../../assets/brands/instagram/instagram.svg';
import telegramLogo from '../../assets/brands/telegram/telegram.svg';
import linkedinLogo from '../../assets/brands/linkedin.svg';
import whatsappLogo from '../../assets/brands/whatsapp/whatsapp.svg';
import viberLogo from '../../assets/brands/viber/viber.svg';
import githubLogo from '../../assets/brands/github/github.svg';
import styles from './ContactLinks.module.css';

const platforms = [
  { key: 'instagram', label: 'Instagram', logo: instagramLogo, color: 'linear-gradient(45deg, #FEDA75, #FA7E1E, #D62976, #962FBF, #4F5BD5)' },
  { key: 'telegram', label: 'Telegram', logo: telegramLogo, color: '#26A5E4' },
  { key: 'linkedin', label: 'LinkedIn', logo: linkedinLogo },
  { key: 'whatsapp', label: 'WhatsApp', logo: whatsappLogo, color: '#25D366' },
  { key: 'viber', label: 'Viber', logo: viberLogo, color: '#7360F2' },
  { key: 'github', label: 'GitHub', logo: githubLogo, color: '#4ADE80' },
];

function ContactIcon({ type }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === 'email' ? <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></> : <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z" />}
    </svg>
  );
}

export default function ContactLinks({ contact, compact = false }) {
  const links = [
    ...(contact.email ? [{ key: 'email', label: 'Email', detail: contact.email, url: `mailto:${contact.email}` }] : []),
    ...(contact.phone ? [{ key: 'phone', label: 'Phone', detail: contact.phone, url: `tel:${contact.phone}` }] : []),
    ...platforms.filter(platform => contact[platform.key]).map(platform => ({ ...platform, url: contact[platform.key] })),
  ];
  if (!links.length) return null;

  return (
    <nav className={compact ? styles.compact : styles.links} aria-label={compact ? 'Social links' : 'Contact methods'}>
      {links.map(link => {
        const external = link.url.startsWith('https://');
        return (
          <a key={link.key} href={link.url} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} title={link.key === 'viber' ? 'Open chat in the Viber app' : undefined}>
            <span className={styles.logo}>
              {link.color ? <span className={styles.coloredLogo} data-brand-logo={link.key} aria-hidden="true" style={{ '--brand-fill': link.color, '--brand-mask': `url("${link.logo}")` }} /> : link.logo ? <img src={link.logo} alt="" width="24" height="24" /> : <ContactIcon type={link.key} />}
            </span>
            <span className={styles.text}><span className={styles.label}>{link.label}</span>{!compact && link.detail && <span className={styles.detail}>{link.detail}</span>}</span>
            {!compact && external && <span className={styles.arrow} aria-hidden="true">↗</span>}
          </a>
        );
      })}
    </nav>
  );
}
