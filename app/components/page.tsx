import Link from "next/link";

export default function ComponentsPage() {
  return (
    <main className="mx-auto flex w-full max-w-[550px] flex-1 flex-col gap-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">Components</h1>
      <p className="text-zinc-600 dark:text-zinc-300">
        Browse interactive, reusable building blocks from UI Dodo.
      </p>

      <div className="rounded-lg border border-zinc-300 p-4 dark:border-zinc-700">
        Coming soon: buttons, cards, modals, and motion-driven examples.
      </div>

      <Link
        href="/"
        className="w-fit rounded-lg border border-zinc-300 px-4 py-2 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
      >
        Back to Home
      </Link>
    </main>
  );
}
