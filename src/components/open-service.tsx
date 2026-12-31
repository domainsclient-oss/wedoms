"use client";

import { useEffect } from "react";

/** Opens the matching service row when a link such as /#saas-development is followed. */
export function OpenService() {
  useEffect(() => {
    const open = (hash: string) => {
      const row = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!(row instanceof HTMLDetailsElement)) return null;
      // Skip the opening animation, so the browser scrolls to the final position.
      const list = row.parentElement;
      list?.classList.add("jump");
      row.open = true;
      setTimeout(() => list?.classList.remove("jump"), 100);
      return row;
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a");
      if (link?.hash) open(link.hash);
    };
    open(location.hash)?.scrollIntoView({ behavior: "instant" });
    const onHash = () => open(location.hash);
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return null;
}
