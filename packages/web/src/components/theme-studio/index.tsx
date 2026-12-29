import { useState, useRef } from 'react';
import { Check, Palette, Plus, RotateCcw, Trash2, X, Shield } from 'lucide-react';
import type { depot } from '@depot/core';
import { MATERIAL } from '@/constants/settings';
import { useSettingsContext } from '@/contexts/settings/context';
import { Button, IconButton, Tag } from '@/components/ui';
import { useThemeStudio } from './context';
import ThemeControls, { matchesAppearance } from './theme-controls';
import ElementControls from './element-controls';

const ThemeStudio = () => {
  const { settings, updateSettings, saveFailed } = useSettingsContext();
  const { tab, setTab, setOpen } = useThemeStudio();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string>();
  const scroll = useRef<HTMLDivElement>(null);
  const { appearance = MATERIAL, theme = 'system', savedThemes = [] } = settings;
  const save = (patch: Partial<depot.Settings>) => {
    setOpen(true);
    void updateSettings({ ...settings, ...patch });
  };
  const change = (patch: Partial<depot.Appearance>) =>
    save({ appearance: { ...appearance, ...patch } });
  const duplicate = savedThemes.some(
    (item) => item.name.toLowerCase() === name.trim().toLowerCase()
  );

  return (
    <div
      className="theme-studio"
      data-testid="theme-studio"
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        if (saving) setSaving(false);
        else if (deleting) setDeleting(undefined);
        else setOpen(false);
      }}
    >
      <div className="studio-header">
        <Palette className="text-accent" size={23} />
        <h2>Theme studio</h2>
        <button
          type="button"
          className="studio-close"
          aria-label="Close theme studio"
          onClick={() => setOpen(false)}
        >
          <X size={20} />
        </button>
      </div>
      <div className="studio-tabs" role="group" aria-label="Studio sections">
        {(['Theme', 'Elements', 'Saved'] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={tab === item}
            onClick={() => {
              setTab(item);
              setSaving(false);
              setDeleting(undefined);
              if (scroll.current) scroll.current.scrollTop = 0;
            }}
          >
            {item}
          </button>
        ))}
      </div>
      {tab === 'Theme' && !saving && (
        <div className="studio-mini-preview" aria-hidden="true">
          <div className="surface-card flex items-center gap-2">
            <Shield className="text-accent shrink-0" size={21} />
            <span className="flex-1 truncate font-medium">Unit preview</span>
            <Tag variant="primary" size="sm">
              Infantry
            </Tag>
          </div>
        </div>
      )}
      <div className="studio-scroll" ref={scroll}>
        {tab === 'Theme' && (
          <ThemeControls
            value={appearance}
            change={change}
            theme={theme}
            setTheme={(theme) => save({ theme })}
          />
        )}
        {tab === 'Elements' && <ElementControls value={appearance} change={change} />}
        {tab === 'Saved' &&
          (savedThemes.length === 0 ? (
            <div className="flex flex-col gap-2 py-6 text-center text-sm text-muted">
              <Palette size={32} className="mx-auto text-accent" />
              <h3 className="text-lg font-medium text-foreground">No saved presets</h3>
              <p>
                Save the current theme to try another look and switch back later on this device.
              </p>
            </div>
          ) : (
            savedThemes.map((preset) => (
              <div className="surface-card flex items-center gap-2 p-3" key={preset.name}>
                {deleting === preset.name ? (
                  <div className="flex min-w-0 flex-col gap-2">
                    <p className="break-words">Delete “{preset.name}”?</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" onClick={() => setDeleting(undefined)}>
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        variant="error"
                        onClick={() => {
                          save({ savedThemes: savedThemes.filter((item) => item !== preset) });
                          setDeleting(undefined);
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      aria-pressed={
                        preset.theme === theme && matchesAppearance(appearance, preset.appearance)
                      }
                      onClick={() => save({ theme: preset.theme, appearance: preset.appearance })}
                    >
                      <span
                        className="size-8 shrink-0 rounded-full"
                        style={{ backgroundColor: preset.appearance.accent }}
                      />
                      <span className="min-w-0 flex-1 break-words font-medium">
                        {preset.name}
                        <span className="block text-xs text-muted capitalize">
                          {preset.theme} · {preset.appearance.density}
                        </span>
                      </span>
                      {preset.theme === theme &&
                        matchesAppearance(appearance, preset.appearance) && (
                          <Check size={18} className="text-accent" />
                        )}
                    </button>
                    <IconButton
                      size="sm"
                      variant="ghost"
                      aria-label={`Delete ${preset.name}`}
                      onClick={() => setDeleting(preset.name)}
                    >
                      <Trash2 size={16} />
                    </IconButton>
                  </>
                )}
              </div>
            ))
          ))}
      </div>
      <div className="studio-footer">
        {saveFailed && (
          <p role="alert" className="text-sm text-danger-fg">
            Unable to save changes on this device.
          </p>
        )}
        {saving ? (
          <form
            className="flex flex-col gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (!name.trim() || duplicate) return;
              save({ savedThemes: [{ name: name.trim(), theme, appearance }, ...savedThemes] });
              setSaving(false);
              setName('');
              setTab('Saved');
              if (scroll.current) scroll.current.scrollTop = 0;
            }}
          >
            <label className="flex flex-col gap-2 font-medium">
              Preset name
              <input
                autoFocus
                className="input-base"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                maxLength={40}
              />
            </label>
            {duplicate && (
              <p role="alert" className="text-sm text-danger-fg">
                Choose a different name.
              </p>
            )}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setSaving(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={!name.trim() || duplicate}>
                Save
              </Button>
            </div>
          </form>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <Button
              variant="ghost"
              onClick={() => save({ theme: 'system', appearance: MATERIAL })}
              title="Reset to Material 3 and system mode"
            >
              <RotateCcw size={16} /> Reset
            </Button>
            <Button onClick={() => setSaving(true)}>
              <Plus size={18} /> Save preset
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThemeStudio;
