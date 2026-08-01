// jest-dom adds custom jest matchers for asserting on DOM nodes.
import '@testing-library/jest-dom';

window.scrollTo = jest.fn();
HTMLElement.prototype.scrollIntoView = jest.fn();

class IntersectionObserverMock {
  observe() {}

  unobserve() {}

  disconnect() {}
}

window.IntersectionObserver = IntersectionObserverMock;

window.matchMedia =
  window.matchMedia ||
  function matchMedia() {
    return {
      matches: false,
      media: '',
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    };
  };
