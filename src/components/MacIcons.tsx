"use client";
import { useId } from "react";
import type { AppId } from "@/data/content";

/**
 * Multi-layered macOS-style squircle SVG artwork for each portfolio app.
 * Uses unique per-instance IDs so gradients never collide across Desktop, Dock, and Spotlight.
 */
export function MacAppIcon({ id, className = "size-12" }: { id: AppId; className?: string }) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-[0_6px_12px_rgba(0,0,0,0.22)]`} aria-hidden>
      <defs>
        <clipPath id={`${uid}-clip`}>
          <rect x="2" y="2" width="60" height="60" rx="14.5" />
        </clipPath>
        <linearGradient id={`${uid}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${uid}-clip)`}>
        {id === "about" && (
          <>
            <defs>
              <linearGradient id={`${uid}-f1`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60B8FF" />
                <stop offset="100%" stopColor="#1A75F5" />
              </linearGradient>
              <linearGradient id={`${uid}-f2`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FAFCFF" />
                <stop offset="100%" stopColor="#DAE5F2" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" fill={`url(#${uid}-f1)`} />
            <path d="M35 2 H62 V62 H30 C33 48, 34 38, 28 33 C33 24, 34 12, 35 2 Z" fill={`url(#${uid}-f2)`} />
            <path d="M35 2 C34 12, 33 24, 28 33 C34 38, 33 48, 30 62" fill="none" stroke="rgba(15,23,42,0.16)" strokeWidth="1.5" />
            <rect x="19" y="20" width="3.2" height="7.5" rx="1.6" fill="#0F172A" opacity="0.82" />
            <rect x="42" y="20" width="3.2" height="7.5" rx="1.6" fill="#0F172A" opacity="0.82" />
            <path d="M17 40 C24 47.5, 40 47.5, 47 40" fill="none" stroke="#0F172A" strokeOpacity="0.78" strokeWidth="2.8" strokeLinecap="round" />
          </>
        )}

        {id === "projects" && (
          <>
            <defs>
              <linearGradient id={`${uid}-pbg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EFF6FF" />
                <stop offset="100%" stopColor="#DBEAFE" />
              </linearGradient>
              <linearGradient id={`${uid}-pback`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id={`${uid}-pfront`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#74C7FF" />
                <stop offset="100%" stopColor="#257AF4" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" fill={`url(#${uid}-pbg)`} />
            <path d="M10 17 C10 14.5 12 13 14.5 13 H25 L29 17.5 H49.5 C52 17.5 54 19.5 54 22 V47 C54 49.5 52 51.5 49.5 51.5 H14.5 C12 51.5 10 49.5 10 47 Z" fill={`url(#${uid}-pback)`} />
            <rect x="14" y="20" width="36" height="12" rx="2.5" fill="#FFFFFF" opacity="0.92" />
            <rect x="10" y="23" width="44" height="28.5" rx="5.5" fill={`url(#${uid}-pfront)`} />
            <path d="M10 26.5 H54" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <path d="M26 35 L21.5 39 L26 43 M38 35 L42.5 39 L38 43 M33.5 33.5 L30.5 44.5" fill="none" stroke="rgba(15,45,105,0.42)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {id === "experience" && (
          <>
            <defs>
              <linearGradient id={`${uid}-ntop`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FCD34D" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" fill="#FFFDF7" />
            <rect x="2" y="2" width="60" height="17" fill={`url(#${uid}-ntop)`} />
            <line x1="2" y1="19" x2="62" y2="19" stroke="#D97706" strokeOpacity="0.28" strokeWidth="1.2" />
            <line x1="12" y1="28.5" x2="52" y2="28.5" stroke="#E5E0D5" strokeWidth="1.4" />
            <line x1="12" y1="37" x2="52" y2="37" stroke="#E5E0D5" strokeWidth="1.4" />
            <line x1="12" y1="45.5" x2="52" y2="45.5" stroke="#E5E0D5" strokeWidth="1.4" />
            <line x1="12" y1="54" x2="38" y2="54" stroke="#E5E0D5" strokeWidth="1.4" />
            <circle cx="16.5" cy="28.5" r="2.2" fill="#F59E0B" />
            <circle cx="16.5" cy="37" r="2.2" fill="#F59E0B" />
            <circle cx="16.5" cy="45.5" r="2.2" fill="#F59E0B" />
            <rect x="22" y="26.8" width="24" height="3.2" rx="1.6" fill="#57534E" opacity="0.72" />
            <rect x="22" y="35.3" width="27" height="3.2" rx="1.6" fill="#57534E" opacity="0.56" />
            <rect x="22" y="43.8" width="20" height="3.2" rx="1.6" fill="#57534E" opacity="0.45" />
          </>
        )}

        {id === "education" && (
          <>
            <defs>
              <linearGradient id={`${uid}-ebg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" fill={`url(#${uid}-ebg)`} />
            <path d="M12 27 L32 17 L52 27 L32 37 Z" fill="#FFFFFF" />
            <path d="M20 32.5 V42.5 C20 45.8 25.5 48.5 32 48.5 C38.5 48.5 44 45.8 44 42.5 V32.5 L32 38.5 Z" fill="rgba(255,255,255,0.86)" />
            <line x1="48" y1="29" x2="48" y2="42.5" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="48" cy="44" r="2.5" fill="#FACC15" />
          </>
        )}

        {id === "contact" && (
          <>
            <defs>
              <linearGradient id={`${uid}-mbg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0369A1" />
              </linearGradient>
              <linearGradient id={`${uid}-menv`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E2E8F0" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" fill={`url(#${uid}-mbg)`} />
            <rect x="10" y="18" width="44" height="28" rx="4.5" fill={`url(#${uid}-menv)`} />
            <path d="M11.5 19.5 L32 35 L52.5 19.5" fill="none" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11.5 44.5 L24 33 M52.5 44.5 L40 33" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="49" cy="18" r="5" fill="#FF3B30" stroke="#FFFFFF" strokeWidth="1.5" />
          </>
        )}

        {id === "terminal" && (
          <>
            <defs>
              <linearGradient id={`${uid}-tframe`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E5E7EB" />
                <stop offset="100%" stopColor="#9CA3AF" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" fill={`url(#${uid}-tframe)`} />
            <rect x="6.5" y="6.5" width="51" height="51" rx="10" fill="#18181B" />
            <rect x="6.5" y="6.5" width="51" height="51" rx="10" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <path d="M16 21 L25 27.5 L16 34" fill="none" stroke="#4ADE80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="29" y1="34" x2="40" y2="34" stroke="#F4F4F5" strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}

        {id === "resume" && (
          <>
            <defs>
              <linearGradient id={`${uid}-rpage`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F1ECE2" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" fill="#EAE4D8" />
            <path d="M14 10 H41 L50 19 V54 H14 Z" fill={`url(#${uid}-rpage)`} stroke="rgba(52,50,47,0.14)" strokeWidth="1.2" />
            <path d="M41 10 V19 H50 Z" fill="#DED7C8" />
            <circle cx="23" cy="21" r="4" fill="#FB7185" opacity="0.85" />
            <rect x="30" y="18.5" width="14" height="2.4" rx="1.2" fill="#78716C" />
            <rect x="30" y="22.8" width="10" height="2" rx="1" fill="#A8A29E" />
            <rect x="19" y="30" width="26" height="2.2" rx="1.1" fill="#A8A29E" />
            <rect x="19" y="34.8" width="22" height="2.2" rx="1.1" fill="#A8A29E" />
            <rect x="17" y="41" width="30" height="9.5" rx="3" fill="#E11D48" />
            <text x="32" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontWeight="700" fontFamily="system-ui, sans-serif" letterSpacing="0.8">
              CV
            </text>
          </>
        )}

        <rect x="2" y="2" width="60" height="28" fill={`url(#${uid}-gloss)`} />
      </g>

      <rect x="2.6" y="2.6" width="58.8" height="58.8" rx="14" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
    </svg>
  );
}
