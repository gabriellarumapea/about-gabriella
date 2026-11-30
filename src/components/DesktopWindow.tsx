"use client";
import { useRef } from "react";
import { Maximize2, Minus, X } from "lucide-react";

export type Win = { x: number; y: number; w?: number; h?: number; z: number; min: boolean; max: boolean; closing?: boolean };
type Props = {
  title: string;
  win: Win;
  active: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMin: () => void;
  onMax: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (w: number, h: number) => void;
  children: React.ReactNode;
};

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(v, hi));
const ic = "size-2 text-black/70 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100";
const dot = "grid size-3 place-items-center rounded-full ring-1 ring-black/10 transition-colors";

export default function DesktopWindow({ title, win, active, onFocus, onClose, onMin, onMax, onMove, onResize, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const grab = useRef<{ dx: number; dy: number } | null>(null);
  const res = useRef<{ sx: number; sy: number; sw: number; sh: number } | null>(null);

  const style: React.CSSProperties = win.max
    ? { left: 8, top: 36, right: 8, bottom: 92, zIndex: win.z }
    : {
        left: win.x,
        top: win.y,
        zIndex: win.z,
        width: win.w ? `min(${win.w}px, calc(100vw - 32px))` : "min(760px, calc(100vw - 32px))",
        height: win.h ? `min(${win.h}px, calc(100dvh - 148px))` : "min(520px, calc(100dvh - 148px))",
      };

  return (
    <section
      ref={ref}
      role="dialog"
      aria-label={title}
      inert={win.min}
      onPointerDown={onFocus}
      style={style}
      className={`win ${win.closing ? "win-out" : "win-in"} ${win.min ? "win-min" : ""} fixed flex flex-col overflow-hidden rounded-[20px] border border-line bg-win/95 ring-1 ring-inset ring-white/40 backdrop-blur-2xl dark:ring-white/10 ${
        active ? "shadow-[0_28px_75px_-14px_rgba(0,0,0,0.34)]" : "shadow-[0_12px_32px_-12px_rgba(0,0,0,0.18)]"
      }`}
    >
      <header
        className="flex h-11 shrink-0 cursor-grab touch-none select-none items-center border-b border-line/60 bg-win/75 px-4 backdrop-blur-xl active:cursor-grabbing"
        onPointerDown={(e) => {
          if (win.max || (e.target as HTMLElement).closest("button")) return;
          grab.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const g = grab.current;
          const r = ref.current?.getBoundingClientRect();
          if (g && r) onMove(clamp(e.clientX - g.dx, 0, window.innerWidth - r.width), clamp(e.clientY - g.dy, 28, window.innerHeight - r.height));
        }}
        onPointerUp={() => {
          grab.current = null;
        }}
        onDoubleClick={(e) => {
          if (!(e.target as HTMLElement).closest("button")) onMax();
        }}
      >
        <div className="group flex w-16 items-center gap-2">
          <button
            aria-label={`Close ${title}`}
            onClick={onClose}
            className={`${dot} ${active ? "bg-[#FF5F57]" : "bg-ink/15 group-hover:bg-[#FF5F57]"}`}
          >
            <X className={ic} strokeWidth={3} aria-hidden />
          </button>
          <button
            aria-label={`Minimize ${title}`}
            onClick={onMin}
            className={`${dot} ${active ? "bg-[#FEBC2E]" : "bg-ink/15 group-hover:bg-[#FEBC2E]"}`}
          >
            <Minus className={ic} strokeWidth={3} aria-hidden />
          </button>
          <button
            aria-label={win.max ? `Restore ${title}` : `Maximize ${title}`}
            onClick={onMax}
            className={`${dot} ${active ? "bg-[#28C840]" : "bg-ink/15 group-hover:bg-[#28C840]"}`}
          >
            <Maximize2 className={ic} strokeWidth={2.75} aria-hidden />
          </button>
        </div>
        <span className={`flex-1 truncate text-center text-[13px] font-semibold ${active ? "text-ink" : "text-mute"}`}>{title}</span>
        <span className="w-16" aria-hidden />
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      {!win.max && (
        <div
          aria-hidden
          className="absolute bottom-0 right-0 z-10 size-4 cursor-nwse-resize touch-none"
          onPointerDown={(e) => {
            e.stopPropagation();
            const r = ref.current?.getBoundingClientRect();
            if (!r) return;
            res.current = { sx: e.clientX, sy: e.clientY, sw: r.width, sh: r.height };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = res.current;
            if (!d) return;
            const nw = clamp(d.sw + (e.clientX - d.sx), 420, window.innerWidth - win.x - 8);
            const nh = clamp(d.sh + (e.clientY - d.sy), 320, window.innerHeight - win.y - 84);
            onResize(nw, nh);
          }}
          onPointerUp={() => {
            res.current = null;
          }}
        />
      )}
    </section>
  );
}
