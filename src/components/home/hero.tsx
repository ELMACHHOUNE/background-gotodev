"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Github, Eye, Code2 } from "lucide-react";
import { APP_CONFIG } from "@/lib/constants";

interface HeroProps {
  activePattern?: string | null;
  setActivePattern?: (pattern: string | null) => void;
  theme: "light" | "dark";
  totalBackgrounds?: number;
  freePercentage?: number;
}

const handleBrowsePatternsClick = () => {
  document.getElementById("pattern-showcase")?.scrollIntoView({
    behavior: "smooth",
  });
};

export default function Hero({
  theme,
  totalBackgrounds,
  freePercentage,
}: HeroProps) {
  const isPatternDark = theme === "dark";
  const backgrounds = totalBackgrounds ?? 200;
  const freePct = freePercentage ?? 100;

  // animate stats from 0 to target values
  const [bgCount, setBgCount] = useState(0);
  const [freeCount, setFreeCount] = useState(0);

  useEffect(() => {
    let rafId: number;
    const duration = 1200; // ms
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      setBgCount(Math.floor(progress * backgrounds));
      setFreeCount(Math.floor(progress * freePct));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [backgrounds, freePct]);

  return (
    <section className="container mx-auto py-8 sm:py-12 md:py-16 lg:py-12 text-center relative overflow-hidden px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="mx-auto max-w-6xl relative z-10">
        {/* Badge */}
        <div className="mb-6 sm:mb-8 md:mb-10 flex justify-center">
          <a
            href={APP_CONFIG.REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
          >
            <Badge
              variant="secondary"
              className={`gap-2 py-2 px-3 sm:px-4 text-xs sm:text-sm rounded-full shadow-lg backdrop-blur-md transition-all duration-300 border ${
                isPatternDark
                  ? "bg-black/40 border-white/20 text-white hover:bg-black/50"
                  : "bg-white/80 border-gray-200/50 text-gray-900 hover:bg-white/90"
              }`}
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              <span className="font-medium">GoToTheme Open Source</span>
              <Github className="h-3 w-3" />
              <span className="hidden sm:inline-flex items-center">
                Star on GitHub
              </span>
              <ArrowRight className="h-3 w-3" />
            </Badge>
          </a>
        </div>

        {/* Main heading */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-1 sm:mb-3">
            <span
              className={`font-medium transition-colors duration-300 ${
                isPatternDark ? "text-white" : "text-gray-900 dark:text-gray-50"
              }`}
            >
              GoToDev
            </span>
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold tracking-tight">
            <span
              className={`bg-gradient-to-r bg-[200%_auto] bg-clip-text leading-tight text-transparent transition-all duration-300 ${
                isPatternDark
                  ? "from-emerald-200 via-teal-300 to-cyan-300"
                  : "from-emerald-700 via-teal-600 to-cyan-600 dark:from-emerald-200 dark:via-teal-300 dark:to-cyan-300"
              }`}
            >
              Open‑Source Backgrounds & Gradients
            </span>
          </h2>
        </div>

        {/* Description */}
        <p
          className={`text-base sm:text-lg mb-6 sm:mb-8 max-w-lg mx-auto leading-relaxed transition-colors duration-300 px-4 sm:px-0 ${
            isPatternDark ? "text-gray-200" : "text-gray-600 dark:text-gray-200"
          }`}
        >
          Free, open-source background patterns and gradients by GoToDev. Easily
          copy the code and drop it into your projects.
          <span className="block">Crafted with modern CSS and Tailwind</span>
        </p>

        {/* Feature highlights */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mb-10 sm:mb-14 max-w-4xl mx-auto px-4 sm:px-0">
          <div
            className={`flex items-center gap-3 p-3 sm:p-4 rounded-xl shadow-lg backdrop-blur-md transition-all duration-300 border w-full sm:w-auto ${
              isPatternDark
                ? "bg-black/30 border-white/10 hover:bg-black/40"
                : "bg-white/70 border-gray-200/30 hover:bg-white/80"
            }`}
          >
            <div
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isPatternDark ? "bg-emerald-500/20" : "bg-emerald-100"
              }`}
            >
              <Github
                className={`h-4 sm:h-5 w-4 sm:w-5 transition-colors duration-300 ${
                  isPatternDark ? "text-emerald-300" : "text-emerald-600"
                }`}
              />
            </div>
            <div className="text-left">
              <h3
                className={`font-semibold text-sm transition-colors duration-300 ${
                  isPatternDark ? "text-white" : "text-gray-900"
                }`}
              >
                Free & Open Source
              </h3>
              <p
                className={`text-xs transition-colors duration-300 ${
                  isPatternDark ? "text-gray-300" : "text-gray-600"
                }`}
              >
                MIT license — no attribution
              </p>
            </div>
          </div>
          <div
            className={`flex items-center gap-3 p-3 sm:p-4 rounded-xl shadow-lg backdrop-blur-md transition-all duration-300 border w-full sm:w-auto ${
              isPatternDark
                ? "bg-black/30 border-white/10 hover:bg-black/40"
                : "bg-white/70 border-gray-200/30 hover:bg-white/80"
            }`}
          >
            <div
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isPatternDark ? "bg-pink-500/20" : "bg-pink-100"
              }`}
            >
              <Eye
                className={`h-4 sm:h-5 w-4 sm:w-5 transition-colors duration-300 ${
                  isPatternDark ? "text-pink-300" : "text-pink-600"
                }`}
              />
            </div>
            <div className="text-left">
              <h3
                className={`font-semibold text-sm transition-colors duration-300 ${
                  isPatternDark ? "text-white" : "text-gray-900"
                }`}
              >
                Live Preview
              </h3>
              <p
                className={`text-xs transition-colors duration-300 ${
                  isPatternDark ? "text-gray-300" : "text-gray-600"
                }`}
              >
                See backgrounds in action
              </p>
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0">
          <Button
            size="lg"
            className={`cursor-pointer gap-2 px-4 sm:px-8 py-3 text-sm sm:text-base font-medium shadow-lg transition-all duration-300 flex-1 sm:flex-none ${
              isPatternDark
                ? "bg-slate-950 text-white hover:bg-slate-900"
                : "bg-white text-black hover:bg-gray-100"
            }`}
            onClick={handleBrowsePatternsClick}
          >
            <Code2 className="h-4 sm:h-5 w-4 sm:w-5" />
            Browse Backgrounds
          </Button>

          <a
            href={APP_CONFIG.GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              size="lg"
              className={`cursor-pointer gap-2 px-4 sm:px-8 py-3 text-sm sm:text-base font-medium shadow-lg transition-all duration-300 w-full sm:w-auto ${
                isPatternDark
                  ? "bg-transparent text-white border border-white/20 hover:bg-white/10"
                  : "bg-transparent text-gray-900 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              <Github className="h-4 sm:h-5 w-4 sm:w-5" />
              Follow on GitHub
            </Button>
          </a>
        </div>

        {/* Stats */}
        <div
          className={`flex items-center justify-center gap-6 sm:gap-8 md:gap-12 mt-6 pt-6 sm:pt-8 border-t transition-all duration-300 ${
            isPatternDark
              ? "border-white/20"
              : "border-gray-300 dark:border-gray-700"
          }`}
        >
          <div className="text-center">
            <div
              className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                isPatternDark ? "text-white" : ""
              }`}
            >
              {`${bgCount}+`}
            </div>
            <div
              className={`text-xs sm:text-sm transition-colors duration-300 ${
                isPatternDark ? "text-gray-300" : ""
              }`}
            >
              Backgrounds
            </div>
          </div>
          <div className="text-center">
            <div
              className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                isPatternDark ? "text-white" : ""
              }`}
            >
              {`${freeCount}%`}
            </div>
            <div
              className={`text-xs sm:text-sm transition-colors duration-300 ${
                isPatternDark ? "text-gray-300" : ""
              }`}
            >
              Free
            </div>
          </div>
          <div className="text-center">
            <div
              className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                isPatternDark ? "text-white" : ""
              }`}
            >
              MIT
            </div>
            <div
              className={`text-xs sm:text-sm transition-colors duration-300 ${
                isPatternDark ? "text-gray-300" : ""
              }`}
            >
              Open Source
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
