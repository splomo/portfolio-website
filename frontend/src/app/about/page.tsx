import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "A bit about me — who I am and what I work on.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          About me
        </h1>
        <p className="mt-1 text-neutral-500 dark:text-neutral-400">
          The full story.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Hi, I&apos;m Samyukt — a software engineer interested in building
          products that sit at the intersection of technology and human
          performance.
        </p>
        <p>
          I spend most of my time writing code, reading, and thinking about
          health optimization. I track my recovery and training with a Whoop,
          and I&apos;m always experimenting with new approaches to sleep,
          exercise, and nutrition.
        </p>
        <p>
          On the engineering side, I enjoy working across the stack — from
          system design to polished UIs. TypeScript, Next.js, and Go are my
          current daily drivers.
        </p>
        <p>
          This site is where I collect my writing, projects, and health data.
          Feel free to reach out on any of the socials below.
        </p>
      </div>
    </div>
  );
}
