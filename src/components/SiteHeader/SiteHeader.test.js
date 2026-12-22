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
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1024 });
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

test('anchor offsets match the header height so Contact is selected at its landing position', () => {
  mountHeader();
  const header = screen.getByRole('banner');
  header.getBoundingClientRect = () => ({ height: 120, bottom: 120 });
  tops = { home: -1800, about: -900, contact: 136 };
  fireEvent.resize(window);
  act(() => pendingFrame());
  expect(document.documentElement.style.getPropertyValue('--header-height')).toBe('120px');
  expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'location');
  expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');

  header.getBoundingClientRect = () => ({ height: 80, bottom: 80 });
  tops.contact = 96;
  fireEvent.resize(window);
  act(() => pendingFrame());
  expect(document.documentElement.style.getPropertyValue('--header-height')).toBe('80px');
  expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'location');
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

function scrollToY(y) {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
  scroll();
}

function mountMobileHeader() {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
  mountHeader();
  return screen.getByRole('banner');
}

test('mobile menu collapses scrolling down and reopens scrolling up without reacting to jitter', () => {
  const header = mountMobileHeader();
  const menu = screen.getByRole('navigation', { name: 'Main navigation' });
  scrollToY(200);
  expect(header).toHaveAttribute('data-menu-collapsed', 'true');
  expect(menu).toHaveAttribute('inert');
  expect(screen.queryByRole('button', { name: 'Menu' })).not.toBeInTheDocument();
  scrollToY(197);
  expect(header).toHaveAttribute('data-menu-collapsed', 'true');
  scrollToY(170);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
  expect(menu).not.toHaveAttribute('inert');
});

test('mobile menu is visible near the top and reopens when returning to the top', () => {
  const header = mountMobileHeader();
  scrollToY(40);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
  scrollToY(200);
  expect(header).toHaveAttribute('data-menu-collapsed', 'true');
  scrollToY(0);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
});

test('touch and hover can reveal collapsed mobile navigation without a Menu button', () => {
  const header = mountMobileHeader();
  scrollToY(200);
  fireEvent.touchStart(header);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
  scrollToY(240);
  const mouseEnter = new Event('pointerover', { bubbles: true });
  Object.defineProperty(mouseEnter, 'pointerType', { value: 'mouse' });
  fireEvent(header, mouseEnter);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
  expect(screen.queryByRole('button', { name: 'Menu' })).not.toBeInTheDocument();
});

test('desktop navigation stays open and resizing restores mobile navigation', () => {
  mountHeader();
  const header = screen.getByRole('banner');
  scrollToY(200);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
  scrollToY(240);
  expect(header).toHaveAttribute('data-menu-collapsed', 'true');
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1024 });
  fireEvent.resize(window);
  act(() => pendingFrame());
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
});

test('mobile toolbar height changes do not reopen the menu or change the reserved menu height', () => {
  const header = mountMobileHeader();
  const menu = screen.getByRole('navigation', { name: 'Main navigation' });
  header.getBoundingClientRect = () => ({ height: 64, bottom: 64 });
  menu.getBoundingClientRect = () => ({ height: 56, left: 0, right: 390 });
  fireEvent.resize(window);
  act(() => pendingFrame());
  expect(document.documentElement.style.getPropertyValue('--header-height')).toBe('120px');
  scrollToY(200);
  expect(header).toHaveAttribute('data-menu-collapsed', 'true');
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: 760 });
  fireEvent.resize(window);
  act(() => pendingFrame());
  expect(header).toHaveAttribute('data-menu-collapsed', 'true');
  expect(document.documentElement.style.getPropertyValue('--header-height')).toBe('120px');
  expect(header.style.getPropertyValue('--mobile-nav-height')).toBe('56px');
  scrollToY(185);
  expect(header).toHaveAttribute('data-menu-collapsed', 'true');
  scrollToY(160);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
});

test('touch pointer entry alone does not interrupt menu closing', () => {
  const header = mountMobileHeader();
  scrollToY(200);
  const touchEnter = new Event('pointerover', { bubbles: true });
  Object.defineProperty(touchEnter, 'pointerType', { value: 'touch' });
  fireEvent(header, touchEnter);
  expect(header).toHaveAttribute('data-menu-collapsed', 'true');
  fireEvent.touchStart(header);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
});

test('mobile navigation remains open while a navigation link has keyboard focus', () => {
  const header = mountMobileHeader();
  act(() => screen.getByRole('link', { name: 'About' }).focus());
  scrollToY(200);
  expect(header).toHaveAttribute('data-menu-collapsed', 'false');
});
