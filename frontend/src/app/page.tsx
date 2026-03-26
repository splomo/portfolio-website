import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-16">
      {/* Hero */}
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
          Hey, I&apos;m Samyukt.
        </h1>
        <p className="max-w-xl text-lg text-neutral-600 dark:text-neutral-400">
          Software engineer building things I care about. I write about code,
          health, and whatever else is on my mind.
        </p>
        <div className="flex gap-4">
          <Link
            href="/about"
            className="inline-flex items-center rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            About me
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            See my work
          </Link>
        </div>
      </section>

      {/* Quick links */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            href: "/blog",
            title: "Blog",
            desc: "Writing on software, health, and ideas.",
          },
          {
            href: "/projects",
            title: "Projects",
            desc: "Things I've built.",
          },
          {
            href: "/health",
            title: "Health",
            desc: "My Whoop recovery & strain data.",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-xl border border-neutral-200 p-5 transition-shadow hover:shadow-md dark:border-neutral-800"
          >
            <h2 className="font-semibold text-neutral-900 dark:text-white">
              {item.title} &rarr;
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              {item.desc}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
