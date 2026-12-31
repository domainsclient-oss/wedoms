"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <button
        type="button"
        className="copy"
        aria-label="Copy email address"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            // Clipboard blocked: the address beside this button is still a link.
          }
        }}
      >
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
      <span role="status" className="copy-note">
        {copied && "Copied"}
      </span>
    </>
  );
}
