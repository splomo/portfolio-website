import Link from "next/link";
import type { Post } from "@portfolio/types";

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  return (
    <article>
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 text-sm text-neutral-400 dark:text-neutral-500">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>&middot;</span>
            <span>{post.readingTime}</span>
          </div>
          <h2 className="font-semibold text-neutral-900 underline-offset-2 group-hover:underline dark:text-white">
            {post.title}
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {post.summary}
          </p>
          {post.tags && post.tags.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
