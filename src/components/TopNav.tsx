import { BookOpen, ClipboardList, FolderKanban, Info, Languages, Menu, Moon, Presentation, Search, Sun } from 'lucide-react';
import { AppView, Lang, Theme } from '../types/course';
import { Translations } from '../i18n/translations';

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
  const navItems: Array<{ id: AppView; label: string; icon: typeof BookOpen }> = [
    { id: 'lectures', icon: BookOpen, label: t.lectures },
    { id: 'paper-videos', icon: Presentation, label: t.paperVideos },
    { id: 'assignments', icon: ClipboardList, label: t.assignments },
    { id: 'project', icon: FolderKanban, label: t.project },
    { id: 'logistics', icon: Info, label: t.logistics },
  ];

  return (
    <header className="topnav">
      <div className="topnav__left">
        {showRailButton && (
          <button
            type="button"
            className="ghost-btn mobile-rail-toggle"
            onClick={onOpenMobileRail}
            aria-label={t.curriculum}
            title={t.curriculum}
          >
            <Menu size={18} />
          </button>
        )}

        <button
          type="button"
          className="topnav__brand"
          onClick={() => onViewChange('lectures')}
        >
          <img src="./mark.svg" width="36" height="40" alt="" />
          <span className="topnav__name"><span className="topnav__title">CS 329Z</span><small>Engineering AI Agents</small></span>
        </button>
      </div>

      <nav className="topnav__tabs" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`topnav__tab${view === item.id ? ' topnav__tab--active' : ''}`}
            onClick={() => onViewChange(item.id)}
            aria-current={view === item.id ? 'page' : undefined}
          >
            <item.icon size={17} />{item.label}
          </button>
        ))}
      </nav>

      <div className="topnav__right">
        <button
          type="button"
          className="ghost-btn topnav__find"
          onClick={onOpenSearch}
          title={`${t.searchPlaceholder} (Ctrl+K)`}
          aria-label={t.searchPlaceholder}
        >
          <Search size={17} /><span>{lang === 'vi' ? 'Tìm kiếm' : 'Search'}</span><kbd>Ctrl K</kbd>
        </button>

        <button
          type="button"
          className="ghost-btn ghost-btn--text"
          onClick={onToggleLang}
          title="Switch language"
          aria-label="Switch language"
        >
          <Languages size={17} />{lang.toUpperCase()}
        </button>

        <button
          type="button"
          className="ghost-btn"
          onClick={onToggleTheme}
          title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          aria-label={theme === 'light' ? 'Dark mode' : 'Light mode'}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
}
