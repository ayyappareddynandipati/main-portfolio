import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ThemeToggle from '../components/base/ThemeToggle';

describe('ThemeToggle', () => {
  it('starts in light mode when there is no saved preference', () => {
    render(<ThemeToggle />);
    expect(screen.getByTitle('Switch to dark mode')).toBeInTheDocument();
    expect(document.documentElement).not.toHaveClass('dark');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('restores a saved dark theme', () => {
    localStorage.setItem('theme', 'dark');
    render(<ThemeToggle />);
    expect(screen.getByTitle('Switch to light mode')).toBeInTheDocument();
    expect(document.documentElement).toHaveClass('dark');
  });

  it('toggles the theme and saves the choice', async () => {
    render(<ThemeToggle />);
    await userEvent.click(screen.getByRole('button'));
    expect(document.documentElement).toHaveClass('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});
