"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Briefcase,
  Camera,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  Mail,
  Terminal as TerminalIcon,
  User,
  X,
  ZoomIn,
  type LucideIcon,
} from "lucide-react";
import { contact, cv, education, experience, profile, projects, type AppId, type DocItem, type Project } from "@/data/content";
import type { DocsMap } from "@/lib/docs";

type AppProps = { onOpen?: (id: AppId) => void; docs?: DocsMap };

const btn = "inline-flex items-center gap-2 rounded-lg border border-line bg-win px-3 py-1.5 text-sm text-ink transition hover:bg-cream active:scale-95";
const priBtn = "inline-flex items-center gap-2 rounded-lg bg-[#0A84FF] px-3 py-1.5 text-sm font-medium text-white transition hover:brightness-110 active:scale-95";
const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-line bg-cream/80 px-2.5 py-0.5 text-xs text-mute">{children}</span>
);
const H = ({ children }: { children: React.ReactNode }) => <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-mute">{children}</h3>;
const Empty = ({ icon: I, children }: { icon: LucideIcon; children: React.ReactNode }) => (
  <div className="grid place-items-center gap-3 px-6 py-16 text-center text-sm text-mute">
    <I className="size-9 text-accent" strokeWidth={1.25} aria-hidden />
    {children}
  </div>
);
const Ext = ({
  href,
  icon: I = ExternalLink,
  download,
  primary,
  children,
}: {
  href: string;
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  download?: boolean | string;
  primary?: boolean;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    className={primary ? priBtn : btn}
    {...(download ? { download: typeof download === "string" ? download : true } : { target: "_blank", rel: "noopener noreferrer" })}
  >
    <I className="size-4" aria-hidden />
    {children}
  </a>
);
function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

const Links = ({ p }: { p: Project }) => (
  <>
    {p.github && <Ext href={p.github}>GitHub</Ext>}
    {p.demo && <Ext href={p.demo}>Live demo</Ext>}
  </>
);

function DocumentationGallery({
  items,
  docs,
  label = "Documentation",
}: {
  items?: DocItem[];
  docs?: DocsMap;
  label?: string;
}) {
  const [lightbox, setLightbox] = useState<{ title: string; images: string[]; index: number } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      else if (e.key === "ArrowLeft")
        setLightbox((cur) => (cur ? { ...cur, index: (cur.index - 1 + cur.images.length) % cur.images.length } : null));
      else if (e.key === "ArrowRight")
        setLightbox((cur) => (cur ? { ...cur, index: (cur.index + 1) % cur.images.length } : null));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  if (!items?.length) return null;
  return (
    <section className="space-y-3">
      <H>{label}</H>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <DocumentationSlide
            key={item.title}
            item={item}
            images={docs?.[item.folder] ?? item.images ?? []}
            onPreview={(images, index) => setLightbox({ title: item.title, images, index })}
          />
        ))}
      </ul>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[1300] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#1C1B1A] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-sm">
              <span className="truncate font-medium">{lightbox.title}</span>
              <div className="flex items-center gap-3">
                {lightbox.images.length > 1 && (
                  <span className="text-xs text-white/65">
                    {lightbox.index + 1} / {lightbox.images.length}
                  </span>
                )}
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setLightbox(null)}
                  className="rounded-full p-1 text-white/75 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title}, photo ${lightbox.index + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightbox((cur) => (cur ? { ...cur, index: (cur.index - 1 + cur.images.length) % cur.images.length } : null))
                    }
                    className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setLightbox((cur) => (cur ? { ...cur, index: (cur.index + 1) % cur.images.length } : null))}
                    className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function DocumentationSlide({
  item,
  images,
  onPreview,
}: {
  item: DocItem;
  images: string[];
  onPreview: (images: string[], index: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  return (
    <li className="overflow-hidden rounded-xl border border-line bg-win">
      <div className="group relative grid aspect-[16/9] place-items-center overflow-hidden bg-gradient-to-br from-[#e8eef7] via-[#f5efe8] to-[#e4efe9] dark:from-[#263242] dark:via-[#36302d] dark:to-[#223934]">
        {current ? (
          <>
            <button
              type="button"
              onClick={() => onPreview(images, index)}
              aria-label={`Zoom ${item.title}`}
              className="relative h-full w-full cursor-zoom-in"
            >
              <Image
                key={current}
                src={current}
                alt={`${item.title}, photo ${index + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                <ZoomIn className="size-3.5" aria-hidden />
              </span>
            </button>
          </>
        ) : (
          <div className="px-5 text-center">
            <Camera className="mx-auto mb-1.5 size-6 text-ink/40" strokeWidth={1.4} aria-hidden />
            <span className="block text-xs font-medium text-ink/60">Photos coming soon</span>
          </div>
        )}
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => setIndex((index - 1 + images.length) % images.length)}
              className="absolute left-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white shadow backdrop-blur transition hover:bg-black/70"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => setIndex((index + 1) % images.length)}
              className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white shadow backdrop-blur transition hover:bg-black/70"
            >
              <ChevronRight className="size-4" />
            </button>
            <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur">
              {index + 1} / {images.length}
            </span>
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, dot) => (
                <button
                  key={dot}
                  type="button"
                  aria-label={`View photo ${dot + 1}`}
                  onClick={() => setIndex(dot)}
                  className={`size-1.5 rounded-full shadow ${dot === index ? "bg-white" : "bg-white/55"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="p-3">
        <h4 className="text-sm font-medium">{item.title}</h4>
        <p className="mt-1 text-xs leading-relaxed text-mute">{item.caption}</p>
      </div>
    </li>
  );
}

function About({ onOpen }: AppProps) {
  const sidebarItems: AppId[] = ["projects", "experience", "education", "contact", "resume", "terminal"];
  return (
    <div className="flex min-h-full flex-col sm:flex-row">
      <aside className="hidden w-48 shrink-0 border-r border-line/60 bg-cream/55 p-3 backdrop-blur-xl sm:block">
        <p className="mb-1.5 px-2.5 text-[11px] font-semibold tracking-wide text-mute">Favorites</p>
        <nav aria-label="Quick navigation" className="space-y-0.5">
          <div className="flex w-full items-center gap-2.5 rounded-lg bg-ink/8 px-2.5 py-1.5 text-[13px] font-medium text-ink">
            <User className="size-4 text-[#0A84FF]" strokeWidth={1.85} aria-hidden />
            <span className="truncate">Overview</span>
          </div>
          {sidebarItems.map((id) => {
            const ItemIcon = apps[id].icon;
            return (
              <button
                key={id}
                onClick={() => onOpen?.(id)}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[13px] text-ink/85 transition hover:bg-ink/6"
              >
                <ItemIcon className="size-4 text-[#0A84FF]" strokeWidth={1.75} aria-hidden />
                <span className="truncate">{apps[id].title}</span>
              </button>
            );
          })}
        </nav>
      </aside>
      <div className="min-w-0 flex-1 space-y-6 p-6">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={112}
              height={112}
              priority
              className="size-28 shrink-0 rounded-[22px] border border-line object-cover object-top shadow-md"
            />
          ) : (
            <div role="img" aria-label="Profile photo placeholder" className="grid size-28 shrink-0 place-items-center rounded-[22px] bg-sec font-serif text-3xl text-mute">
              GB
            </div>
          )}
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Open to Opportunities
            </span>
            <h2 className="mt-2 font-serif text-2xl">{profile.name}</h2>
            <p className="mt-1 text-sm text-mute">{profile.headline}</p>
          </div>
        </div>
        <div className="max-w-prose space-y-3 text-sm leading-relaxed">
          {profile.intro.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <section>
          <H>Education</H>
          <p className="text-sm">
            {education.degree}, {education.school} ({education.period})
          </p>
        </section>
        <section>
          <H>Technical interests</H>
          <div className="flex flex-wrap gap-2">
            {profile.interests.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </section>
        <section>
          <H>Personal characteristics</H>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {profile.traits.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function Projects() {
  const [sel, setSel] = useState<string | null>(null);
  const p = projects.find((x) => x.id === sel);
  useEffect(() => {
    if (!p) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [p]);
  if (p)
    return (
      <article className="space-y-5 p-6">
        <button onClick={() => setSel(null)} className={btn}>
          <ArrowLeft className="size-4" aria-hidden />
          All projects
        </button>
        <header className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-serif text-2xl">{p.name}</h2>
            {p.status && <Chip>{p.status}</Chip>}
          </div>
          <p className="text-sm text-mute">
            {p.category} · {p.period}
          </p>
        </header>
        <p className="max-w-prose text-sm leading-relaxed">{p.summary}</p>
        <section>
          <H>Highlights</H>
          <ul className="max-w-prose list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {p.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>
        <section>
          <H>Tech stack</H>
          <div className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </section>
        <div className="flex flex-wrap gap-2 pt-1">
          <Links p={p} />
            <Ext href="https://repo.itera.ac.id/depan/submission/SB2608210027">
              Repositories
            </Ext>
        </div>
      </article>
    );
  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl">Projects</h2>
          <p className="text-xs text-mute">Featured thesis work and repositories on GitHub.</p>
        </div>
        {contact.github && (
          <Ext href={contact.github} icon={GitHubIcon}>
            @gabriellarumapea
          </Ext>
        )}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((x) => (
          <li key={x.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-win shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between border-b border-line/70 bg-gradient-to-r from-[#0A84FF]/10 via-cream/60 to-emerald-500/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-lg bg-[#0A84FF]/12 text-[#0A84FF]">
                  <FolderOpen className="size-4" aria-hidden />
                </span>
                <span className="text-xs font-medium text-mute">{x.period}</span>
              </div>
              {x.status && (
                <span className="rounded-full border border-line bg-win/90 px-2.5 py-0.5 text-[10px] font-semibold text-ink shadow-xs">
                  {x.status}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
              <div className="space-y-2">
                <div>
                  <h3 className="font-serif text-lg leading-snug">{x.name}</h3>
                  <p className="text-xs text-mute">{x.category}</p>
                </div>
                <p className="text-sm leading-relaxed text-ink/90">{x.summary}</p>
              </div>
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {x.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => setSel(x.id)} className={priBtn}>
                    View details
                  </button>
                  <Links p={x} />
                </div>
              </div>
            </div>
          </li>
        ))}
        {contact.github && (
          <li className="flex flex-col overflow-hidden rounded-2xl border border-line bg-win shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between border-b border-line/70 bg-gradient-to-r from-ink/8 via-cream/60 to-[#0A84FF]/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-lg bg-ink/10 text-ink">
                  <GitHubIcon className="size-4" />
                </span>
                <span className="text-xs font-medium text-mute">github.com/gabriellarumapea</span>
              </div>
              <span className="rounded-full border border-line bg-win/90 px-2.5 py-0.5 text-[10px] font-semibold text-ink shadow-xs">
                GitHub
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
              <div className="space-y-2">
                <div>
                  <h3 className="font-serif text-lg leading-snug">All Repositories on GitHub</h3>
                  <p className="text-xs text-mute">AI · Machine Learning · Software Development</p>
                </div>
                <p className="text-sm leading-relaxed text-ink/90">
                  Explore my code repositories, experiments, and project source code directly on my GitHub profile.
                </p>
              </div>
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {["Python", "SQL", "AI & ML", "Open Source"].map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Ext href={contact.github} icon={GitHubIcon} primary>
                    Visit GitHub
                  </Ext>
                </div>
              </div>
            </div>
          </li>
        )}
      </ul>
    </div>
  );
}

function Experience({ docs }: AppProps) {
  return (
    <ol className="relative ml-8 mr-6 space-y-7 border-l border-line py-6">
      {experience.map((e) => (
        <li key={e.role + e.period} className="relative pl-6">
          <span className="absolute -left-[5.5px] top-2 size-2.5 rounded-full bg-[#0A84FF] ring-2 ring-win" aria-hidden />
          <div className="rounded-xl border border-line bg-win p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-serif text-lg">{e.role}</h2>
              <Chip>{e.kind}</Chip>
            </div>
            <p className="text-sm text-mute">{e.org}</p>
            <p className="text-xs text-mute">{e.period}</p>
            <p className="mt-2 max-w-prose text-sm leading-relaxed">{e.text}</p>
            <div className="mt-4">
              <DocumentationGallery items={e.gallery} docs={docs} label="Experience documentation" />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Education({ docs }: AppProps) {
  return (
    <div className="space-y-5 p-6">
      <div className="flex gap-4">
        <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20">
          <GraduationCap className="size-7 text-emerald-700 dark:text-emerald-300" strokeWidth={1.5} aria-hidden />
        </div>
        <div>
          <h2 className="font-serif text-xl">{education.school}</h2>
          <p className="text-sm">{education.degree}</p>
          <p className="text-sm text-mute">
            {education.period}, GPA {education.gpa}
          </p>
        </div>
      </div>
      <section>
        <H>Thesis</H>
        <p className="max-w-prose text-sm leading-relaxed">{education.thesis}</p>
      </section>
      <section>
        <H>Technical skills</H>
        <div className="flex flex-wrap gap-2">
          {education.skills.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </section>
      <section>
        <H>Languages</H>
        <p className="text-sm">{profile.languages.join(", ")}</p>
      </section>
      <DocumentationGallery items={education.gallery} docs={docs} label="Education documentation" />
    </div>
  );
}

function Contact() {
  const rows = [
    { label: "Email", href: contact.email ? `mailto:${contact.email}` : "", text: contact.email, icon: Mail },
    { label: "LinkedIn", href: contact.linkedin, text: "View profile", icon: ExternalLink },
    { label: "GitHub", href: contact.github, text: "View profile", icon: ExternalLink },
  ].filter((r) => r.href);
  return (
    <div className="space-y-5 p-6">
      <div>
        <h2 className="font-serif text-2xl">Let&rsquo;s connect</h2>
        <p className="mt-2 max-w-prose text-sm leading-relaxed">
          I&rsquo;m happy to talk about AI, machine learning, and software roles. A short note is all it takes to say hello.
        </p>
      </div>
      {rows.length ? (
        <ul className="space-y-2">
          {rows.map((r) => (
            <li key={r.label}>
              <a
                href={r.href}
                {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-3 rounded-xl border border-line bg-win p-3 text-sm transition hover:bg-cream"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-sec">
                  <r.icon className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block font-medium">{r.label}</span>
                  <span className="text-mute">{r.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <Empty icon={Mail}>Direct contact links are coming soon. Feel free to explore my Resume / CV in the meantime.</Empty>
      )}
    </div>
  );
}

function Resume() {
  const versions = cv.versions?.length ? cv.versions : cv.href ? [{ label: "Curriculum Vitae", lang: "EN", href: cv.href, filename: "CV-Gabriella.pdf" }] : [];
  const [idx, setIdx] = useState(0);
  const current = versions[idx];

  if (!current) {
    return (
      <div className="p-6 text-sm text-mute">
        The CV PDF hasn&rsquo;t been published yet. Check back soon.
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-cream/50 px-4 py-2.5">
        <div className="inline-flex rounded-lg border border-line bg-win p-0.5 text-xs">
          {versions.map((v, i) => (
            <button
              key={v.href}
              onClick={() => setIdx(i)}
              className={`rounded-md px-3 py-1 font-medium transition ${idx === i ? "bg-[#0A84FF] text-white shadow-sm" : "text-mute hover:text-ink"}`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Ext href={current.href} icon={ExternalLink}>
            Open PDF
          </Ext>
          <Ext href={current.href} icon={Download} download={current.filename} primary>
            Download ({current.lang})
          </Ext>
        </div>
      </div>
      <div className="min-h-[380px] flex-1 bg-sec/40 p-3">
        <iframe
          key={current.href}
          src={`${current.href}#toolbar=0&navpanes=0`}
          title={`CV Preview (${current.label})`}
          className="h-full min-h-[360px] w-full rounded-lg border border-line bg-white shadow-sm"
        />
      </div>
    </div>
  );
}

type TermLine = { cmd?: string; out: string[] };

function TerminalApp({ onOpen }: AppProps) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TermLine[]>([
    {
      out: [
        "Last login: " + new Date().toDateString() + " on ttys001",
        "Welcome to Gabriella's MacBook Pro. Type 'help' to explore.",
      ],
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    const lower = cmd.toLowerCase();
    if (!cmd) return;
    if (lower === "clear") {
      setLines([]);
      return;
    }
    let out: string[] = [];
    if (lower === "help") {
      out = [
        "Available commands:",
        "  whoami       - About Gabriella",
        "  skills       - Technical stack & interests",
        "  projects     - Featured projects",
        "  experience   - Work & organization history",
        "  education    - Academic background",
        "  contact      - Email, LinkedIn & GitHub",
        "  cv           - Open Resume / CV window",
        "  open <app>   - Open any app (about, projects, experience, education, contact, resume)",
        "  clear        - Clear terminal screen",
      ];
    } else if (lower === "whoami") {
      out = [`${profile.name} — ${profile.headline}`, `Location: Indonesia | Languages: ${profile.languages.join(", ")}`];
    } else if (lower === "skills") {
      out = [`Skills: ${education.skills.join(" · ")}`, `Interests: ${profile.interests.join(" · ")}`];
    } else if (lower === "projects") {
      out = projects.map((p) => `• ${p.name} (${p.period}) — ${p.summary}`);
    } else if (lower === "experience") {
      out = experience.map((e) => `• [${e.period}] ${e.role} @ ${e.org}`);
    } else if (lower === "education") {
      out = [`${education.degree} — ${education.school} (${education.period})`, `GPA: ${education.gpa}`, `Thesis: ${education.thesis}`];
    } else if (lower === "contact") {
      out = [
        contact.email ? `Email    : ${contact.email}` : "",
        contact.linkedin ? `LinkedIn : ${contact.linkedin}` : "",
        contact.github ? `GitHub   : ${contact.github}` : "",
      ].filter(Boolean);
    } else if (lower === "cv") {
      onOpen?.("resume");
      out = ["Opening Resume / CV (English & Indonesian PDFs)..."];
    } else if (lower.startsWith("open ")) {
      const target = lower.replace("open ", "").trim() as AppId;
      if (target in apps) {
        onOpen?.(target);
        out = [`Opening ${apps[target].title}...`];
      } else {
        out = [`zsh: app not found: ${target}. Try: ${Object.keys(apps).join(", ")}`];
      }
    } else {
      out = [`zsh: command not found: ${cmd}. Type 'help' for commands.`];
    }
    setLines((prev) => [...prev, { cmd, out }]);
  };

  return (
    <div
      className="flex h-full min-h-[340px] flex-col bg-[#1B1B1E] p-4 font-mono text-[13px] leading-relaxed text-[#E5E5EA]"
      onClick={() => document.getElementById("term-input")?.focus()}
    >
      <div className="flex-1 space-y-2 overflow-y-auto">
        {lines.map((l, i) => (
          <div key={i}>
            {l.cmd !== undefined && (
              <div>
                <span className="text-[#30D158]">gabriella@MacBook-Pro</span> <span className="text-[#64D2FF]">~ %</span> {l.cmd}
              </div>
            )}
            {l.out.map((line, j) => (
              <div key={j} className="whitespace-pre-wrap text-[#D1D1D6]">
                {line}
              </div>
            ))}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form
        className="mt-2 flex items-center gap-2 pt-1"
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
          setInput("");
        }}
      >
        <span className="shrink-0">
          <span className="text-[#30D158]">gabriella@MacBook-Pro</span> <span className="text-[#64D2FF]">~ %</span>
        </span>
        <input
          id="term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help'..."
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-[#F2F2F7] outline-none placeholder:text-[#636366]"
        />
      </form>
    </div>
  );
}

export const apps: Record<AppId, { title: string; icon: LucideIcon; View: React.ComponentType<AppProps> }> = {
  about: { title: "About Me", icon: User, View: About },
  projects: { title: "My Projects", icon: FolderOpen, View: Projects },
  experience: { title: "Experience", icon: Briefcase, View: Experience },
  education: { title: "Education", icon: GraduationCap, View: Education },
  contact: { title: "Contact Me", icon: Mail, View: Contact },
  terminal: { title: "Terminal", icon: TerminalIcon, View: TerminalApp },
  resume: { title: "Resume / CV", icon: FileText, View: Resume },
};
