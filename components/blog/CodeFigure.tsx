import "@/app/code-blocks.css";
import { isValidElement, type ComponentProps, type ReactElement } from "react";
import { CopyButton } from "./CopyButton";

export type CodeLabels = { copy: string; copied: string };

type PreProps = { "data-language"?: string };

/** Plain-text blocks in posts are tool output (test failures, logs): labelled "output", with diff lines marked (lib/mdx.ts). */
export const isToolOutput = (language: string) => language === "text" || language === "plaintext";

/**
 * rehype-pretty-code wraps every fenced block in `<figure data-rehype-pretty-code-figure>`.
 * Those figures get an editor-style header: window dots, the language and a copy button. Other figures pass through.
 */
export function codeFigure(labels: CodeLabels) {
  return function CodeFigure({ children, ...props }: ComponentProps<"figure">) {
    if (!("data-rehype-pretty-code-figure" in props)) return <figure {...props}>{children}</figure>;
    const pre = [children].flat().find((c): c is ReactElement<PreProps> => isValidElement(c));
    const language = pre?.props["data-language"] ?? "";
    return (
      <figure {...props} className="code-figure">
        <div className="code-head">
          <span className="code-dots" aria-hidden="true"><i /><i /><i /></span>
          <span>{isToolOutput(language) ? "output" : language}</span>
          <CopyButton labels={labels} />
        </div>
        {children}
      </figure>
    );
  };
}
