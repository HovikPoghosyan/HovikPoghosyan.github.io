import { render, screen, within } from '@testing-library/react';
import CertificationsSection from './CertificationsSection';
import { certificationGroups } from '../../data/portfolio';
import App from '../../App';

const credentials = certificationGroups.flatMap(group => group.items);

test('renders all 15 supplied credentials with their issuers and known dates', () => {
  render(<CertificationsSection groups={certificationGroups} />);
  const section = within(screen.getByRole('region', { name: 'Certifications' }));
  expect(section.getAllByRole('listitem')).toHaveLength(15);
  expect(section.getAllByRole('heading', { level: 3 })).toHaveLength(3);
  credentials.forEach(credential => {
    const heading = section.getByRole('heading', { level: 4, name: credential.title });
    const element = heading.closest('li');
    expect(element).toHaveAttribute('data-aos', 'fade-up');
    const entry = within(element);
    expect(entry.getByText(credential.issuer)).toBeInTheDocument();
    const dates = element.querySelectorAll('dd');
    expect(dates).toHaveLength(1);
    expect(entry.getByText('Valid from')).toBeInTheDocument();
    if (credential.validFrom) {
      expect(dates[0].querySelector('time')).toHaveAttribute('datetime', credential.validFrom);
    } else {
      expect(dates[0]).toHaveTextContent('Not specified');
      expect(dates[0].querySelector('time')).toBeNull();
    }
  });
});

test('cards show start dates and a blue shield verification badge', () => {
  render(<CertificationsSection groups={certificationGroups} />);
  expect(screen.queryByText('Valid until')).not.toBeInTheDocument();
  const badges = screen.getAllByText('Verified');
  expect(badges).toHaveLength(credentials.length);
  badges.forEach(badge => {
    expect(badge.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
  expect(new Set(credentials.map(credential => credential.title)).size).toBe(15);
});

test('renders separate Open links with issuer logos and plain-text titles', () => {
  render(<CertificationsSection groups={certificationGroups} />);
  const section = within(screen.getByRole('region', { name: 'Certifications' }));
  expect(section.getAllByRole('link')).toHaveLength(15);
  credentials.forEach(credential => {
    if (credential.url) {
      const link = section.getByRole('link', { name: `Open ${credential.title} (opens in a new tab)` });
      expect(link).toHaveTextContent('Open');
      const heading = section.getByRole('heading', { level: 4, name: credential.title });
      expect(heading.querySelector('a')).toBeNull();
      const logo = heading.closest('li').querySelector('img');
      expect(logo).toHaveAttribute('src');
      expect(logo).toHaveAttribute('alt', '');
      expect(link).toHaveAttribute('href', credential.url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(new URL(credential.url).protocol).toBe('https:');
    } else {
      expect(section.queryByRole('link', { name: credential.title })).not.toBeInTheDocument();
    }
  });
});

test('the header links to the rendered certifications section', () => {
  render(<App />);
  const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));
  expect(navigation.getByRole('link', { name: 'Certifications' })).toHaveAttribute('href', '#certifications');
  expect(screen.getByRole('region', { name: 'Certifications' })).toHaveAttribute('id', 'certifications');
});

test('the README includes every credential with the same link, issuer, and dates', () => {
  const fs = require('fs');
  const path = require('path');
  const readme = fs.readFileSync(path.join(process.cwd(), 'README.md'), 'utf8');
  // README uses fixed month abbreviations; Intl may render September as Sept.
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const format = value => {
    if (!value) return 'Not specified';
    const [year, month, day] = value.split('-');
    return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
  };
  credentials.forEach(credential => {
    const title = credential.url ? `[${credential.title}](${credential.url})` : credential.title;
    expect(readme).toContain(`| ${title} | ${credential.issuer} | ${format(credential.validFrom)} | ${format(credential.validUntil)} |`);
  });
  expect(readme).not.toContain('(#training)');
  ['Contentstack', 'Rovo', 'Tackling Climate Risk'].forEach(removed => {
    expect(readme).not.toContain(removed);
    expect(credentials.some(credential => credential.title.includes(removed))).toBe(false);
  });
});
