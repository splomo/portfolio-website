import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getRawPost } from "@/lib/mdx";
import Link from "next/link";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { frontmatter } = getRawPost(params.slug);
    return {
      title: frontmatter.title,
      description: frontmatter.summary,
    };
  } catch {
    return {};
  }
}

export default function PostPage({ params }: Props) {
  let post: ReturnType<typeof getRawPost>;

  try {
    post = getRawPost(params.slug);
  } catch {
    notFound();
  }

  const { frontmatter, source } = post;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href="/blog"
          className="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
        >
          &larr; Back to blog
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          {frontmatter.title}
        </h1>
        <div className="mt-2 flex items-center gap-3 text-sm text-neutral-400">
          <time dateTime={frontmatter.date}>
            {new Date(frontmatter.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          {frontmatter.tags && frontmatter.tags.length > 0 && (
            <>
              <span>&middot;</span>
              <div className="flex gap-2">
                {frontmatter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <article className="prose prose-neutral max-w-none dark:prose-invert">
        <MDXRemote source={source} />
      </article>
    </div>
  );
}
