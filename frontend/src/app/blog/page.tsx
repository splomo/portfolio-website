import type { Metadata } from "next";
import { getAllPosts } from "@/lib/mdx";
import PostCard from "@/components/blog/PostCard";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on software, health, and ideas.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Blog
        </h1>
        <p className="mt-1 text-neutral-500 dark:text-neutral-400">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>
      </div>

      <div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800">
        {posts.map((post) => (
          <div key={post.slug} className="py-6 first:pt-0 last:pb-0">
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
}
