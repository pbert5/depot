import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { TestWrapper } from '@/test/test-utils';
import { offlineStorage } from '@/data/offline-storage';
import { MATERIAL } from '@/constants/settings';
import ThemeStudio from './index';

const open = () =>
  render(
    <TestWrapper>
      <ThemeStudio />
    </TestWrapper>
  );
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));

describe('Theme studio', () => {
  beforeEach(() => {
    vi.spyOn(offlineStorage, 'getSettings').mockResolvedValue({ showLegends: true, theme: 'dark' });
    vi.spyOn(offlineStorage, 'setSettings').mockResolvedValue();
  });

  it('combines presets and element overrides without changing game preferences', async () => {
    open();
    await waitFor(() => expect(screen.getByTestId('studio-mode-dark')).toBeChecked());
    click('Soft');
    expect(document.documentElement).toHaveAttribute('data-cards', 'filled');
    fireEvent.change(screen.getByRole('slider', { name: 'Corner radius' }), {
      target: { value: '12' }
    });
    fireEvent.change(screen.getByLabelText('Custom accent color'), {
      target: { value: '#223344' }
    });
    click('Elements');
    const cards = within(screen.getByRole('group', { name: 'Cards' }));
    fireEvent.click(cards.getByRole('radio', { name: 'elevated' }));
    expect(document.documentElement.style.getPropertyValue('--corner')).toBe('12px');
    expect(document.documentElement.style.getPropertyValue('--seed')).toBe('#223344');
    expect(document.documentElement).toHaveAttribute('data-cards', 'elevated');
    expect(offlineStorage.setSettings).toHaveBeenLastCalledWith(
      expect.objectContaining({
        showLegends: true,
        theme: 'dark',
        appearance: expect.objectContaining({ cards: 'elevated', radius: 12, accent: '#223344' })
      })
    );
  });

  it('saves, restores and deletes snapshots independently of reset', async () => {
    open();
    await waitFor(() => expect(screen.getByTestId('studio-mode-dark')).toBeChecked());
    click('Tactical');
    click('Save preset');
    fireEvent.change(screen.getByLabelText('Preset name'), { target: { value: '  Game night  ' } });
    click('Save');
    click('Reset');
    expect(document.documentElement).toHaveAttribute('data-banner', MATERIAL.banner);
    expect(offlineStorage.setSettings).toHaveBeenLastCalledWith(
      expect.objectContaining({
        appearance: MATERIAL,
        theme: 'system',
        showLegends: true,
        savedThemes: [expect.objectContaining({ name: 'Game night', theme: 'dark' })]
      })
    );
    click(/^Game night/);
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement).toHaveAttribute('data-banner', 'classic');
    click('Save preset');
    fireEvent.change(screen.getByLabelText('Preset name'), { target: { value: 'GAME NIGHT' } });
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
    click('Cancel');
    click('Delete Game night');
    click('Delete');
    expect(screen.getByText('No saved presets')).toBeVisible();
    expect(document.documentElement).toHaveAttribute('data-banner', 'classic');
  });

  it('warns if a live change cannot be saved', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.mocked(offlineStorage.setSettings).mockRejectedValue(new Error('quota'));
    open();
    click('Teal');
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to save changes');
  });
});
