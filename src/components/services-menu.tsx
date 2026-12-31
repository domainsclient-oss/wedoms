"use client";

/* eslint-disable @next/next/no-html-link-for-pages --
   Plain anchors on purpose: next/link ignores a second click on the same #section. */

import { ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";
import { serviceLinks } from "@/lib/site";

/** Desktop "Services" item. Opens on mouse hover, or with its arrow button by click, tap or keyboard. */
export function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="has-sub"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <a href="/#services" onClick={() => setOpen(false)}>
        Services
      </a>
      <button
        ref={toggle}
        type="button"
        className="sub-toggle"
        aria-label="Services list"
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          // A mouse has already opened it by hovering, so only keyboard and touch toggle.
          const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
          setOpen(mouse ? true : !open);
        }}
      >
        <ChevronDown aria-hidden="true" />
      </button>
      <div id={id} className="sub" hidden={!open}>
        <ul>
          {serviceLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
