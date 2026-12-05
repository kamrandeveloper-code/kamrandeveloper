"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Premium cursor: a small solid dot that follows the pointer exactly plus a
 * thin ring that trails it smoothly. The ring grows over links/buttons and
 * shrinks on press. Solid color only (no gradients). Desktop mouse only:
 * touch devices, the admin area and text fields keep the normal cursor.
 */
const INTERACTIVE = "a, button, [role='button'], summary, label[for], select, input[type='file'], input[type='checkbox'], input[type='radio']";
const TEXT_FIELD = "input:not([type='file']):not([type='checkbox']):not([type='radio']), textarea, [contenteditable='true'], .ProseMirror";

export default function CustomCursor() {
  const pathname = usePathname();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const disabled = pathname?.startsWith("/admin");

  useEffect(() => {
    if (disabled) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    let hover = false, down = false, text = false, visible = false;

    const render = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${down ? 0.6 : hover ? 0.4 : 1})`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${down ? 0.8 : hover ? 1.9 : 1})`;
      raf = Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1 ? requestAnimationFrame(render) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(render); };
    const setVisible = (v: boolean) => {
      visible = v;
      const o = v && !text ? "1" : "0";
      d.style.opacity = o;
      r.style.opacity = o;
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (!visible) { rx = x; ry = y; setVisible(true); }
      kick();
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      text = !!t?.closest?.(TEXT_FIELD);
      hover = !text && !!t?.closest?.(INTERACTIVE);
      r.classList.toggle("is-hover", hover);
      root.classList.toggle("cursor-native", text);
      setVisible(visible);
      kick();
    };
    const onDown = () => { down = true; kick(); };
    const onUp = () => { down = false; kick(); };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    return () => {
      root.classList.remove("has-custom-cursor", "cursor-native");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [disabled]);

  if (disabled) return null;
  return (
    <>
      <div ref={ring} aria-hidden="true" className="cursor-ring" />
      <div ref={dot} aria-hidden="true" className="cursor-dot" />
    </>
  );
}
