import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import PageLoader from './PageLoader';

describe('PageLoader', () => {
  it('shows the logo and indeterminate progress while the home page loads', () => {
    render(<MemoryRouter initialEntries={['/']}><PageLoader /></MemoryRouter>);

    expect(screen.getByRole('img', { name: /In The Woods/ })).toHaveAttribute('src', '/brand-logo-transparent.png');
    expect(screen.getByRole('progressbar', { name: 'Ładowanie strony' })).not.toHaveAttribute('aria-valuenow');
  });

  it('keeps the existing loader on other pages', () => {
    render(<MemoryRouter initialEntries={['/blog']}><PageLoader /></MemoryRouter>);

    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /In The Woods/ })).not.toBeInTheDocument();
  });
});
