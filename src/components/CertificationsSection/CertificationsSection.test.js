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
    const entry = within(element);
    expect(entry.getByText(credential.issuer)).toBeInTheDocument();
    const dates = element.querySelectorAll('dd');
    [credential.validFrom, credential.validUntil].forEach((date, index) => {
      if (date) {
        expect(dates[index].querySelector('time')).toHaveAttribute('datetime', date);
      } else {
        expect(dates[index]).toHaveTextContent('Not specified');
        expect(dates[index].querySelector('time')).toBeNull();
      }
    });
  });
});

test('only the two Google Partner Specialist credentials have specified expiry dates', () => {
  render(<CertificationsSection groups={certificationGroups} />);
  expect(screen.getAllByText('4 Mar 2027')).toHaveLength(2);
  expect(screen.getAllByText('Not specified')).toHaveLength(14);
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
