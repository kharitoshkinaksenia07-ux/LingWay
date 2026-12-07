import {
  ArrowUpRightIcon,
  GearIcon,
  ListIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import Button from "./Button";
import Logo from "./Logo";

const navItems = [
  { to: "/learn", label: "Курс" },
  { to: "/phrasebook", label: "Разговорник" },
  { to: "/", label: "Главная" },
  { to: "/about", label: "О проекте" },
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
      title={isDark ? "Светлая тема" : "Тёмная тема"}
      aria-pressed={isDark}
      className="theme-button flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-white/10"
    >
      {isDark ? (
        <SunIcon className="theme-icon theme-icon-sun" size={22} weight="regular" aria-hidden="true" />
      ) : (
        <MoonIcon className="theme-icon theme-icon-moon" size={22} weight="regular" aria-hidden="true" />
      )}
    </button>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const close = () => {
      if (media.matches) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.querySelector<HTMLButtonElement>('[aria-controls="mobile-menu"]')?.focus();
      }
    };
    media.addEventListener("change", close);
    window.addEventListener("keydown", escape);
    return () => {
      media.removeEventListener("change", close);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  const nav = (items: typeof navItems) =>
    items.map((item) => (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.to === "/"}
        className={({ isActive }) => `site-nav-link ${isActive ? "is-active" : ""}`}
      >
        {item.label}
      </NavLink>
    ));
  return (
    <header className="site-header sticky top-0 z-50">
      <div className="utility-bar">
        <div className="page-container flex min-h-14 items-center justify-between gap-3">
          <p className="utility-caption">АНГЛИЙСКИЙ ДЛЯ ПУТЕШЕСТВИЙ</p>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <div
              className={`hidden items-center gap-2 md:flex ${user === undefined ? "invisible" : ""}`}
            >
              {user ? (
                <>
                  <Link to="/profile" className="max-w-40 truncate px-3 text-sm">
                    {user.name}
                  </Link>
                  <Link
                    to="/settings"
                    aria-label="Настройки"
                    className="flex size-10 items-center justify-center"
                  >
                    <GearIcon size={20} />
                  </Link>
                  <button type="button" onClick={logout} className="utility-login">
                    Выйти
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="utility-login">
                    Войти
                  </Link>
                  <Button to="/register" variant="accent" size="sm">
                    Начать учиться <ArrowUpRightIcon size={16} aria-hidden="true" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="border-b border-border bg-header">
        <div className="page-container flex min-h-20 items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Обучение" className="hidden items-center gap-6 md:flex">
            {nav(navItems.slice(0, 2))}
          </nav>
          <Link to="/" aria-label="LingWay, на главную" className="rounded-lg">
            <Logo />
          </Link>
          <nav aria-label="О сервисе" className="hidden items-center justify-end gap-6 md:flex">
            {nav(navItems.slice(2))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-12 items-center justify-center rounded-xl border border-border text-ink md:hidden"
          >
            <span className="text-xl" aria-hidden="true">
              {open ? <XIcon size={24} /> : <ListIcon size={24} />}
            </span>
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Мобильная навигация"
        aria-hidden={!open}
        className={`mobile-site-menu fixed inset-x-0 bottom-0 z-40 flex flex-col gap-2 overflow-y-auto bg-overlay-strong px-6 py-8 backdrop-blur-xl md:hidden ${open ? "opacity-100" : "pointer-events-none invisible opacity-0"}`}
      >
        {[
          ...navItems,
          ...(user
            ? [
                { to: "/profile", label: user.name },
                { to: "/settings", label: "Настройки" },
              ]
            : [
                { to: "/login", label: "Войти" },
                { to: "/register", label: "Регистрация" },
              ]),
        ].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            tabIndex={open ? 0 : -1}
            className="heading-4 border-b border-border py-4 text-ink"
          >
            {item.label}
          </NavLink>
        ))}
        {user && (
          <button
            type="button"
            onClick={logout}
            tabIndex={open ? 0 : -1}
            className="py-4 text-left text-muted"
          >
            Выйти
          </button>
        )}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer mt-20">
      <div className="page-container">
        <div className="grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:py-16">
          <div>
            <Link to="/" aria-label="LingWay, на главную">
              <Logo className="brand-inverse" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-70">
              Нужные слова для новых маршрутов. Английский, который путешествует вместе с вами.
            </p>
          </div>
          <nav aria-label="Обучение в подвале" className="flex flex-col items-start gap-3">
            <p className="mb-2 text-xs uppercase tracking-widest opacity-50">Обучение</p>
            <Link to="/learn">
              Курс для поездки <ArrowUpRightIcon size={14} className="inline" aria-hidden="true" />
            </Link>
            <Link to="/phrasebook">
              Разговорник <ArrowUpRightIcon size={14} className="inline" aria-hidden="true" />
            </Link>
            <Link to="/register">
              Создать аккаунт <ArrowUpRightIcon size={14} className="inline" aria-hidden="true" />
            </Link>
          </nav>
          <nav aria-label="О проекте в подвале" className="flex flex-col items-start gap-3">
            <p className="mb-2 text-xs uppercase tracking-widest opacity-50">LingWay</p>
            <Link to="/about">О проекте</Link>
            <Link to="/login">Личный кабинет</Link>
            <p className="text-sm opacity-70">Бесплатный учебный проект</p>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 py-6 text-xs opacity-60 md:flex-row">
          <p>© 2026 LingWay. Английский для путешествий.</p>
          <nav aria-label="Правовая информация" className="flex gap-6">
            <Link to="/privacy">Конфиденциальность</Link>
            <Link to="/terms">Условия использования</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("content")?.focus();
        }}
        className="sr-only rounded-lg bg-action px-3 py-2 text-on-action focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        Перейти к содержимому
      </a>
      <Header />
      <main id="content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
