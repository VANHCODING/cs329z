import {
  BookOpen,
  ClipboardList,
  ExternalLink,
  FolderGit2,
  Info,
  Menu,
  Moon,
  Search,
  Sun,
  Video,
} from 'lucide-react';
import { AppView, Lang, Theme } from '../types/course';
import { Translations } from '../i18n/translations';
import { COURSE_INFO } from '../data/courseMeta';

interface TopNavProps {
  view: AppView;
  onViewChange: (view: AppView) => void;
  lang: Lang;
  onToggleLang: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenMobileRail: () => void;
  showRailButton: boolean;
  t: Translations['nav'];
}

export function TopNav({
  view,
  onViewChange,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenMobileRail,
  showRailButton,
  t,
}: TopNavProps) {
  const navItems: Array<{ id: AppView; label: string; icon: React.ReactNode }> = [
    { id: 'lectures', label: t.lectures, icon: <BookOpen size={15} /> },
    { id: 'paper-videos', label: t.paperVideos, icon: <Video size={15} /> },
    { id: 'assignments', label: t.assignments, icon: <ClipboardList size={15} /> },
    { id: 'project', label: t.project, icon: <FolderGit2 size={15} /> },
    { id: 'logistics', label: t.logistics, icon: <Info size={15} /> },
  ];

  return (
    <header className="topnav">
      <div className="topnav__left">
        {showRailButton && (
          <button
            type="button"
            className="icon-btn mobile-rail-toggle"
            onClick={onOpenMobileRail}
            aria-label={t.curriculum}
            title={t.curriculum}
          >
            <Menu size={16} />
          </button>
        )}

        <button
          type="button"
          className="topnav__brand"
          onClick={() => onViewChange('lectures')}
        >
          <span className="topnav__crest">Z</span>
          <span className="topnav__title-wrap">
            <span className="topnav__title">CS 329Z</span>
            <span className="topnav__subtitle">Engineering AI Agents · Fall 2026</span>
          </span>
        </button>

        <nav className="topnav__tabs" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`topnav__tab${view === item.id ? ' topnav__tab--active' : ''}`}
              onClick={() => onViewChange(item.id)}
              aria-current={view === item.id ? 'page' : undefined}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="topnav__right">
        <button
          type="button"
          className="search-trigger"
          onClick={onOpenSearch}
          aria-label={t.searchPlaceholder}
        >
          <Search size={14} />
          <span className="search-trigger__label">{t.searchPlaceholder}</span>
          <span className="search-trigger__kbd">Ctrl+K</span>
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleLang}
          title="Switch language"
          aria-label="Switch language"
        >
          <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>
            {lang === 'vi' ? 'VI' : 'EN'}
          </span>
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          aria-label={theme === 'light' ? 'Dark mode' : 'Light mode'}
        >
          {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        <a
          href={COURSE_INFO.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="icon-btn"
          title={t.openOriginal}
          aria-label={t.openOriginal}
        >
          <ExternalLink size={14} />
        </a>
      </div>
    </header>
  );
}
