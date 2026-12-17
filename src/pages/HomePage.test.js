import { render, screen, within } from '@testing-library/react';
import HomePage from './HomePage';

test('About me displays professional background and personal details', () => {
  render(<HomePage />);
  const about = within(screen.getByRole('region', { name: 'About me' }));
  expect(about.getByText(/professional experience at EPAM Systems/)).toBeInTheDocument();
  expect(about.getByText('Gyumri, Armenia')).toBeInTheDocument();
  expect(about.getByText('8 March 2005')).toHaveAttribute('datetime', '2005-03-08');
  expect(about.getByText('Armenian — Native · English — B2 · Russian — C1')).toBeInTheDocument();
  expect(about.getByText('Driving licence')).toBeInTheDocument();
  expect(about.getByText('Categories B, C and D')).toBeInTheDocument();
  const education = about.getAllByRole('listitem');
  expect(education).toHaveLength(3);
  expect(education[0]).toHaveTextContent('National Polytechnic University of Armenia');
  expect(education[0]).toHaveTextContent('2023 — 2027 (Expected)');
  expect(education[0]).toHaveTextContent("Bachelor's Degree in Computer Science");
  expect(education[0]).toHaveTextContent('Currently studying');
  expect(education[1]).toHaveTextContent('Foton School');
  expect(education[1]).toHaveTextContent('2015 — 2023 · Gyumri, Armenia');
  expect(education[1]).toHaveTextContent('Secondary Education');
  expect(education[2]).toHaveTextContent('School No. 20');
  expect(education[2]).toHaveTextContent('2011 — 2015');
  expect(education[2]).toHaveTextContent('Primary Education');
  expect(education[0].parentElement.tagName).toBe('OL');
});
