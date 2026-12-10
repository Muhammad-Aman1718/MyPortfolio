import { COPY, PAGE_META } from "@/constants/constant";
import { getPosts } from "@/lib/content/posts";
import { showDrafts } from "@/lib/content/files";
import { getPapers } from "@/lib/content/research";
import { pageMeta } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structuredData";
import { enter } from "@/utils/style";
import PostsBrowser from "@/components/content/PostsBrowser";
import JsonLd from "@/components/ui/JsonLd";

export const metadata = pageMeta(PAGE_META.posts);

export default function Posts() {
  const { posts } = COPY;

  return (
    <div className="container-site page-top pb-16">
      <JsonLd data={breadcrumbs([{ name: "Posts", path: "/posts" }])} />
      <header className="max-w-190">
        <p {...enter("rise")} className="eyebrow">
          {posts.eyebrow}
        </p>
        <h1 {...enter("blur", 100)} className="h-display mt-4 text-[44px] md:text-[68px]">
          {posts.title}
        </h1>
        <p {...enter("rise", 350)} className="mt-4 max-w-[60ch] text-muted">
          {posts.intro}
        </p>
      </header>

      <div {...enter("lift", 500)}>
        {/* Rendered in full on the server; in the browser ?tab= and ?tag= then restore its state */}
        <PostsBrowser posts={getPosts()} papers={getPapers()} draftPreview={showDrafts()} />
      </div>
    </div>
  );
}
