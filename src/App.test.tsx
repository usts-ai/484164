import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre principal', () => {
  render(<App />);
  expect(screen.getByText(/sculpte a la main/i)).toBeInTheDocument();
});
