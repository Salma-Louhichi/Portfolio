/**
 * WordPress runtime component registry.
 *
 * To embed a React component inside a .wordpress article, add a placeholder:
 *   <div data-component="ComponentName" data-props='{"key":"value"}'></div>
 *
 * Register new components in wpComponents below — they are matched by the
 * "data-component" attribute and rendered with data-props parsed as JSON.
 */
import parse, { HTMLReactParserOptions, Element } from "html-react-parser";
import { ImageSwiper } from "@components/wp/ImageSwiper";
import { ArchitectureFlow } from "@components/wp/architecture/ArchitectureFlow";
import { ArchitectureTabs } from "@components/wp/architecture/ArchitectureTabs";
import { ProjectIntro, ProjectFacts, KeyNumbers, FeatureGrid, Challenges, QualityBoard, Takeaways } from "@components/wp/CaseStudy";

// ─── Component registry ──────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const wpComponents: Record<string, React.ComponentType<any>> = {
  ImageSwiper,
  ArchitectureFlow,
  ArchitectureTabs,
  ProjectIntro,
  ProjectFacts,
  KeyNumbers,
  FeatureGrid,
  Challenges,
  QualityBoard,
  Takeaways,
};

// ─── Runtime renderer ────────────────────────────────────────────────────────
const options: HTMLReactParserOptions = {
  replace(domNode) {
    if (!(domNode instanceof Element)) return;
    const name = domNode.attribs["data-component"];
    if (!name) return;
    const Comp = wpComponents[name];
    if (!Comp) return;
    try {
      const props = JSON.parse(domNode.attribs["data-props"] || "{}");
      return <Comp {...props} />;
    } catch (e) {
      console.warn(`[wp/registry] Failed to parse props for "${name}"`, e);
    }
  },
};

export const renderWordpressContent = (html: string) => parse(html, options);
