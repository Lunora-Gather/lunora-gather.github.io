import { useLayoutEffect, useState } from 'react';
import { CATEGORIES } from './data/games';

type LibraryView = 'all' | 'favorites' | 'recent';

function readEntry() {
  const entry = history.state?.lunora;
  return {
    category: typeof entry?.category === 'string' && CATEGORIES.includes(entry.category) ? entry.category : '全部',
    search: typeof entry?.search === 'string' ? entry.search : '',
    view: (entry?.view === 'favorites' || entry?.view === 'recent' ? entry.view : 'all') as LibraryView,
    scroll: Number.isFinite(entry?.scroll) ? Number(entry.scroll) : 0
  };
}

/** Keep the filter and scroll offset with the history entry, not every tab. */
export function useLibrary() {
  const [entry] = useState(readEntry);
  const [searchTerm, setSearchTerm] = useState<string>(entry.search);
  const [activeCategory, setActiveCategory] = useState<string>(entry.category);
  const [libraryView, setLibraryView] = useState(entry.view);

  useLayoutEffect(() => {
    if (!entry.scroll) return;
    const restore = () => window.scrollTo({ top: entry.scroll, behavior: 'instant' });
    restore();
    // A wrapped description can grow after the web fonts load. Retry a
    // clamped scroll only while the reader is still at that position.
    const initial = window.scrollY;
    if (initial === entry.scroll) return;
    let active = true;
    document.fonts.ready.then(() => {
      if (active && window.scrollY === initial) restore();
    });
    return () => { active = false; };
  }, [entry]);

  function remember() {
    const lunora = { search: searchTerm, category: activeCategory, view: libraryView, scroll: window.scrollY };
    history.replaceState({ ...history.state, lunora }, '');
  }

  // Normal Back/Forward restores the cached document. Reload and cache eviction
  // reconstruct the same filtered list before restoring its scroll offset.
  useLayoutEffect(() => {
    window.addEventListener('pagehide', remember);
    return () => window.removeEventListener('pagehide', remember);
  }, [activeCategory, searchTerm, libraryView]);

  return { searchTerm, setSearchTerm, activeCategory, setActiveCategory, libraryView, setLibraryView, remember };
}
