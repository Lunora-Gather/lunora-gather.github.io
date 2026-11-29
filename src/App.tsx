import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type AnchorHTMLAttributes } from 'react';
import { flushSync } from 'react-dom';
import {
  Settings,
  X,
  Trophy,
  Clock,
  Flame,
  Sun,
  Moon,
  Search,
  Heart,
  History,
  ChevronDown,
  ArrowUpRight
} from 'lucide-react';
import {
  CATEGORIES,
  GAMES_DATA,
  getGameDisplayTitle,
  type Game
} from './data/games';
import { CATEGORIES_MAP, LOCALIZED_TEXTS, type Lang, type LocalizedText } from './data/i18n';

import { GameEntry } from './GameEntry';
import { developmentUrl, readAddressOverrides } from './data/launch';

type Theme = 'dark' | 'light';
type AchievementId = 'novice' | 'hardcore' | 'first-step' | 'collector';
type LibraryView = 'all' | 'favorites' | 'recent';

interface ZymLogoProps {
  size?: number;
  color?: string;
  className?: string;
}

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'zh-CN', label: '简中' }, { code: 'zh-TW', label: '繁中' }, { code: 'en', label: 'EN' }
];

const ACHIEVEMENT_IDS: AchievementId[] = ['novice', 'hardcore', 'first-step', 'collector'];

const STORAGE_KEYS = {
  theme: 'lunora_theme',
  lang: 'lunora_lang',
  gameDetails: 'lunora_game_details',
  playedCount: 'lunora_played_count',
  achievements: 'lunora_achievements',
  customPorts: 'lunora_custom_ports',
  addressOverrides: 'lunora_dev_addresses',
  openInNewTab: 'lunora_open_in_new_tab',
  favorites: 'lunora_favorites',
  recentGames: 'lunora_recent_games'
} as const;

const getStoredStringArray = (key: string): string[] => {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? '[]');
    const validGameIds = new Set(GAMES_DATA.map(game => game.id));
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === 'string' && validGameIds.has(item))
      : [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

const getInitialTheme = (): Theme => {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  return savedTheme === 'light' ? 'light' : 'dark';
};

const getInitialLang = (): Lang => {
  const savedLang = localStorage.getItem(STORAGE_KEYS.lang);
  if (savedLang === 'en' || savedLang === 'zh-TW') return savedLang;
  return 'zh-CN';
};

const getInitialCustomPorts = (): Record<string, string> => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.addressOverrides);
    return readAddressOverrides(JSON.parse(saved ?? localStorage.getItem(STORAGE_KEYS.customPorts) ?? '{}'), saved === null);
  } catch {
    return {};
  }
};

const isAchievementId = (value: string): value is AchievementId => {
  return ACHIEVEMENT_IDS.includes(value as AchievementId);
};

const migrateAchievementId = (value: string): AchievementId | null => {
  const legacyMap: Record<string, AchievementId> = {
    '初出茅庐': 'novice',
    '硬核玩家': 'hardcore',
    '第一步': 'first-step',
    '游戏收藏家': 'collector'
  };

  if (isAchievementId(value)) return value;
  return Object.hasOwn(legacyMap, value) ? legacyMap[value] : null;
};

function savedCount() {
  const count = Number(localStorage.getItem(STORAGE_KEYS.playedCount));
  return Number.isSafeInteger(count) && count >= 0 ? count : 0;
}

function savedAchievements(): AchievementId[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEYS.achievements) ?? '[]');
    if (!Array.isArray(data)) return [];
    return [...new Set(data.filter(id => typeof id === 'string').map(migrateAchievementId)
      .filter((id): id is AchievementId => id !== null))];
  } catch {
    return [];
  }
}

const getAchievementCopy = (id: AchievementId, text: LocalizedText) => {
  switch (id) {
    case 'novice':
      return { title: text.achNovice, desc: text.achNoviceDesc };
    case 'hardcore':
      return { title: text.achHardcore, desc: text.achHardcoreDesc };
    case 'first-step':
      return { title: text.achFirstStep, desc: text.achFirstStepDesc };
    case 'collector':
      return { title: text.achCollector, desc: text.achCollectorDesc };
  }
};

