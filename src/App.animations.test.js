import { render } from '@testing-library/react';
import AOS from 'aos';
import App from './App';

jest.mock('aos', () => ({ init: jest.fn(), refresh: jest.fn() }));

test('initializes one-time AOS animations with reduced-motion support', () => {
  const original = window.matchMedia;
  window.matchMedia = jest.fn(() => ({ matches: false }));
  try {
    render(<App />);
    expect(AOS.init).toHaveBeenCalledWith(expect.objectContaining({ duration: 650, once: true, offset: 60 }));
    expect(AOS.refresh).toHaveBeenCalled();
    const options = AOS.init.mock.calls[0][0];
    expect(options.disable()).toBe(false);
    window.matchMedia.mockReturnValue({ matches: true });
    expect(options.disable()).toBe(true);
  } finally {
    window.matchMedia = original;
  }
});
