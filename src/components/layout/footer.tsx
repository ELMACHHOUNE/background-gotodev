"use client";

import Link from "next/link";

interface FooterProps {
  theme: "light" | "dark";
}

export default function Footer({ theme }: FooterProps) {
  const isPatternDark = theme === "dark";

  return (
    <footer
      className={`w-full py-6 transition-colors duration-300 ${
        isPatternDark ? "text-white" : " dark:text-neutral-200"
      }`}
    >
      <div className="container mx-auto text-center">
        <div
          className={`mx-auto max-w-6xl border-t transition-colors duration-300 ${
            isPatternDark
              ? "border-white/20"
              : "border-gray-300 dark:border-gray-700"
          } pt-6`}
        >
          <div className="flex flex-col items-center gap-2">
            <span
              className={`text-sm font-semibold ${
                isPatternDark ? "text-white" : ""
              }`}
            >
              GoToDev
            </span>
            <p
              className={`text-sm opacity-80 transition-colors duration-300 ${
                isPatternDark ? "text-white" : ""
              }`}
            >
              Design systems and UI kits for modern apps.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="https://www.gotodev.ma/Contact"
                target="_blank"
                className={`text-sm transition-colors duration-300 ${
                  isPatternDark
                    ? "text-white/80 hover:text-white"
                    : "text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white"
                }`}
              >
                Support
              </Link>
              <Link
                href="https://wa.me/+212649455082"
                target="_blank"
                className={`text-sm transition-colors duration-300 ${
                  isPatternDark
                    ? "text-white/80 hover:text-white"
                    : "text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white"
                }`}
              >
                Contact
              </Link>
            </div>
            <p
              className={`mt-4 text-xs opacity-70 transition-colors duration-300 ${
                isPatternDark ? "text-white" : ""
              }`}
            >
              © {new Date().getFullYear()} GoToDev • All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
