import { render, screen, within } from '@testing-library/react';
import ContactLinks from './ContactLinks';
import HomePage from '../../pages/HomePage';
import { portfolio } from '../../data/portfolio';

const expectedLinks = [
  ['Email', 'mailto:hovik.poghosyan2005@gmail.com'],
  ['Phone', 'tel:+37498080305'],
  ['Instagram', 'https://www.instagram.com/poghosyan_hovik?hvrq=MWRpemFhcWVpZmR4NA%3D%3D&utm_source=qr'],
  ['Telegram', 'https://t.me/PoghosyanHovik'],
  ['LinkedIn', 'https://www.linkedin.com/in/hovik-poghosyan-89bb5a352'],
  ['WhatsApp', 'https://wa.me/37498080305'],
  ['Viber', 'viber://chat?number=%2B37498080305'],
  ['GitHub', 'https://github.com/HovikPoghosyan/'],
];

test('renders all eight contact methods with logos or icons and the supplied links', () => {
  render(<ContactLinks contact={portfolio.contact} />);
  const methods = within(screen.getByRole('navigation', { name: 'Contact methods' }));
  expect(methods.getAllByRole('link')).toHaveLength(8);
  expectedLinks.forEach(([label, url]) => {
    const link = methods.getByRole('link', { name: new RegExp(`^${label}`) });
    expect(link).toHaveAttribute('href', url);
    expect(link.querySelector('img, svg, [data-brand-logo]')).not.toBeNull();
    if (url.startsWith('https://')) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    } else {
      expect(link).not.toHaveAttribute('target');
    }
  });
  expect(methods.getByText(portfolio.contact.email)).toBeInTheDocument();
  expect(methods.getByText(portfolio.contact.phone)).toBeInTheDocument();
});

test('renders brand colors in both contact and footer logos', () => {
  render(<><ContactLinks contact={portfolio.contact} /><ContactLinks contact={portfolio.contact} compact /></>);
  ['Contact methods', 'Social links'].forEach(name => {
    const methods = within(screen.getByRole('navigation', { name }));
    [['Telegram', '#26A5E4'], ['WhatsApp', '#25D366'], ['Viber', '#7360F2'], ['GitHub', '#4ADE80']].forEach(([label, color]) => {
      const logo = methods.getByRole('link', { name: label }).querySelector('[data-brand-logo]');
      expect(logo.style.getPropertyValue('--brand-fill')).toBe(color);
      expect(logo.style.getPropertyValue('--brand-mask')).toContain('url(');
    });
    const instagram = methods.getByRole('link', { name: 'Instagram' }).querySelector('[data-brand-logo]');
    expect(instagram.style.getPropertyValue('--brand-fill')).toContain('linear-gradient');
    expect(methods.getByRole('link', { name: 'LinkedIn' }).querySelector('img')).toHaveAttribute('src');
  });
});

test('renders compact footer links without repeating email and phone details', () => {
  render(<ContactLinks contact={portfolio.contact} compact />);
  const methods = within(screen.getByRole('navigation', { name: 'Social links' }));
  expect(methods.getAllByRole('link')).toHaveLength(8);
  expect(methods.getByRole('link', { name: 'Email' })).toBeInTheDocument();
  expect(methods.queryByText(portfolio.contact.email)).not.toBeInTheDocument();
});

test('does not create placeholder links when contact information is missing', () => {
  const { container } = render(<ContactLinks contact={{}} />);
  expect(container).toBeEmptyDOMElement();
});

test('the homepage contact section includes the contact links', () => {
  render(<HomePage />);
  const section = within(screen.getByRole('region', { name: "Let's connect." }));
  expect(section.getAllByRole('link')).toHaveLength(8);
  expect(section.getByText('Viber links open in the Viber app.')).toBeInTheDocument();
});
