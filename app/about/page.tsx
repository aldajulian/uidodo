import Link from "next/link";

export default function About() {
  return (
    <main className="mx-auto flex w-full max-w-[550px] h-svh items-center justify-center flex-1 flex-col gap-6 px-6 py-12">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col md:items-end md:flex-row gap-3 md:gap-6">
          <h1 className="flex gap-2 items-center font-semibold">
            <span className="text-5xl text-blue-500">UI</span>
            <span className="flex text-lg font-bold flex-col">
              <span className="leading-5 text-green-600 dark:text-zinc-300">
                DO
              </span>
              <span className="leading-5 text-red-600 dark:text-zinc-300">
                DO
              </span>
            </span>
          </h1>
          <p className="font-medium text-zinc-600 dark:text-zinc-300">
            A collection of interactive UI to build beautifully designed modern
            apps powered by Tailwind CSS.
          </p>
        </div>

        <nav className="flex flex-col gap-6">
          <div className="aspect-video w-full rounded-2xl border bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"></div>
          <div className="flex p-1 my-4 pl-4 mx-auto md:mx-10 gap-10 rounded-full border border-zinc-300 dark:border-zinc-700 font-medium items-center justify-between text-nowrap">
            Explore the components
            <Link
              href="/components"
              className="rounded-full px-2.5 py-1 bg-blue-400 text-white text-center"
            >
              Components
            </Link>
          </div>

          <p className="text-xs text-[#989897] text-center max-w-[380px] mx-auto leading-5">
            uidodo (stylized as UI Dodo, pronounced “widodo” in Indonesian) is a
            collection of interactive UI components built with JavaScript and
            styled using Tailwind CSS, designed for creating modern, responsive
            applications.
            <Link href="/about" className="underline ml-1">
              Read more
            </Link>
          </p>
        </nav>
      </div>
    </main>
  );
}
