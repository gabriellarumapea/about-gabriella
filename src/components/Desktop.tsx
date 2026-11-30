"use client";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  BatteryFull,
  ChevronLeft,
  Moon,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Wifi,
  X,
} from "lucide-react";
import DesktopWindow, { type Win } from "./DesktopWindow";
import { MacAppIcon } from "./MacIcons";
import { apps } from "./apps";
import { education, profile, projects, type AppId } from "@/data/content";
import type { DocsMap } from "@/lib/docs";

type Wins = Partial<Record<AppId, Win>>;
type Item = { label: string; shortcut?: string; run: () => void; off?: boolean; divider?: boolean };
type WallpaperId = "wallpaper-silk" | "wallpaper-sonoma" | "wallpaper-monterey";
type ThemeMode = "light" | "dark";

const WALLPAPERS: { id: WallpaperId; label: string; preview: string }[] = [
  { id: "wallpaper-silk", label: "Champagne Silk", preview: "bg-gradient-to-br from-[#cbb79f] via-[#f5efe6] to-[#9b8167]" },
  { id: "wallpaper-sonoma", label: "Sonoma Mist", preview: "bg-gradient-to-br from-amber-200 via-sky-200 to-emerald-200" },
  { id: "wallpaper-monterey", label: "Monterey Dusk", preview: "bg-gradient-to-br from-violet-200 via-pink-200 to-sky-200" },
];

