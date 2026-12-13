import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft, ArrowUpRight, ChevronRight, Clock, CodeXml, Flame,
  LayoutList, Moon, Network, Trophy, X, type LucideIcon
} from 'lucide-react';
import { GAMES_DATA, getGameDisplayTitle } from './data/games';
import { LOCALIZED_TEXTS, type Lang } from './data/i18n';
import { developmentUrl } from './data/launch';

const languages = [
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'en', label: 'English' }
] as const;

type SwitchProps = {
  icon: LucideIcon;
  label: string;
  checked: boolean;
  onChange: (enabled: boolean) => void;
};

function SettingSwitch({ icon: Icon, label, checked, onChange }: SwitchProps) {
  return (
    <label className="setting-toggle">
      <Icon aria-hidden="true" />
      <span>{label}</span>
      <input type="checkbox" role="switch" tabIndex={0} checked={checked} onChange={event => onChange(event.target.checked)} />
    </label>
  );
}

interface Props {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onLanguage: (lang: Lang) => void;
  dark: boolean;
  toggleTheme: () => void;
  details: boolean;
  onDetails: (enabled: boolean) => void;
  newTab: boolean;
  onNewTab: (enabled: boolean) => void;
  developer: boolean;
  onDeveloper: (enabled: boolean) => void;
  addresses: Record<string, string>;
  onAddress: (id: string, value: string) => void;
  duration: ReactNode;
  launches: number;
  achievements: string;
}

export function SettingsPanel(props: Props) {
  const { open, lang, addresses } = props;
  const text = LOCALIZED_TEXTS[lang];
  const [editing, setEditing] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const addressLink = useRef<HTMLButtonElement>(null);
  const returning = useRef(false);

  useLayoutEffect(() => {
    if (!open) return;
    const dialog = panel.current!;
    if (!dialog.open) dialog.showModal();
    const target = returning.current ? addressLink : heading;
    target.current?.focus({ preventScroll: true });
    returning.current = false;
  }, [open, editing]);

  const back = () => {
    returning.current = true;
    setEditing(false);
  };

  return (
    <dialog ref={panel} className="settings-panel" aria-labelledby="settings-title"
      onCancel={event => {
        if (editing) {
          event.preventDefault();
          back();
        }
      }}
      onClose={() => {
        if (panel.current?.open) return;
        setEditing(false);
        props.onClose();
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
          event.currentTarget.close();
        }
      }}>
      <header className="settings-heading">
        {editing && <button type="button" tabIndex={0} className="sheet-action" onClick={back} aria-label={text.settingsTitle}>
          <ArrowLeft size={19} />
        </button>}
        <h2 id="settings-title" tabIndex={-1} ref={heading}>{editing ? text.portConfig : text.settingsTitle}</h2>
        <button type="button" tabIndex={0} className="sheet-action close-settings" aria-label={text.closeSettings}
          onClick={() => panel.current?.close()}><X size={18} /></button>
      </header>

      {/* Keep the session clock running even when the preferences are hidden. */}
      <div className="settings-body" hidden={editing}>
        <div className="language-options" role="group" aria-label={text.langSelect} data-lang={lang}>
          {languages.map(option => (
            <button key={option.code} lang={option.code} type="button" tabIndex={0} aria-pressed={lang === option.code}
              onClick={() => props.onLanguage(option.code)}>{option.label}</button>
          ))}
        </div>
        <div className="settings-list">
          <SettingSwitch icon={LayoutList} label={text.gameDetails} checked={props.details} onChange={props.onDetails} />
          <SettingSwitch icon={ArrowUpRight} label={text.openInNewTab} checked={props.newTab} onChange={props.onNewTab} />
          <SettingSwitch icon={Moon} label={text.darkMode} checked={props.dark} onChange={props.toggleTheme} />
          <SettingSwitch icon={CodeXml} label={text.devMode} checked={props.developer} onChange={props.onDeveloper} />
          {props.developer && (
            <button className="address-link" type="button" tabIndex={0} ref={addressLink} onClick={() => setEditing(true)}>
              <Network aria-hidden="true" />{text.portConfig}<ChevronRight aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="settings-stats">
          <span><Clock />{text.statsDuration}<b>{props.duration}</b></span>
          <span><Flame />{text.statsLaunches}<b>{props.launches}</b></span>
          <span><Trophy />{text.statsAchievements}<b>{props.achievements}</b></span>
        </div>
      </div>

      {editing && (
        <section className="address-list" aria-labelledby="settings-title">
          {GAMES_DATA.filter(game => game.status === 'playable').map(game => {
            const invalid = !developmentUrl(game, addresses[game.id]);
            return (
              <div key={game.id} className="address-field">
                <label htmlFor={`address-${game.id}`}>{getGameDisplayTitle(game, lang)}</label>
                <input type="text" id={`address-${game.id}`} placeholder={game.devUrl} autoCapitalize="none"
                  autoCorrect="off" spellCheck={false} aria-invalid={invalid}
                  aria-describedby={invalid ? `error-${game.id}` : undefined}
                  value={addresses[game.id] ?? ''} onChange={event => props.onAddress(game.id, event.target.value)} />
                {invalid && <small id={`error-${game.id}`}>{text.invalidAddress}</small>}
              </div>
            );
          })}
        </section>
      )}
    </dialog>
  );
}
