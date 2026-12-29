import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { TestWrapper } from '@/test/test-utils';
import Settings from './index';

vi.mock('./_components/profile-selector', () => ({ default: () => null }));

describe('Appearance settings', () => {
  it('opens the studio with the same active mode and updates both pickers', () => {
    render(
      <TestWrapper initialEntries={['/settings']}>
        <Settings />
      </TestWrapper>
    );
    fireEvent.click(screen.getByTestId('theme-dark'));
    fireEvent.click(screen.getByRole('button', { name: 'Open theme studio' }));
    const studio = within(screen.getByRole('dialog', { name: 'Theme studio' }));
    expect(studio.getByTestId('studio-mode-dark')).toBeChecked();
    fireEvent.click(studio.getByTestId('studio-mode-light'));
    expect(screen.getByTestId('theme-light')).toBeChecked();
  });
});