const PREFS_EVENT = "gd-prefs-change";
const subscribePrefs = (cb: () => void) => {
  window.addEventListener(PREFS_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(PREFS_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};
const setPref = (key: string, val: string) => {
  try {
    localStorage.setItem(key, val);
  } catch {}
  window.dispatchEvent(new Event(PREFS_EVENT));
};
const getThemePref = (): ThemeMode => {
  try {
    return localStorage.getItem("gd-theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
};
const getWallpaperPref = (): WallpaperId => {
  try {
    const v = localStorage.getItem("gd-wallpaper") as WallpaperId | null;
    return WALLPAPERS.some((w) => w.id === v) ? (v as WallpaperId) : "wallpaper-silk";
  } catch {
    return "wallpaper-silk";
  }
};

const ids = Object.keys(apps) as AppId[];
const dockPrimary: AppId[] = ["about", "projects", "experience", "education", "contact", "terminal"];
const dockSecondary: AppId[] = ["resume"];
const topZ = (w: Wins) => Math.max(10, ...Object.values(w).map((v) => v?.z ?? 0)) + 1;

function AppleLogo({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 170 170" fill="currentColor" className={className} aria-hidden>
      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.82-11.77-14.37-5.04-7.86-9.19-16.95-12.45-27.27-3.48-11.15-5.22-21.92-5.22-32.3 0-12.24 3.07-22.42 9.21-30.56 4.8-6.41 11.1-11.43 18.89-15.05 7.79-3.62 15.86-5.48 24.21-5.59 4.58 0 10.17 1.32 16.78 3.96 6.61 2.64 10.85 4.02 12.73 4.14 1.47 0 6.13-1.64 13.99-4.92 7.45-3.03 13.73-4.31 18.85-3.83 13.93 1.12 24.41 6.62 31.43 16.49-12.48 7.56-18.65 18.14-18.51 31.73.12 10.58 4 19.37 11.63 26.37 3.47 3.24 7.42 5.74 11.86 7.52-.95 2.79-1.96 5.47-3.05 8.05zM119.22 31.1c0 8.27-3.02 15.99-9.05 23.16-7.28 8.51-16.08 13.42-25.64 12.64-.12-.98-.19-2.01-.19-3.09 0-7.93 3.45-16.41 9.6-23.38 3.06-3.51 6.95-6.43 11.68-8.76 4.73-2.32 9.21-3.6 13.45-3.83.1 1.11.15 2.19.15 3.26z" />
    </svg>
  );
}

function Clock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);
  return (
    <time dateTime={now?.toISOString()} className={className}>
      {now &&
        `${now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}  ${now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}`}
    </time>
  );
}

function AppSquircle({ id, size = "md" }: { id: AppId; size?: "sm" | "md" | "lg" }) {
  const box = size === "lg" ? "size-14" : size === "sm" ? "size-8" : "size-12";
  return <MacAppIcon id={id} className={box} />;
}

function MenuBar({
  activeApp,
  menus,
  theme,
  wallpaper,
  showWidget,
  onToggleTheme,
  onChangeWallpaper,
  onToggleWidget,
  onOpenSpotlight,
}: {
  activeApp: string;
  menus: Record<string, Item[]>;
  theme: "light" | "dark";
  wallpaper: WallpaperId;
  showWidget: boolean;
  onToggleTheme: () => void;
  onChangeWallpaper: (w: WallpaperId) => void;
  onToggleWidget: () => void;
  onOpenSpotlight: () => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [ccOpen, setCcOpen] = useState(false);

  useEffect(() => {
    if (!open && !ccOpen) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setCcOpen(false);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, ccOpen]);

  return (
    <>
      {(open || ccOpen) && (
        <div
          className="fixed inset-0 z-[999]"
          onPointerDown={() => {
            setOpen(null);
            setCcOpen(false);
          }}
        />
      )}
      <header className="mac-glass fixed inset-x-0 top-0 z-[1000] flex h-7 items-center border-b border-line px-3 text-[13px] text-ink select-none">
        <nav aria-label="Menu" className="flex items-center">
          {Object.entries(menus).map(([k, items]) => {
            const isApple = k === "apple";
            const isAppTitle = k === "app";
            return (
              <div key={k} className="relative">
                <button
                  aria-haspopup="menu"
                  aria-expanded={open === k}
                  aria-label={isApple ? "Apple menu" : isAppTitle ? activeApp : k}
                  onClick={() => {
                    setCcOpen(false);
                    setOpen(open === k ? null : k);
                  }}
                  onPointerEnter={() => open && setOpen(k)}
                  className={`flex items-center rounded px-2.5 py-0.5 transition-colors ${
                    isAppTitle ? "font-semibold" : ""
                  } ${open === k ? "bg-[#0A84FF] text-white" : "hover:bg-ink/10"}`}
                >
                  {isApple ? <AppleLogo className="size-3.5" /> : isAppTitle ? activeApp : k}
                </button>
                {open === k && (
                  <ul
                    role="menu"
                    className="mac-glass absolute left-0 top-full mt-1 min-w-56 rounded-xl border border-line p-1 shadow-2xl"
                  >
                    {items.map((i, idx) =>
                      i.divider ? (
                        <li key={`div-${idx}`} role="separator" className="my-1 border-t border-line" />
                      ) : (
                        <li key={i.label} role="none">
                          <button
                            role="menuitem"
                            disabled={i.off}
                            onClick={() => {
                              setOpen(null);
                              i.run();
                            }}
                            className="flex w-full items-center justify-between gap-4 rounded-lg px-2.5 py-1 text-left text-[13px] hover:bg-[#0A84FF] hover:text-white disabled:text-mute disabled:hover:bg-transparent"
                          >
                            <span>{i.label}</span>
                            {i.shortcut && <span className="text-[11px] opacity-65">{i.shortcut}</span>}
                          </button>
                        </li>
                      )
                    )}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="flex items-center gap-2.5 px-1 text-ink/85">
            <BatteryFull className="size-4" aria-hidden />
            <Wifi className="size-3.5" aria-hidden />
          </span>

          <button
            onClick={() => {
              setOpen(null);
              setCcOpen(false);
              onOpenSpotlight();
            }}
            aria-label="Spotlight Search"
            title="Spotlight Search (⌘K)"
            className="rounded px-1.5 py-0.5 hover:bg-ink/10"
          >
            <Search className="size-3.5" aria-hidden />
          </button>

          <div className="relative">
            <button
              onClick={() => {
                setOpen(null);
                setCcOpen((v) => !v);
              }}
              aria-label="Control Center"
              aria-expanded={ccOpen}
              className={`rounded px-1.5 py-0.5 ${ccOpen ? "bg-ink/15" : "hover:bg-ink/10"}`}
            >
              <SlidersHorizontal className="size-3.5" aria-hidden />
            </button>
            {ccOpen && (
              <div className="mac-glass absolute right-0 top-full mt-1.5 w-72 rounded-2xl border border-line p-3.5 shadow-2xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-mute">Control Center</span>
                  <span className="text-[11px] text-mute">macOS</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={onToggleTheme}
                    className="flex items-center gap-2.5 rounded-xl border border-line bg-win/70 p-2.5 text-left text-xs transition hover:bg-win"
                  >
                    <span className={`grid size-7 place-items-center rounded-full ${theme === "dark" ? "bg-[#0A84FF] text-white" : "bg-ink/10 text-ink"}`}>
                      {theme === "dark" ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
                    </span>
                    <span>
                      <span className="block font-medium">Appearance</span>
                      <span className="text-[11px] text-mute">{theme === "dark" ? "Dark" : "Light"}</span>
                    </span>
                  </button>

                  <button
                    onClick={onToggleWidget}
                    className="flex items-center gap-2.5 rounded-xl border border-line bg-win/70 p-2.5 text-left text-xs transition hover:bg-win"
                  >
                    <span className={`grid size-7 place-items-center rounded-full ${showWidget ? "bg-[#0A84FF] text-white" : "bg-ink/10 text-ink"}`}>
                      <Sparkles className="size-3.5" />
                    </span>
                    <span>
                      <span className="block font-medium">Widget</span>
                      <span className="text-[11px] text-mute">{showWidget ? "Shown" : "Hidden"}</span>
                    </span>
                  </button>
                </div>

                <div className="mt-3 rounded-xl border border-line bg-win/70 p-2.5">
                  <p className="mb-2 text-xs font-medium">Wallpaper</p>
                  <div className="grid grid-cols-3 gap-2">
                    {WALLPAPERS.map((wp) => (
                      <button
                        key={wp.id}
                        onClick={() => onChangeWallpaper(wp.id)}
                        className={`group text-center ${wallpaper === wp.id ? "opacity-100" : "opacity-75 hover:opacity-100"}`}
                      >
                        <div
                          className={`h-10 w-full rounded-lg border ${wp.preview} ${
                            wallpaper === wp.id ? "border-[#0A84FF] ring-2 ring-[#0A84FF]/40" : "border-line"
                          }`}
                        />
                        <span className="mt-1 block truncate text-[10px] text-mute">{wp.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Clock className="pl-1 font-medium text-ink" />
        </div>
      </header>
    </>
  );
}

function Mobile({ wallpaper, docs, onOpenApp }: { wallpaper: WallpaperId; docs?: DocsMap; onOpenApp?: (id: AppId) => void }) {
  const [id, setId] = useState<AppId | null>(null);
  const A = id && apps[id];
  return (
    <div className={`${wallpaper} flex h-dvh flex-col md:hidden`}>
      <header className="mac-glass flex h-11 shrink-0 items-center justify-between border-b border-line px-4 text-xs">
        <span className="font-semibold">Gabriella&rsquo;s MacBook</span>
        <Clock className="text-mute" />
      </header>
      <div className="flex-1 overflow-y-auto px-5 pb-10 pt-5">
        <div className="mac-glass flex items-center gap-3.5 rounded-2xl border border-line p-4 shadow-sm">
          <Image
            src={profile.photo}
            alt={profile.name}
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-2xl object-cover object-top"
          />
          <div className="min-w-0">
            <p className="font-serif text-base font-medium leading-tight">{profile.name}</p>
            <p className="mt-1 line-clamp-2 text-xs text-mute">{profile.headline}</p>
          </div>
        </div>
        <ul className="mt-7 grid grid-cols-4 gap-x-3 gap-y-5">
          {ids.map((k) => (
            <li key={k}>
              <button onClick={() => setId(k)} className="flex w-full flex-col items-center gap-1.5 text-[11px] font-medium text-ink">
                <span className="transition active:scale-90">
                  <AppSquircle id={k} size="lg" />
                </span>
                <span className="line-clamp-1">{apps[k].title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {A && (
        <section role="dialog" aria-modal="true" aria-label={A.title} className="sheet-in fixed inset-0 z-50 flex flex-col bg-win">
          <header className="flex h-12 shrink-0 items-center border-b border-line px-2">
            <button onClick={() => setId(null)} className="flex w-20 items-center gap-1 px-2 py-2 text-sm text-[#0A84FF]">
              <ChevronLeft className="size-4" aria-hidden />
              Back
            </button>
            <span className="flex-1 text-center font-medium">{A.title}</span>
            <span className="w-20" aria-hidden />
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <A.View
              docs={docs}
              onOpen={(target) => {
                setId(target);
                onOpenApp?.(target);
              }}
            />
          </div>
        </section>
      )}
    </div>
  );
}

export default function Desktop({ docs }: { docs?: DocsMap }) {
  const [wins, setWins] = useState<Wins>({
    about: { x: 356, y: 44, w: 600, h: 485, z: 11, min: false, max: false },
  });
  const [sel, setSel] = useState<AppId | null>(null);
  const [bouncing, setBouncing] = useState<AppId | null>(null);
  const [dockHoverIdx, setDockHoverIdx] = useState<number | null>(null);
  const theme = useSyncExternalStore(subscribePrefs, getThemePref, () => "light" as ThemeMode);
  const wallpaper = useSyncExternalStore(subscribePrefs, getWallpaperPref, () => "wallpaper-silk" as WallpaperId);
  const [showWidget, setShowWidget] = useState(true);
  const [spotlight, setSpotlight] = useState(false);
  const [query, setQuery] = useState("");
  const [aboutMac, setAboutMac] = useState(false);
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null);
  const spotRef = useRef<HTMLInputElement>(null);
  const activeRef = useRef<AppId | undefined>(undefined);

  const toggleTheme = () => setPref("gd-theme", theme === "dark" ? "light" : "dark");
  const changeWallpaper = (next: WallpaperId) => setPref("gd-wallpaper", next);
  const cycleWallpaper = () =>
    changeWallpaper(WALLPAPERS[(WALLPAPERS.findIndex((w) => w.id === wallpaper) + 1) % WALLPAPERS.length].id);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const openSpotlight = () => {
    setQuery("");
    setSpotlight(true);
  };

  const live = ids.filter((i) => wins[i] && !wins[i]!.closing);
  const active = live.filter((i) => !wins[i]!.min).sort((a, b) => wins[b]!.z - wins[a]!.z)[0];

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const patch = (id: AppId, p: Partial<Win>) => setWins((w) => (w[id] ? { ...w, [id]: { ...w[id]!, ...p } } : w));

  const close = (id: AppId) => {
    patch(id, { closing: true });
    setTimeout(
      () =>
        setWins((w) => {
          const next = { ...w };
          delete next[id];
          return next;
        }),
      170
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlight((v) => {
          if (!v) setQuery("");
          return !v;
        });
      } else if (e.altKey && e.key.toLowerCase() === "w") {
        const cur = activeRef.current;
        if (cur) {
          e.preventDefault();
          setWins((w) => (w[cur] ? { ...w, [cur]: { ...w[cur]!, closing: true } } : w));
          setTimeout(
            () =>
              setWins((w) => {
                const next = { ...w };
                delete next[cur];
                return next;
              }),
            170
          );
        }
      } else if (e.altKey && e.key.toLowerCase() === "m") {
        e.preventDefault();
        setWins((w) => {
          const next: Wins = {};
          for (const k of Object.keys(w) as AppId[]) next[k] = { ...w[k]!, min: true };
          return next;
        });
      } else if (e.key === "Escape") {
        setSpotlight(false);
        setCtxMenu(null);
        setAboutMac(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (spotlight) {
      const t = setTimeout(() => spotRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [spotlight]);

  const open = (id: AppId) => {
    setBouncing(id);
    setTimeout(() => setBouncing((cur) => (cur === id ? null : cur)), 560);
    setWins((w) => {
      const c = w[id];
      const n = Object.keys(w).length;
      const x = Math.max(24, Math.min(180 + n * 28, window.innerWidth - 790));
      return {
        ...w,
        [id]: c ? { ...c, min: false, closing: false, z: topZ(w) } : { x, y: 54 + n * 24, z: topZ(w), min: false, max: false },
      };
    });
  };

  const focus = (id: AppId) => setWins((w) => (w[id] && w[id]!.z < topZ(w) - 1 ? { ...w, [id]: { ...w[id]!, z: topZ(w) } } : w));

  const spotlightItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [
      ...ids.map((id) => ({
        key: id,
        title: apps[id].title,
        subtitle: "Application",
        appId: id,
        keywords: `${apps[id].title} ${id}`,
      })),
      ...projects.map((p) => ({
        key: `proj-${p.id}`,
        title: p.name,
        subtitle: `Project · ${p.category}`,
        appId: "projects" as AppId,
        keywords: `${p.name} ${p.summary} ${p.stack.join(" ")}`,
      })),
      ...education.skills.map((s) => ({
        key: `skill-${s}`,
        title: s,
        subtitle: "Technical Skill · Education",
        appId: "education" as AppId,
        keywords: s,
      })),
    ];
    if (!q) return list.slice(0, 8);
    return list.filter((item) => item.title.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q));
  }, [query]);

  const menus: Record<string, Item[]> = {
    apple: [
      { label: "About This Mac", run: () => setAboutMac(true) },
      { label: "div", run: () => {}, divider: true },
      { label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode", run: toggleTheme },
      { label: "Cycle Wallpaper", run: cycleWallpaper },
      { label: "div", run: () => {}, divider: true },
      { label: "Spotlight Search…", shortcut: "⌘K", run: openSpotlight },
    ],
    app: [
      { label: "About Gabriella", run: () => open("about") },
      { label: "Resume / CV (EN & ID)", run: () => open("resume") },
      { label: "Open Terminal", run: () => open("terminal") },
    ],
    File: [
      { label: "Open Projects", run: () => open("projects") },
      { label: "Open Resume / CV", run: () => open("resume") },
      { label: "div", run: () => {}, divider: true },
      { label: "Close Active Window", shortcut: "⌥W", run: () => active && close(active), off: !active },
    ],
    View: [
      { label: showWidget ? "Hide Desktop Widget" : "Show Desktop Widget", run: () => setShowWidget((v) => !v) },
      { label: "Minimize All Windows", shortcut: "⌥M", run: () => live.forEach((i) => patch(i, { min: true })), off: !live.length },
      { label: "Close All Windows", run: () => live.forEach((i) => close(i)), off: !live.length },
    ],
    Window: live.length
      ? live.map((i) => ({ label: apps[i].title + (wins[i]!.min ? " (minimized)" : ""), run: () => open(i) }))
      : [{ label: "No open windows", run: () => {}, off: true }],
    Help: [
      { label: "Spotlight Search", shortcut: "⌘K", run: openSpotlight },
      { label: "Contact Gabriella", run: () => open("contact") },
    ],
  };

  return (
    <>
      <div
        className={`${wallpaper} fixed inset-0 hidden transition-[background] duration-500 md:block`}
        onPointerDown={() => {
          setSel(null);
          setCtxMenu(null);
        }}
        onContextMenu={(e) => {
          if ((e.target as HTMLElement).closest("section, header, nav, button")) return;
          e.preventDefault();
          setCtxMenu({
            x: Math.min(e.clientX, window.innerWidth - 220),
            y: Math.min(e.clientY, window.innerHeight - 190),
          });
        }}
      >
        <MenuBar
          activeApp={active ? apps[active].title : "Finder"}
          menus={menus}
          theme={theme}
          wallpaper={wallpaper}
          showWidget={showWidget}
          onToggleTheme={toggleTheme}
          onChangeWallpaper={changeWallpaper}
          onToggleWidget={() => setShowWidget((v) => !v)}
          onOpenSpotlight={openSpotlight}
        />

        {/* macOS Sonoma-style Desktop Profile Widget */}
        {showWidget && (
          <aside className="mac-glass fixed left-5 top-11 z-10 hidden w-72 rounded-3xl border border-line p-5 shadow-xl lg:block xl:w-80">
            <div className="flex items-center gap-3.5">
              <Image
                src={profile.photo}
                alt={profile.name}
                width={64}
                height={64}
                priority
                className="size-16 shrink-0 rounded-2xl border border-line object-cover object-top shadow-sm"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-mute">MacBook Portfolio</p>
                <p className="truncate font-serif text-lg font-medium leading-snug text-ink">{profile.name}</p>
                <p className="text-xs text-mute">Informatics · ITERA</p>
              </div>
            </div>
            <p className="mt-3.5 font-serif text-base leading-snug text-ink">{profile.tagline}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-mute">{profile.headline}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => open("about")}
                className="rounded-xl bg-[#0A84FF] px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:brightness-110"
              >
                About Me
              </button>
              <button
                onClick={() => open("resume")}
                className="rounded-xl border border-line bg-win/80 px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-win"
              >
                Resume / CV
              </button>
              <button
                onClick={() => openSpotlight()}
                className="rounded-xl border border-line bg-win/60 px-2.5 py-1.5 text-xs text-mute transition hover:bg-win hover:text-ink"
              >
                ⌘K
              </button>
            </div>
          </aside>
        )}

        {/* Right-aligned macOS Desktop Icons */}
        <nav aria-label="Applications" className="fixed right-4 top-11 z-10 flex max-h-[calc(100dvh-7.5rem)] flex-col flex-wrap-reverse gap-2">
          {ids.map((id) => (
            <button
              key={id}
              onClick={(e) => {
                e.stopPropagation();
                setSel(id);
                open(id);
              }}
              className={`group flex min-h-[84px] w-24 flex-col items-center justify-start gap-1.5 rounded-2xl p-2 text-center text-xs transition ${
                sel === id ? "bg-ink/12 ring-1 ring-ink/15 backdrop-blur-sm" : "hover:bg-ink/6"
              }`}
            >
              <span className="transition-transform duration-150 group-hover:scale-105 group-active:scale-95">
                <AppSquircle id={id} />
              </span>
              <span
                className={`whitespace-nowrap rounded-md px-1.5 py-0.5 text-[11px] font-medium leading-tight ${
                  sel === id ? "bg-[#0A84FF] text-white" : "text-ink"
                }`}
              >
                {apps[id].title}
              </span>
            </button>
          ))}
        </nav>

        {/* Open Windows */}
        {ids.map((id) => {
          const w = wins[id];
          if (!w) return null;
          const A = apps[id];
          return (
            <DesktopWindow
              key={id}
              title={A.title}
              win={w}
              active={active === id}
              onFocus={() => focus(id)}
              onClose={() => close(id)}
              onMin={() => patch(id, { min: true })}
              onMax={() => patch(id, { max: !w.max })}
              onMove={(x, y) => patch(id, { x, y })}
              onResize={(width, height) => patch(id, { w: width, h: height })}
            >
              <A.View onOpen={open} docs={docs} />
            </DesktopWindow>
          );
        })}

        {/* macOS Bottom Dock */}
        <nav
          aria-label="Dock"
          onMouseLeave={() => setDockHoverIdx(null)}
          className="mac-dock fixed bottom-3 left-1/2 z-[1000] flex -translate-x-1/2 items-end gap-2 rounded-[26px] border border-white/45 px-3 py-2 shadow-[0_20px_50px_rgba(0,0,0,0.22)] dark:border-white/15"
        >
          {[...dockPrimary, ...dockSecondary].map((id, idx) => {
            const w = wins[id];
            const dist = dockHoverIdx === null ? 99 : Math.abs(dockHoverIdx - idx);
            const scaleCls =
              dist === 0
                ? "-translate-y-2.5 scale-125 mx-1.5"
                : dist === 1
                  ? "-translate-y-1 scale-110 mx-0.5"
                  : "focus-visible:-translate-y-2.5 focus-visible:scale-125";
            return (
              <div key={id} className="flex items-end">
                {idx === dockPrimary.length && <span aria-hidden className="mr-2 mb-2 h-9 w-px bg-ink/20" />}
                <button
                  onClick={() => open(id)}
                  onMouseEnter={() => setDockHoverIdx(idx)}
                  aria-label={apps[id].title}
                  className={`group relative flex origin-bottom flex-col items-center transition-all duration-150 ${scaleCls} ${
                    bouncing === id ? "dock-bounce" : ""
                  }`}
                >
                  <span
                    role="tooltip"
                    className="mac-glass pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border border-line px-2.5 py-0.5 text-xs font-medium text-ink opacity-0 shadow-md transition group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {apps[id].title}
                  </span>
                  <AppSquircle id={id} />
                  <span className={`mt-1 size-1 rounded-full bg-ink ${w ? (w.min ? "opacity-40" : "opacity-90") : "opacity-0"}`} />
                </button>
              </div>
            );
          })}
        </nav>

        {/* Desktop Right-Click Context Menu */}
        {ctxMenu && (
          <ul
            role="menu"
            style={{ left: ctxMenu.x, top: ctxMenu.y }}
            onPointerDown={(e) => e.stopPropagation()}
            className="mac-glass fixed z-[1100] w-52 rounded-xl border border-line p-1 shadow-2xl"
          >
            <li>
              <button
                onClick={() => {
                  setCtxMenu(null);
                  openSpotlight();
                }}
                className="w-full rounded-lg px-3 py-1.5 text-left text-[13px] hover:bg-[#0A84FF] hover:text-white"
              >
                Spotlight Search…
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setCtxMenu(null);
                  cycleWallpaper();
                }}
                className="w-full rounded-lg px-3 py-1.5 text-left text-[13px] hover:bg-[#0A84FF] hover:text-white"
              >
                Change Wallpaper
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setCtxMenu(null);
                  toggleTheme();
                }}
                className="w-full rounded-lg px-3 py-1.5 text-left text-[13px] hover:bg-[#0A84FF] hover:text-white"
              >
                Toggle {theme === "dark" ? "Light" : "Dark"} Mode
              </button>
            </li>
            <li className="my-1 border-t border-line" />
            <li>
              <button
                onClick={() => {
                  setCtxMenu(null);
                  open("terminal");
                }}
                className="w-full rounded-lg px-3 py-1.5 text-left text-[13px] hover:bg-[#0A84FF] hover:text-white"
              >
                Open Terminal
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setCtxMenu(null);
                  setAboutMac(true);
                }}
                className="w-full rounded-lg px-3 py-1.5 text-left text-[13px] hover:bg-[#0A84FF] hover:text-white"
              >
                About This Mac
              </button>
            </li>
          </ul>
        )}

        {/* Spotlight Search Modal (⌘K) */}
        {spotlight && (
          <div
            className="fixed inset-0 z-[1200] flex items-start justify-center bg-black/20 pt-[18vh] backdrop-blur-[2px]"
            onPointerDown={() => setSpotlight(false)}
          >
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="mac-glass w-full max-w-lg overflow-hidden rounded-2xl border border-line shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
            >
              <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                <Search className="size-5 text-mute" aria-hidden />
                <input
                  ref={spotRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && spotlightItems[0]) {
                      open(spotlightItems[0].appId);
                      setSpotlight(false);
                    }
                  }}
                  placeholder="Spotlight Search — apps, projects, skills, CV…"
                  className="w-full bg-transparent text-base text-ink outline-none placeholder:text-mute"
                />
                <button onClick={() => setSpotlight(false)} aria-label="Close Spotlight" className="text-mute hover:text-ink">
                  <X className="size-4" />
                </button>
              </div>
              <ul className="max-h-72 overflow-y-auto p-2">
                {spotlightItems.length ? (
                  spotlightItems.map((item) => (
                    <li key={item.key}>
                      <button
                        onClick={() => {
                          open(item.appId);
                          setSpotlight(false);
                        }}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-[#0A84FF] hover:text-white"
                      >
                        <AppSquircle id={item.appId} size="sm" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{item.title}</span>
                          <span className="block truncate text-xs opacity-70">{item.subtitle}</span>
                        </span>
                      </button>
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-6 text-center text-sm text-mute">No results for &ldquo;{query}&rdquo;</li>
                )}
              </ul>
            </div>
          </div>
        )}

        {/* About This Mac Modal */}
        {aboutMac && (
          <div
            className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/25 backdrop-blur-[2px]"
            onPointerDown={() => setAboutMac(false)}
          >
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="mac-glass w-80 overflow-hidden rounded-2xl border border-line p-6 text-center shadow-2xl"
            >
              <Image
                src={profile.photo}
                alt={profile.name}
                width={80}
                height={80}
                className="mx-auto size-20 rounded-full border-2 border-white/60 object-cover object-top shadow-md"
              />
              <h2 className="mt-3 text-base font-semibold text-ink">Gabriella&rsquo;s MacBook Pro</h2>
              <p className="text-xs text-mute">macOS Portfolio Edition</p>
              <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-left text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-mute">Owner</dt>
                  <dd className="font-medium text-ink">Gabriella N. Rumapea</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-mute">Degree</dt>
                  <dd className="font-medium text-ink">Informatics · ITERA</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-mute">Focus</dt>
                  <dd className="font-medium text-ink">AI, ML & Software</dd>
                </div>
              </dl>
              <button
                onClick={() => setAboutMac(false)}
                className="mt-5 w-full rounded-xl bg-[#0A84FF] py-1.5 text-xs font-medium text-white transition hover:brightness-110"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>

      <Mobile wallpaper={wallpaper} docs={docs} onOpenApp={open} />
    </>
  );
}
