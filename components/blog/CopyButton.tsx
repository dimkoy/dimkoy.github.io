"use client";

import { useState } from "react";
import type { CodeLabels } from "./CodeFigure";

/** Copies the code of the surrounding code figure (the text of its `pre`). */
export function CopyButton({ labels }: { labels: CodeLabels }) {
  const [copied, setCopied] = useState(false);

  async function copyButtonTapped(button: HTMLButtonElement) {
    const code = button.closest("figure")?.querySelector("pre")?.textContent;
    if (code == null) return;
    await navigator.clipboard.writeText(code.replace(/\n$/, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button type="button" className="code-copy" onClick={(e) => copyButtonTapped(e.currentTarget)} aria-live="polite">
      {copied ? labels.copied : labels.copy}
    </button>
  );
}
