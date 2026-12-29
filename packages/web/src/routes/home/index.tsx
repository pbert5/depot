import React, { useMemo } from 'react';

import AppLayout from '@/components/layout';
import { Bookmark, Moon, Palette, Sun } from 'lucide-react';
import { Brand } from '@/components/logo/brand';
import { IconButton, Loader, SectionHeader } from '@/components/ui';
import { useSettingsContext } from '@/contexts/settings/context';
import { useThemeStudio } from '@/components/theme-studio/context';
import useMediaQuery from '@/hooks/use-media-query';
import DataVersion from '@/components/shared/data-version';
import useRosters from '@/hooks/use-rosters';
import useCollections from '@/hooks/use-collections';
import useBookmarks from '@/hooks/use-bookmarks';
import { takeRecent } from '@/utils/recent';
import { validateRoster } from '@depot/core/utils/roster-legality';

import Hero from './_components/hero';
import QuickAccess from './_components/quick-access';
import InstallBanner from './_components/install-banner';
import BookmarkCard from './_components/bookmark-card';
import RosterRow from './_components/roster-row';
import CollectionRow from './_components/collection-row';

const PREVIEW_LIMIT = 3;

const Home: React.FC = () => {
  const { rosters, loading: rostersLoading } = useRosters();
  const { collections, loading: collectionsLoading } = useCollections();
  const { bookmarks, loading: bookmarksLoading } = useBookmarks();
  const { settings, updateSettings } = useSettingsContext();
  const studio = useThemeStudio();
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const isDark = settings.theme === 'dark' || (settings.theme === 'system' && prefersDark);

  const loading = rostersLoading || collectionsLoading || bookmarksLoading;
  const recentRosters = useMemo(() => takeRecent(rosters, PREVIEW_LIMIT), [rosters]);
  const recentCollections = useMemo(() => takeRecent(collections, PREVIEW_LIMIT), [collections]);

  return (
    <AppLayout title="depot - Offline Warhammer 40,000 Companion">
      <div className="home-page">
        <div className="home-header">
          <h1 className="hidden lg:block">Home</h1>
          <div className="lg:hidden">
            <Brand />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              className="home-customize focus-ring-primary"
              onClick={() => studio.setOpen(true)}
            >
              <Palette size={18} /> Customize
            </button>
            <IconButton
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => void updateSettings({ ...settings, theme: isDark ? 'light' : 'dark' })}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </IconButton>
          </div>
        </div>

        <Hero />

        <InstallBanner />
        <QuickAccess />

        {loading ? (
          <div className="flex justify-center py-6">
            <Loader />
          </div>
        ) : null}

        {bookmarks.length > 0 ? (
          <section className="home-section" data-testid="bookmarks-section">
            <SectionHeader title="Bookmarks" count={bookmarks.length} />
            <div className="-mx-4 flex gap-1 overflow-x-auto px-4" data-testid="bookmark-previews">
              {bookmarks.map((bookmark) => (
                <BookmarkCard key={bookmark.id} bookmark={bookmark} />
              ))}
            </div>
          </section>
        ) : (
          !loading && (
            <section className="home-section" data-testid="empty-bookmarks">
              <SectionHeader title="Bookmarks" />
              <div className="bookmark-empty">
                <Bookmark size={30} strokeWidth={1.6} />
                <h3>No bookmarks yet</h3>
                <p>Bookmark a faction, datasheet or detachment to find it here.</p>
              </div>
            </section>
          )
        )}

        {rosters.length > 0 ? (
          <section className="flex flex-col gap-1.5" data-testid="rosters-section">
            <SectionHeader
              title="Recent rosters"
              count={rosters.length}
              viewAllTo="/rosters"
              viewAllTestId="view-all-rosters"
            />
            <div className="grid gap-1 sm:grid-cols-2" data-testid="roster-previews">
              {recentRosters.map((roster) => (
                <RosterRow
                  key={roster.id}
                  roster={roster}
                  invalid={validateRoster(roster).length > 0}
                />
              ))}
            </div>
          </section>
        ) : null}

        {collections.length > 0 ? (
          <section className="flex flex-col gap-1.5" data-testid="collections-section">
            <SectionHeader
              title="Collections"
              count={collections.length}
              viewAllTo="/collections"
              viewAllTestId="view-all-collections"
            />
            <div className="grid gap-1 sm:grid-cols-2" data-testid="collection-previews">
              {recentCollections.map((collection) => (
                <CollectionRow key={collection.id} collection={collection} />
              ))}
            </div>
          </section>
        ) : null}

        <DataVersion className="pt-2 text-center lg:hidden" data-testid="data-version" />
      </div>
    </AppLayout>
  );
};

export default Home;
