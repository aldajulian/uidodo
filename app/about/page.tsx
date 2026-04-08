// import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-[550px] flex-1 flex-col gap-4 px-6 py-12 md:mt-12">
      <h1 className="font-bold" sr-only="About">About</h1>

      <p className="font-medium text-sm leading-5 text-zinc-700 dark:text-zinc-300">
        uidodo (stylized as UI Dodo, pronounced “widodo” in Indonesian) is a
        collection of interactive UI components built with JavaScript and styled
        using Tailwind CSS, designed for creating modern, responsive
        applications.
      </p>

      <p className="font-medium text-sm leading-5 text-zinc-700 dark:text-zinc-300">
        Provides reusable, composable elements that emphasize interaction,
        motion, and clean design, helping bridge the gap between design and
        development.
      </p>

      <p className="font-medium text-sm leading-5 text-zinc-700 dark:text-zinc-300">
        The name combines UI, Do, and Do, reflecting an iterative philosophy of
        continuously building and refining interfaces until they achieve
        clarity, usability, and visual balance.
      </p>

      {/* <Link
        href="/"
        className="mt-2 w-fit rounded-lg border border-zinc-300 px-4 py-2 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
      >
        Back to Home
      </Link> */}
    </main>
  );
}
