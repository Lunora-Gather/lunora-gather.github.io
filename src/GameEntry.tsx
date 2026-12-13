import type { AnchorHTMLAttributes, CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Heart } from 'lucide-react';
import { getGameDisplayTitle, getGameOriginalTitle, type Game } from './data/games';
import { CATEGORIES_MAP, type Lang, type LocalizedText } from './data/i18n';

interface GameEntryProps {
  game: Game;
  lang: Lang;
  text: LocalizedText;
  launch: AnchorHTMLAttributes<HTMLAnchorElement> | null;
  favorite: boolean;
  fresh: boolean;
  onFavorite: () => void;
  showDetails: boolean;
}

export function GameEntry({ game, lang, text, launch, favorite, fresh, onFavorite, showDetails }: GameEntryProps) {
  const title = getGameDisplayTitle(game, lang);
  const compact = game.compactTitle?.[lang];
  const originalTitle = getGameOriginalTitle(game, lang);
  const titleId = `title-${game.id}`;
  const category = CATEGORIES_MAP[game.category]?.[lang] ?? (lang === 'en' ? game.categoryEn : game.category);
  const description = { 'zh-CN': game.description, 'zh-TW': game.descriptionTraditional, en: game.descriptionEn }[lang];
  const difficulty = game.difficulty <= 2 ? text.difficultyRelaxed : game.difficulty === 3 ? text.difficultyStandard : text.difficultyChallenge;
  const favoriteLabel = favorite ? text.removeFavorite : text.addFavorite;
  const playable = game.status === 'playable' && launch?.href;
  const { art } = game;
  const artStyle: CSSProperties & Record<`--${string}`, string> = {
    '--game-accent': game.accentColor,
    ...(typeof art === 'number'
      ? { '--art-position': `${art % 4 * 100 / 3}% ${Math.floor(art / 4) * 100 / 3}%` }
      : { '--emblem': `url("${art.emblem}")`, '--scene': `url("${art.scene}")` })
  };
  const LaunchArrow = launch?.target === '_blank' ? ArrowUpRight : ArrowRight;
  const label = (
    <>
      <span className="game-mark" aria-hidden="true" />
      <span className="game-label">
        <strong className="game-name" id={titleId}>
          {compact ? <><span className="long-title">{title}</span><span className="compact-title">{compact}</span></> : title}
          {fresh && <span className="new-mark" lang="en">New</span>}
        </strong>
        <span className="game-hint" id={`hint-${game.id}`}>{game.hook[lang]}</span>
        {!playable && <span className="game-status">{game.status === 'coming-soon' ? text.comingSoon : text.invalidAddress}</span>}
      </span>
    </>
  );

  return (
    <article className="game-card" data-featured={game.featured} data-art={typeof art === 'number' ? 'atlas' : 'custom'} aria-labelledby={titleId} style={artStyle}>
      <span className="game-scene" aria-hidden="true" />
      {playable ? (
        <a {...launch} className="game-launch-btn" aria-label={`${title} · ${text.playNow}`} aria-describedby={`hint-${game.id}`}>
          {label}
          <LaunchArrow className="game-arrow" size={16} aria-hidden="true" />
        </a>
      ) : <div className="game-launch-btn is-unavailable">{label}</div>}
      <button type="button" className={`favorite-btn${favorite ? ' is-favorite' : ''}`}
        onClick={onFavorite} aria-pressed={favorite} aria-label={`${favoriteLabel} · ${title}`} title={favoriteLabel}>
        <Heart size={15} fill={favorite ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
      {showDetails && (
        <div className="game-details">
          <div className="game-details-meta">
            <span>{category}</span>
            {originalTitle && <span className="game-original-title" lang="en">{originalTitle}</span>}
          </div>
          <p className="game-description">{description}</p>
          <span className="difficulty-badge">{text.difficulty} · {difficulty} ({game.difficulty}/5)</span>
          <div className="tech-list">{game.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
        </div>
      )}
    </article>
  );
}