const ZymLogo = ({ size = 20, color = 'var(--text-primary)', className = '' }: ZymLogoProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={{ display: 'inline-block', verticalAlign: 'middle' }}
  >
    <path d="M 3.5 20 Q 6 13 8.5 6 Q 10.25 11.5 12 11.5 Q 13.75 11.5 15.5 6 Q 18 13 20.5 20" />
    <circle cx="9" cy="14" r="1.2" fill={color} stroke="none" />
    <circle cx="15" cy="14" r="1.2" fill={color} stroke="none" />
    <line x1="10.5" y1="17" x2="13.5" y2="17" />
  </svg>
);

export default function App() {
  const [isDevMode, setIsDevMode] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [customPorts, setCustomPorts] = useState<Record<string, string>>(getInitialCustomPorts);
  const [openInNewTab, setOpenInNewTab] = useState<boolean>(() => localStorage.getItem(STORAGE_KEYS.openInNewTab) === 'true');
  const [playedCount, setPlayedCount] = useState(savedCount);
  const [unlockedAchievements, setUnlockedAchievements] = useState(savedAchievements);
  const [showNotification, setShowNotification] = useState<AchievementId | null>(null);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const [categoryPointerFocus, setCategoryPointerFocus] = useState(false);
  const [libraryView, setLibraryView] = useState<LibraryView>('all');
  const [showDetails, setShowDetails] = useState(() => localStorage.getItem(STORAGE_KEYS.gameDetails) === 'true');
  const [favoriteGameIds, setFavoriteGameIds] = useState<string[]>(() => getStoredStringArray(STORAGE_KEYS.favorites));
  const [recentGameIds, setRecentGameIds] = useState<string[]>(() => getStoredStringArray(STORAGE_KEYS.recentGames));

  const searchRef = useRef<HTMLInputElement>(null);
  const allGamesButton = useRef<HTMLButtonElement>(null);
  const settingsRef = useRef<HTMLDialogElement>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const text = LOCALIZED_TEXTS[lang];

  const hasActiveQueryFilter = searchTerm.trim() !== '' || activeCategory !== '全部';
  const emptyMessage = hasActiveQueryFilter
    ? text.noGamesFound
    : libraryView === 'favorites'
      ? text.noFavorites
      : libraryView === 'recent'
        ? text.noRecentGames
        : text.noGamesFound;

  const filteredGames = useMemo(() => {
    const terms = searchTerm.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean);

    const games = GAMES_DATA.filter(game => {
      const matchesCategory = activeCategory === '全部' || game.category === activeCategory;
      const searchableText = [
        game.id, game.title,
        game.chineseTitle ?? '',
        game.chineseTitleTraditional ?? '',
        game.category,
        ...Object.values(CATEGORIES_MAP[game.category] ?? {}),
        game.categoryEn,
        ...Object.values(game.hook),
        game.description,
        game.descriptionTraditional,
        game.descriptionEn,
        ...game.tech
      ].join(' ').normalize('NFKC').toLowerCase();
      const matchesSearch = terms.every(term => searchableText.includes(term));

      const matchesView = libraryView === 'all'
        || (libraryView === 'favorites' && favoriteGameIds.includes(game.id))
        || (libraryView === 'recent' && recentGameIds.includes(game.id));

      return matchesCategory && matchesSearch && matchesView;
    });

    if (libraryView === 'recent') {
      return games.sort((a, b) => recentGameIds.indexOf(a.id) - recentGameIds.indexOf(b.id));
    }

    return games;
  }, [activeCategory, favoriteGameIds, libraryView, recentGameIds, searchTerm]);

  const triggerAchievement = useCallback((id: AchievementId) => {
    const unlocked = savedAchievements();
    if (unlocked.includes(id)) return;
    const next = [...unlocked, id];
    localStorage.setItem(STORAGE_KEYS.achievements, JSON.stringify(next));
    setUnlockedAchievements(next);
    setShowNotification(id);
  }, []);

  const getGameUrl = (game: Game) =>
    isDevMode ? developmentUrl(game, customPorts[game.id]) : game.prodUrl;

  const handlePlayGame = (game: Game) => {
    const previous = getStoredStringArray(STORAGE_KEYS.recentGames);
    const recent = [game.id, ...previous.filter(id => id !== game.id)].slice(0, 6);
    const count = savedCount() + 1;
    localStorage.setItem(STORAGE_KEYS.recentGames, JSON.stringify(recent));
    localStorage.setItem(STORAGE_KEYS.playedCount, String(count));
    setRecentGameIds(recent);
    setPlayedCount(count);
    if (count === 1) triggerAchievement('first-step');
    if (recent.length >= 5) triggerAchievement('collector');
  };

  const toggleFavorite = (gameId: string) => {
    const current = getStoredStringArray(STORAGE_KEYS.favorites);
    const next = current.includes(gameId) ? current.filter(id => id !== gameId) : [...current, gameId];
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(next));
    setFavoriteGameIds(next);
  };

  const resetLibraryFilters = () => {
    setSearchTerm('');
    setActiveCategory('全部');
    if (hasActiveQueryFilter) {
      searchRef.current?.focus();
    } else {
      setLibraryView('all');
      allGamesButton.current?.focus({ preventScroll: true });
    }
  };

  const handlePortChange = (gameId: string, value: string) => {
    setCustomPorts(prev => ({ ...prev, [gameId]: value }));
  };

  const toggleTheme = () => {
    const switchPalette = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      switchPalette();
      return;
    }

    // Commit the new palette before WebKit captures the second frame.
    const transition = document.startViewTransition(() => flushSync(switchPalette));
    // Repeated clicks can skip a snapshot; the palette update still runs.
    void transition.ready.catch(() => {});
  };

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('light-theme', theme === 'light');
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.addressOverrides, JSON.stringify(customPorts));
  }, [customPorts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.openInNewTab, String(openInNewTab));
  }, [openInNewTab]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.gameDetails, String(showDetails));
  }, [showDetails]);

  useEffect(() => {
    const syncLibrary = () => {
      setRecentGameIds(getStoredStringArray(STORAGE_KEYS.recentGames));
      setFavoriteGameIds(getStoredStringArray(STORAGE_KEYS.favorites));
      setPlayedCount(savedCount());
      setUnlockedAchievements(savedAchievements());
    };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) syncLibrary(); };
    window.addEventListener('storage', syncLibrary);
    window.addEventListener('pageshow', restore);
    return () => {
      window.removeEventListener('storage', syncLibrary);
      window.removeEventListener('pageshow', restore);
    };
  }, []);

  useEffect(() => {
    if (!showNotification) return;
    const timer = window.setTimeout(() => setShowNotification(null), 5000);
    return () => window.clearTimeout(timer);
  }, [showNotification]);

  useEffect(() => {
    if (showSettings) settingsRef.current?.showModal();
    document.body.classList.toggle('settings-active', showSettings);
    return () => document.body.classList.remove('settings-active');
  }, [showSettings]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing || showSettings) return;
      const isSearchShortcut = (event.key === 'k' && (event.metaKey || event.ctrlKey)) || event.key === '/';
      if (!isSearchShortcut) return;

      const activeEl = document.activeElement;
      const isInputActive = activeEl instanceof HTMLInputElement || activeEl instanceof HTMLTextAreaElement;
      if (isInputActive && event.key === '/') return;

      event.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSettings]);

  const achievement = showNotification && getAchievementCopy(showNotification, text);

  return (
    <div className="portal-shell" data-theme={theme}>
      {achievement && (
        <div role="status" className="glass achievement-toast" style={{ position: 'fixed', top: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 1000, borderRadius: 4, padding: '10px 20px', color: 'var(--text-primary)', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Trophy size={15} color="var(--text-primary)" />
          <span>{text.achTitle} · {achievement.title}<br />{achievement.desc}</span>
        </div>
      )}

      <header className="app-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ZymLogo size={20} color="var(--text-primary)" />
          <span className="brand-wordmark" style={{ fontSize: 18, letterSpacing: '0.12em', color: 'var(--text-primary)' }}>LUNORA</span>
        </div>

        <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div className="glass header-stats" style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-secondary)', padding: '5px 12px', borderRadius: 20, alignItems: 'center', background: 'var(--bg-dark)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} title={text.statsDuration}>
              <Clock size={12} style={{ color: 'var(--primary)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}><PortalClock onAchievement={triggerAchievement} /></span>
            </div>
            <div style={{ width: 1, height: 10, background: 'var(--border-color)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} title={text.statsLaunches}>
              <Flame size={12} style={{ color: 'var(--primary)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}>{playedCount}</span>
            </div>
            <div style={{ width: 1, height: 10, background: 'var(--border-color)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} title={text.statsAchievements}>
              <Trophy size={12} style={{ color: 'var(--primary)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}>{unlockedAchievements.length}/{ACHIEVEMENT_IDS.length}</span>
            </div>
          </div>

          <button onClick={toggleTheme} className="btn btn-secondary" style={{ padding: '6px 10px', borderRadius: 4, display: 'flex' }} aria-label={theme === 'dark' ? text.switchToLight : text.switchToDark} title={theme === 'dark' ? text.switchToLight : text.switchToDark}>
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button ref={settingsButton} aria-haspopup="dialog" aria-label={text.settingsTitle} onClick={() => setShowSettings(true)} className="btn btn-secondary" style={{ padding: '6px 10px', borderRadius: 4 }} title={text.settingsTitle}>
            <Settings size={15} />
          </button>
        </div>
      </header>

      <main className="catalog" id="games-lobby" aria-labelledby="lobby-heading">
        <div className="catalog-masthead">
          <h1 id="lobby-heading">{text.directory}</h1>
          <div className="catalog-meta">
            <span role="status">{text.filteredCount(filteredGames.length, GAMES_DATA.length)}</span>
            <span className="catalog-category-count">{text.categoryCount(CATEGORIES.length - 1)}</span>
            {isDevMode && <span className="dev-badge">DEV</span>}
          </div>
        </div>

        <div className="filter-toolbar">
          <div className="filter-group library-views" role="group" aria-label={text.libraryViewLabel}>
            <button ref={allGamesButton} onClick={() => setLibraryView('all')} aria-pressed={libraryView === 'all'} className={`category-pill ${libraryView === 'all' ? 'active' : ''}`}>
              {text.libraryAll}
            </button>
            <button onClick={() => setLibraryView('favorites')} aria-pressed={libraryView === 'favorites'} className={`category-pill category-pill-icon ${libraryView === 'favorites' ? 'active' : ''}`}>
              <Heart size={12} fill={libraryView === 'favorites' ? 'currentColor' : 'none'} />
              {text.favorites} <span className="pill-count">{favoriteGameIds.length}</span>
            </button>
            <button onClick={() => setLibraryView('recent')} aria-pressed={libraryView === 'recent'} className={`category-pill category-pill-icon ${libraryView === 'recent' ? 'active' : ''}`}>
              <History size={12} />
              {text.recentGames} <span className="pill-count">{recentGameIds.length}</span>
            </button>
          </div>
          <div className="search-box">
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input ref={searchRef} aria-label={text.searchLabel} enterKeyHint="search" type="text"
              onKeyDown={event => {
                if (event.key === 'Escape' && !event.nativeEvent.isComposing) setSearchTerm('');
              }} value={searchTerm} onChange={event => setSearchTerm(event.target.value)} placeholder={text.searchPlaceholder} className="search-input" />
            {searchTerm ? (
              <button className="clear-search" onClick={() => { setSearchTerm(''); searchRef.current?.focus(); }} aria-label={text.clearSearch}>
                <X size={14} />
              </button>
            ) : <span className="search-shortcut">/</span>}
          </div>
          <div className="category-picker">
            <select className="category-select" aria-label={text.categoryLabel} value={activeCategory}
              data-pointer-focus={categoryPointerFocus || undefined}
              onPointerDown={() => setCategoryPointerFocus(true)}
              onKeyDown={() => setCategoryPointerFocus(false)}
              onBlur={() => setCategoryPointerFocus(false)}
              onChange={event => setActiveCategory(event.target.value)}>
              {CATEGORIES.map(category => (
                <option key={category} value={category}>{CATEGORIES_MAP[category]?.[lang] ?? category}</option>
              ))}
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </div>
        </div>

        {filteredGames.length === 0 ? (
          <div className="glass" style={{ padding: '64px 24px', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <p style={{ fontSize: 14 }}>{emptyMessage}</p>
            <button onClick={resetLibraryFilters} className="btn btn-secondary" style={{ marginTop: 16, fontSize: 12.5, padding: '6px 12px', borderRadius: 4 }}>{hasActiveQueryFilter ? text.resetFilters : text.libraryAll}</button>
          </div>
        ) : (
          <div className="game-grid">
            {filteredGames.map(game => {
              const href = getGameUrl(game);
              const launch: AnchorHTMLAttributes<HTMLAnchorElement> | null = game.status === 'playable' && href ? {
                href,
                target: openInNewTab ? '_blank' : undefined,
                rel: 'noopener noreferrer',
                onClick: () => handlePlayGame(game),
                onAuxClick: event => { if (event.button === 1) handlePlayGame(game); }
              } : null;
              return (
                <GameEntry key={game.id} game={game} lang={lang} text={text} launch={launch}
                  favorite={favoriteGameIds.includes(game.id)} onFavorite={() => toggleFavorite(game.id)}
                  showDetails={showDetails} />
              );
            })}
          </div>
        )}
        <footer className="catalog-footer">
          <a href="https://github.com/Lunora-Gather" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
        </footer>
      </main>

      {showSettings && (
        <dialog ref={settingsRef} className="glass settings-panel" aria-label={text.settingsTitle}
          onClose={() => { setShowSettings(false); settingsButton.current?.focus({ preventScroll: true }); }}
          onClick={event => {
            if (event.target !== event.currentTarget) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
          }}>
          <header className="settings-heading">
            <h2><Settings size={17} aria-hidden="true" />{text.settingsTitle}</h2>
            <button type="button" autoFocus className="close-settings" onClick={() => settingsRef.current?.close()}
              aria-label={text.closeSettings} title={text.closeSettings}><X size={18} /></button>
          </header>

          <div className="settings-body">
            <div className="language-setting" role="group" aria-label={text.langSelect}>
              <span>{text.langSelect}</span>
              <div className="language-options">
                {LANGUAGES.map(option => (
                  <button key={option.code} lang={option.code} type="button" aria-pressed={lang === option.code}
                    onClick={() => setLang(option.code)}>{option.label}</button>
                ))}
              </div>
            </div>
            <label className="setting-toggle">
              <span>{text.gameDetails}</span>
              <input type="checkbox" checked={showDetails} onChange={event => setShowDetails(event.target.checked)} />
            </label>
            <label className="setting-toggle">
              <span>{text.devMode}</span>
              <input type="checkbox" checked={isDevMode} onChange={event => setIsDevMode(event.target.checked)} />
            </label>
            <label className="setting-toggle">
              <span>{text.openInNewTab}</span>
              <input type="checkbox" checked={openInNewTab} onChange={event => setOpenInNewTab(event.target.checked)} />
            </label>

            {isDevMode && (
              <section className="address-list" aria-labelledby="address-heading">
                <h3 id="address-heading">{text.portConfig}</h3>
                {GAMES_DATA.filter(game => game.status === 'playable').map(game => {
                  const invalid = !getGameUrl(game);
                  return (
                    <div key={game.id} className="address-field">
                      <label htmlFor={`address-${game.id}`}>{getGameDisplayTitle(game, lang)}</label>
                      <input type="text" id={`address-${game.id}`} placeholder={game.devUrl} autoCapitalize="none"
                        autoCorrect="off" spellCheck={false} aria-invalid={invalid}
                        aria-describedby={invalid ? `error-${game.id}` : undefined}
                        value={customPorts[game.id] ?? ''} onChange={event => handlePortChange(game.id, event.target.value)} />
                      {invalid && <small id={`error-${game.id}`}>{text.invalidAddress}</small>}
                    </div>
                  );
                })}
              </section>
            )}
          </div>
        </dialog>
      )}

    </div>
  );
}

function PortalClock({ onAchievement }: { onAchievement: (id: AchievementId) => void }) {
  const [playTime, setPlayTime] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) setPlayTime(prev => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (playTime === 60) onAchievement('novice');
    if (playTime === 300) onAchievement('hardcore');
  }, [playTime, onAchievement]);

  return <>{Math.floor(playTime / 60)}:{String(playTime % 60).padStart(2, '0')}</>;
}
