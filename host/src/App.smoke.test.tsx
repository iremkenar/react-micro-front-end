import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

vi.mock('remote/Header', () => ({
  default: () => <div>Mock Header</div>,
}));

test('App shows the remote Header once the lazy component resolves', async () => {
  render(<App />);
  expect(await screen.findByText('Mock Header')).toBeTruthy();
});
