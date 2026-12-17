import { act, fireEvent, render, screen } from '@testing-library/react';
import SiteHeader from './SiteHeader';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

let tops;
let sections;
let pendingFrame;

beforeEach(() => {
  tops = { home: 0, about: 600, contact: 1400 };
  sections = Object.keys(tops).map(id => {
    const section = document.createElement('section');
    section.id = id;
    section.getBoundingClientRect = () => ({ top: tops[id] });
    document.body.appendChild(section);
    return section;
  });
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 });
  Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 2400 });
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
    pendingFrame = callback;
    return 1;
  });
  jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
});

afterEach(() => {
  sections.forEach(section => section.remove());
  jest.restoreAllMocks();
});

function mountHeader() {
  render(<SiteHeader name="Test" navigation={navigation} />);
  screen.getByRole('banner').getBoundingClientRect = () => ({ bottom: 88 });
}

function scroll() {
  fireEvent.scroll(window);
  act(() => pendingFrame());
}

test('updates the active link when scrolling down and back up, ignoring missing sections', () => {
  mountHeader();
  expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'location');
  tops = { home: -600, about: 100, contact: 800 };
  scroll();
  expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'location');
  expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('link', { name: 'Projects' })).not.toHaveAttribute('aria-current');
  tops = { home: -100, about: 500, contact: 1300 };
  scroll();
  expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'location');
});

test('uses the actual height of a wrapped header on resize', () => {
  mountHeader();
  screen.getByRole('banner').getBoundingClientRect = () => ({ bottom: 160 });
  tops = { home: -400, about: 180, contact: 900 };
  fireEvent.resize(window);
  act(() => pendingFrame());
  expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'location');
});

test('selects the last section at the bottom even when it cannot reach the header', () => {
  mountHeader();
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 1600 });
  tops = { home: -1600, about: -1000, contact: 400 };
  scroll();
  expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'location');
});

function mockScrollableMenu() {
  const menu = screen.getByRole('navigation', { name: 'Main navigation' });
  Object.defineProperty(menu, 'clientWidth', { configurable: true, value: 200 });
  Object.defineProperty(menu, 'scrollWidth', { configurable: true, value: 500 });
  menu.getBoundingClientRect = () => ({ left: 16, right: 216 });
  menu.scrollTo = jest.fn(({ left }) => { menu.scrollLeft = left; });
  return menu;
}

test('reveals an off-screen active link and returns the menu to the start for Home', () => {
  mountHeader();
  const menu = mockScrollableMenu();
  screen.getByRole('link', { name: 'Contact' }).getBoundingClientRect = () => ({ left: 430, right: 490 });
  tops = { home: -1400, about: -800, contact: 100 };
  scroll();
  expect(menu.scrollTo).toHaveBeenLastCalledWith({ left: 282, behavior: 'smooth' });

  tops = { home: -100, about: 500, contact: 1300 };
  scroll();
  expect(menu.scrollTo).toHaveBeenLastCalledWith({ left: 0, behavior: 'smooth' });
  expect(window.scrollY).toBe(0);
});

test('does not scroll the menu when the selected link is already visible', () => {
  mountHeader();
  const menu = mockScrollableMenu();
  screen.getByRole('link', { name: 'About' }).getBoundingClientRect = () => ({ left: 60, right: 120 });
  tops = { home: -600, about: 100, contact: 800 };
  scroll();
  expect(menu.scrollTo).not.toHaveBeenCalled();
});
