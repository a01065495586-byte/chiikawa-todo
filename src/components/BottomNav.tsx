"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarIcon, CheckCircleIcon } from "./Icons";

export function BottomNav() {
  const pathname = usePathname();
  const isToday = pathname === "/";
  const isCalendar = pathname.startsWith("/calendar");

  return (
    <nav
      aria-label="하단 내비게이션"
      className="sticky bottom-0 z-20 flex items-center justify-around border-t border-outline-variant/60 bg-surface-container-low/95 px-4 py-2.5 backdrop-blur-xs"
    >
      <Link
        href="/"
        className={`flex flex-col items-center gap-1 rounded-2xl px-6 py-1.5 text-xs font-medium transition-colors ${
          isToday
            ? "bg-secondary-container text-on-secondary-container"
            : "text-on-surface-variant hover:bg-surface-container"
        }`}
      >
        <CheckCircleIcon size={20} />
        <span>오늘</span>
      </Link>

      <Link
        href="/calendar"
        className={`flex flex-col items-center gap-1 rounded-2xl px-6 py-1.5 text-xs font-medium transition-colors ${
          isCalendar
            ? "bg-secondary-container text-on-secondary-container"
            : "text-on-surface-variant hover:bg-surface-container"
        }`}
      >
        <CalendarIcon size={20} />
        <span>일정</span>
      </Link>
    </nav>
  );
}
