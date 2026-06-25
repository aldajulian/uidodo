"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DynamicIsland from "@/app/components/DynamicIsland";
import MentariIcon from "@/app/components/MentariIcon";
import { BrightMascot } from "@/app/components/OpenAIMascot";
import Switch from "@/app/components/Switch";
import UIdodo from "@/app/components/UIdodo.jsx";

export default function Home() {
  // Drive the Dynamic Island: start collapsed (default), expand to show the
  // battery view for 2s, collapse back, then repeat — infinitely.
  const [islandShow, setIslandShow] = useState(false);
  useEffect(() => {
    setTimeout(() => setIslandShow((prev) => !prev), 2000);
    // return () => clearInterval(interval);
  }, []);

  return (
    <main className="mx-auto flex w-full min-h-svh flex-1 flex-col">
      <header className="sticky top-0 w-full flex items-center justify-between px-4 py-2 h-15 z-10">
        <UIdodo border size={100} />
        <Link href="/about" className="px-2">
          About
        </Link>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 gap-4 px-4">
        <div className="relative item aspect-[0.88] select-none bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl">
          <div className="flex items-center justify-center aspect-square w-full origin-center max-sm:scale-[0.8]">
            <UIdodo size={280} />
          </div>
          <div className="info py-4 p-5 absolute bottom-0">
            <p>
              <span className="dark:text-white/50 text-black/40">Motion</span>
            </p>
            <p className="dark:text-white/90 text-black/90">UI Dodo Logo</p>
          </div>
        </div>
        <div className="relative item aspect-[0.88] select-none bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl">
          <div className="flex items-center justify-center aspect-square w-full origin-center max-sm:scale-[0.8]">
            <DynamicIsland show={islandShow} onShowChange={setIslandShow} />
          </div>
          <div className="info py-4 p-5 absolute bottom-0">
            <p>
              <span className="dark:text-white/50 text-black/40">
                Interaction
              </span>
            </p>
            <p className="dark:text-white/90 text-black/90">
              Dynamic Island, Low Battery
            </p>
          </div>
        </div>
        <div className="relative item aspect-[0.88] select-none bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl">
          <div className="flex items-center justify-center aspect-square w-full">
            <MentariIcon />
          </div>
          <div className="info py-4 p-5 absolute bottom-0">
            <p>
              <span className="dark:text-white/50 text-black/40">Design</span>
            </p>
            <p className="dark:text-white/90 text-black/90">Mentari Icon</p>
          </div>
        </div>
        <div className="relative item aspect-[0.88] select-none bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl">
          <div className="flex items-center justify-center aspect-square w-full">
            <BrightMascot magnetic follow width={100} />
          </div>
          <div className="info py-4 p-5 absolute bottom-0">
            <p>
              <span className="dark:text-white/50 text-black/40">
                Interaction
              </span>
            </p>
            <p className="dark:text-white/90 text-black/90">Bright Mascot</p>
          </div>
        </div>
        <div className="relative item aspect-[0.88] select-none bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl">
          <div className="flex flex-col items-center justify-center gap-5 aspect-square w-full">
            <Switch defaultChecked={true} />
          </div>
          <div className="info py-4 p-5 absolute bottom-0">
            <p>
              <span className="dark:text-white/50 text-black/40">
                Interaction
              </span>
            </p>
            <p className="dark:text-white/90 text-black/90">Switch</p>
          </div>
        </div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] dark:bg-neutral-900 rounded-xl"></div>
      </div>
    </main>
  );
}
