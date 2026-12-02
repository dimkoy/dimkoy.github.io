import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import type { Element } from "hast";
import type { ShikiTransformer } from "shiki";
import { codeFigure, isToolOutput, type CodeLabels } from "@/components/blog/CodeFigure";
import { mdxComponents } from "@/components/blog/mdx-components";

/** In plain-text blocks (tool output such as a failing test's state diff) lines starting with "+" / "−" become diff rows. */
const markDiffLines: ShikiTransformer = {
  name: "mark-diff-lines",
  line(node: Element, line: number) {
    if (!isToolOutput(this.options.lang)) return;
    const marker = /^\s*([+−])\s/.exec(this.source.split("\n")[line - 1] ?? "")?.[1];
    if (marker) node.properties["data-diff"] = marker === "+" ? "add" : "del";
  },
};

const prettyCode: PrettyCodeOptions = {
  // Code cards are dark in both site themes (app/code-blocks.css), so one theme: colours go inline on each token.
  theme: "github-dark",
  keepBackground: false,
  defaultLang: "plaintext",
  transformers: [markDiffLines],
};

export async function renderMdx(source: string, codeLabels: CodeLabels) {
  const { content } = await compileMDX({
    source,
    components: { ...mdxComponents, figure: codeFigure(codeLabels) },
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "append", properties: { className: ["anchor"], ariaHidden: true, tabIndex: -1 } }],
          [rehypePrettyCode, prettyCode],
        ],
      },
    },
  });
  return content;
}
