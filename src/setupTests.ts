// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

jest.mock('framer-motion', () => {
  const React = require('react');
  const handler: ProxyHandler<object> = {
    get: (_target, prop) => {
      const tag = String(prop);
      return React.forwardRef(
        (
          { children, initial, animate, exit, transition, whileHover, whileTap, whileInView, viewport, style, ...rest }: Record<string, unknown>,
          ref: React.Ref<HTMLElement>
        ) =>
          React.createElement(tag, { ref, ...rest }, children as React.ReactNode)
      );
    },
  };
  return {
    motion: new Proxy({}, handler),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});
