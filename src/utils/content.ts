import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';

/**
 * Renders the markdown stored in `src/data/profile.ts` (project `content`
 * strings) to HTML.
 *
 * The old markdown loaders that eagerly globbed `content/**` markdown were
 * removed: every project page reads `profile.ts`, and the glob shipped the
 * archival markdown (including retired figures) inside the production bundle.
 */
const markdownPipeline = () =>
  unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeStringify);

export async function processMarkdown(content: string): Promise<string> {
  const result = await markdownPipeline().process(content);
  return String(result);
}

/**
 * Synchronous variant. Every plugin in the pipeline is synchronous, so a
 * project page can render its body in the first paint instead of swapping a
 * full-screen spinner for the page once a promise resolves (which caused the
 * layout shift and late LCP on project pages).
 */
export function processMarkdownSync(content: string): string {
  return String(markdownPipeline().processSync(content));
}
