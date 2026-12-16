/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import "@/wp/css/common.css";
import "@/wp/css/style.image.css";
import "@/wp/css/style.block.css";
import "@/wp/css/style.navigation.css";
import "@/wp/css/style.twentytwentyfive.css";
import "@/wp/css/block-quote.css";
import { readFileSync } from "fs";
import path from "path";
import { Content } from "./content";
import { ProjectNotFound } from "./project-not-found";

interface PageProps {
  params: Promise<{ project: string }>;
}

export async function generateStaticParams() {
  try {
    const data = await (
      await fetch(`${process.env.WP_URL}/wp-json/wp/v2/posts`)
    ).json();
    return data.map((e: { slug: any }) => ({
      project: e.slug,
    }));
  } catch (error) {
    // when deployed to vercel
    return [
      { project: "roleminer" },
      { project: "patchproof" },
      { project: "proofline" },
      { project: "palmorrery" },
      { project: "talentyz" },
      { project: "mon-constat-digital" },
      { project: "alzcare" },
      { project: "igamez" },
    ];
  }
}

const getProject = async (params: any) => {
  let res;
  try {
    [res] = await (
      await fetch(
        `${process.env.WP_URL}/index.php?rest_route=/wp/v2/posts&slug=${
          (await params).project
        }`,
      )
    ).json();
  } catch (error) {
    console.log(
      "Wordpress server is not up, falling back to static files",
      error,
    );
    try {
      res = readFileSync(
        path.join(
          process.cwd(),
          "public/articles",
          `${(await params).project}.wordpress`,
        ),
        { encoding: "utf-8" },
      );
      res = {
        title: {
          rendered: res.split("\n").slice(0, 1),
        },
        content: {
          rendered: res
            .split("\n")
            .slice(1)
            .filter((e) => !e.match("wp:"))
            .join(""),
        },
      };
    } catch (error) {
      console.log("Project not found in static files also, an error", error);
    }
  }
  if (!res)
    throw new Error("No post found with slug " + (await params).project);
  return res;
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ project: string }>;
}) => {
  try {
    const project = await getProject(params);
    return {
      title: `${project.title.rendered} | Salma Louhichi`,
    };
  } catch (error: unknown) {
    return {
      title: `Not found | Salma Louhichi`,
    };
  }
};

// screenshots found in public/project-photos at build time (next.config.ts)
const photos = new Set((process.env.PROJECT_PHOTOS ?? "").split(","));

/** Drops screenshots that are not in public/ yet, and the whole gallery when none is:
 *  adding public/project-photos/<id>/<n>.webp is enough to make it appear */
const withExistingImages = (html: string) =>
  html.replace(/<div data-component="ImageSwiper" data-props='([^']*)'><\/div>/g, (block, json) => {
    const { images } = JSON.parse(json) as { images: { src: string }[] };
    const found = images.filter((i) => photos.has(i.src));
    if (found.length === images.length) return block;
    if (!found.length) return "";
    return `<div data-component="ImageSwiper" data-props='${JSON.stringify({ images: found })}'></div>`;
  });

/** The same article in every language that has one (English is always there) */
const readArticle = (id: string, lang: string) => {
  const file =
    lang === "en"
      ? path.join(process.cwd(), "public/articles", `${id}.wordpress`)
      : path.join(process.cwd(), "public/articles", lang, `${id}.wordpress`);
  try {
    const raw = readFileSync(file, { encoding: "utf-8" });
    return {
      title: raw.split("\n")[0],
      content: withExistingImages(
        raw
          .split("\n")
          .slice(1)
          .filter((e) => !e.match("wp:"))
          .join(""),
      ),
    };
  } catch {
    return null;
  }
};

const ProjectPage = async ({ params }: PageProps) => {
  try {
    const { project: id } = await params;
    const en = readArticle(id, "en");
    if (!en) {
      // not a static article: fall back to the WordPress source
      const post = await getProject(params);
      return <Content id={id as any} content={post.content.rendered} title={post.title.rendered} />;
    }
    const translations = Object.fromEntries(
      (["fr", "de", "ar"] as const)
        .map((l) => [l, readArticle(id, l)] as const)
        .filter(([, a]) => !!a),
    ) as Record<string, { title: string; content: string }>;
    return <Content id={id as any} content={en.content} title={en.title} translations={translations} />;
  } catch (error: any) {
    return <ProjectNotFound />;
  }
};

export default ProjectPage;
