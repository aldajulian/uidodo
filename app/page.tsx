"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DynamicIsland from "@/app/components/DynamicIsland";
import MentariIcon from "@/app/components/MentariIcon";
import { BrightMascot } from "@/app/components/OpenAIMascot";

export default function Home() {
  // Drive the Dynamic Island: start collapsed (default), expand to show the
  // battery view for 2s, collapse back, then repeat — infinitely.
  const [islandShow, setIslandShow] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => setIslandShow((prev) => !prev), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="mx-auto flex w-full min-h-svh flex-1 flex-col">
      <header className="sticky top-0 w-full flex items-center justify-between px-4 py-2 h-15 z-10">
        <svg
          width="100"
          height="32"
          viewBox="0 0 186 66"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="3"
            y="3"
            width="180"
            height="60"
            rx="30"
            fill="white"
            stroke="black"
            strokeOpacity="0.15"
            strokeWidth="6"
          />
          <path
            d="M155.463 47.3522C151.944 47.3522 149.081 46.2818 146.872 44.1409C144.676 41.9999 143.578 39.2795 143.578 35.9795C143.578 32.6522 144.683 29.9249 146.892 27.7977C149.115 25.6568 151.972 24.5863 155.463 24.5863C158.953 24.5863 161.803 25.6636 164.013 27.8181C166.235 29.959 167.347 32.6795 167.347 35.9795C167.347 39.2659 166.242 41.9863 164.033 44.1409C161.838 46.2818 158.981 47.3522 155.463 47.3522ZM155.463 41.9727C157.085 41.9727 158.415 41.4136 159.451 40.2954C160.501 39.1772 161.026 37.7386 161.026 35.9795C161.026 34.2204 160.501 32.7818 159.451 31.6636C158.415 30.5454 157.085 29.9863 155.463 29.9863C153.826 29.9863 152.49 30.5454 151.453 31.6636C150.417 32.7818 149.899 34.2204 149.899 35.9795C149.899 37.7386 150.417 39.1772 151.453 40.2954C152.49 41.4136 153.826 41.9727 155.463 41.9727Z"
            fill="#EA4333"
          />
          <path
            d="M126.297 47.3522C123.392 47.3522 120.985 46.3227 119.076 44.2636C117.167 42.1909 116.212 39.4431 116.212 36.0204C116.212 32.625 117.181 29.8772 119.117 27.7772C121.053 25.6636 123.481 24.6068 126.399 24.6068C127.885 24.6068 129.215 24.9136 130.387 25.5272C131.56 26.1409 132.44 26.925 133.026 27.8795H133.19V16.9977H139.531V46.6363H133.353V43.1386L134.069 44.0181H133.19C132.562 45 131.642 45.8045 130.428 46.4318C129.215 47.0454 127.837 47.3522 126.297 47.3522ZM127.933 42.034C129.515 42.034 130.81 41.475 131.819 40.3568C132.828 39.2386 133.333 37.7863 133.333 36C133.333 34.2 132.822 32.7409 131.799 31.6227C130.776 30.5045 129.487 29.9454 127.933 29.9454C126.351 29.9454 125.049 30.5045 124.026 31.6227C123.017 32.7409 122.512 34.1931 122.512 35.9795C122.512 37.7659 123.017 39.225 124.026 40.3568C125.035 41.475 126.337 42.034 127.933 42.034Z"
            fill="#34AA52"
          />
          <path
            d="M101.729 47.3522C98.2112 47.3522 95.3476 46.2818 93.1385 44.1409C90.943 41.9999 89.8453 39.2795 89.8453 35.9795C89.8453 32.6522 90.9498 29.9249 93.1589 27.7977C95.3816 25.6568 98.2385 24.5863 101.729 24.5863C105.22 24.5863 108.07 25.6636 110.279 27.8181C112.502 29.959 113.613 32.6795 113.613 35.9795C113.613 39.2659 112.509 41.9863 110.3 44.1409C108.104 46.2818 105.248 47.3522 101.729 47.3522ZM101.729 41.9727C103.352 41.9727 104.682 41.4136 105.718 40.2954C106.768 39.1772 107.293 37.7386 107.293 35.9795C107.293 34.2204 106.768 32.7818 105.718 31.6636C104.682 30.5454 103.352 29.9863 101.729 29.9863C100.093 29.9863 98.7566 30.5454 97.7203 31.6636C96.6839 32.7818 96.1657 34.2204 96.1657 35.9795C96.1657 37.7386 96.6839 39.1772 97.7203 40.2954C98.7566 41.4136 100.093 41.9727 101.729 41.9727Z"
            fill="#4186F2"
          />
          <path
            d="M72.5633 47.3522C69.6588 47.3522 67.252 46.3227 65.3429 44.2636C63.4338 42.1909 62.4792 39.4431 62.4792 36.0204C62.4792 32.625 63.4474 29.8772 65.3838 27.7772C67.3202 25.6636 69.7474 24.6068 72.6656 24.6068C74.152 24.6068 75.4815 24.9136 76.6542 25.5272C77.827 26.1409 78.7065 26.925 79.2929 27.8795H79.4565V16.9977H85.7974V46.6363H79.6202V43.1386L80.3361 44.0181H79.4565C78.8292 45 77.9088 45.8045 76.6952 46.4318C75.4815 47.0454 74.1042 47.3522 72.5633 47.3522ZM74.1997 42.034C75.7815 42.034 77.077 41.475 78.0861 40.3568C79.0952 39.2386 79.5997 37.7863 79.5997 36C79.5997 34.2 79.0883 32.7409 78.0656 31.6227C77.0429 30.5045 75.7542 29.9454 74.1997 29.9454C72.6179 29.9454 71.3156 30.5045 70.2929 31.6227C69.2838 32.7409 68.7792 34.1931 68.7792 35.9795C68.7792 37.7659 69.2838 39.225 70.2929 40.3568C71.302 41.475 72.6042 42.034 74.1997 42.034Z"
            fill="#FBBE07"
          />
          <path
            d="M51.9086 46.6363V25.3022H58.3313V46.6363H51.9086ZM55.1404 21.9272C54.1313 21.9272 53.2654 21.5794 52.5426 20.884C51.8335 20.1749 51.479 19.3158 51.479 18.3067C51.479 17.284 51.8335 16.4317 52.5426 15.7499C53.2654 15.0681 54.1313 14.7272 55.1404 14.7272C56.1767 14.7272 57.0358 15.0681 57.7176 15.7499C58.4131 16.4317 58.7608 17.284 58.7608 18.3067C58.7608 19.3158 58.4131 20.1749 57.7176 20.884C57.0358 21.5794 56.1767 21.9272 55.1404 21.9272Z"
            fill="#EA4333"
          />
          <path
            d="M33.1886 47.3522C30.6795 47.3522 28.7295 46.6568 27.3386 45.2659C25.9613 43.8613 25.2726 41.8977 25.2726 39.375V25.3022H31.6954V38.1886C31.6954 39.6341 32.0226 40.7113 32.6772 41.4204C33.3454 42.1295 34.2863 42.4841 35.4999 42.4841C36.7681 42.4841 37.8249 42.0204 38.6704 41.0932C39.5158 40.1659 39.9386 39.0068 39.9386 37.6159V25.3022H46.3408V46.6363H40.3067V40.8477L43.2317 43.7727H40.1636C39.5499 44.7954 38.6295 45.6477 37.4022 46.3295C36.1886 47.0113 34.784 47.3522 33.1886 47.3522Z"
            fill="#4186F2"
          />
        </svg>
        <Link href="/about" className="px-2">
          About
        </Link>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 gap-4 px-4">
        <div className="relative item aspect-[0.88] bg-[#F4F3F1] rounded-xl">
          <div className="flex items-center justify-center aspect-square w-full origin-center max-sm:scale-[0.8]">
            <DynamicIsland show={islandShow} onShowChange={setIslandShow} />
          </div>
          <div className="info py-4 p-5 absolute bottom-0">
            <p>
              <span className="text-black/40">Interaction</span>
            </p>
            <p>Dynamic Island, Low Battery</p>
          </div>
        </div>
        <div className="relative item aspect-[0.88] bg-[#F4F3F1] rounded-xl">
          <div className="flex items-center justify-center aspect-square w-full">
            <MentariIcon />
          </div>
          <div className="info py-4 p-5 absolute bottom-0">
            <p>
              <span className="text-black/40">Design</span>
            </p>
            <p>Mentari Icon</p>
          </div>
        </div>
        <div className="relative item aspect-[0.88] bg-[#F4F3F1] rounded-xl">
          <div className="flex items-center justify-center aspect-square w-full">
            <BrightMascot magnetic follow width={140} />
          </div>
          <div className="info py-4 p-5 absolute bottom-0">
            <p>
              <span className="text-black/40">Interaction</span>
            </p>
            <p>Bright Mascot</p>
          </div>
        </div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
        <div className="item aspect-[0.88] bg-[#F4F3F1] rounded-xl"></div>
      </div>
    </main>
  );
}
