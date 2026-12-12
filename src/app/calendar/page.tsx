"use client";

import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";

type ViewMode = "week" | "month";

const WEEK_DAYS = [
  { day: "월", date: 7, count: 3, done: 3 },
  { day: "화", date: 8, count: 2, done: 2 },
  { day: "수", date: 9, count: 4, done: 3 },
  { day: "목", date: 10, count: 2, done: 1 },
  { day: "금", date: 11, count: 3, done: 2 },
  { day: "토", date: 12, count: 3, done: 1, isToday: true },
  { day: "일", date: 13, count: 1, done: 0 },
];

const SAMPLE_SCHEDULE = [
  { id: "s1", time: "09:30", title: "아침 물 한 잔 마시기", done: true },
  { id: "s2", time: "14:00", title: "책상 위 가볍게 정리하기", done: false },
  { id: "s3", time: "20:00", title: "읽고 있던 책 15분 읽기", done: false },
];

export default function CalendarPage() {
  const [mode, setMode] = useState<ViewMode>("week");
  const [selectedDate, setSelectedDate] = useState<number>(12);

  return (
    <>
      <header className="flex items-center justify-between px-5 pt-6 pb-4">
        <div>
          <p className="text-xs font-medium text-on-surface-variant">
            2026년 12월
          </p>
          <h1 className="mt-0.5 text-[22px] font-semibold tracking-tight text-on-surface">
            주간 · 월간 일정
          </h1>
        </div>

        <div className="flex rounded-full border border-outline-variant/70 bg-surface-container-low p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode("week")}
            className={`rounded-full px-3 py-1 transition-colors ${
              mode === "week"
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant"
            }`}
          >
            주간
          </button>
          <button
            type="button"
            onClick={() => setMode("month")}
            className={`rounded-full px-3 py-1 transition-colors ${
              mode === "month"
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant"
            }`}
          >
            월간
          </button>
        </div>
      </header>

      <main className="flex-1 px-5 pb-8">
        <section className="mb-6 rounded-3xl border border-outline-variant/60 bg-surface-container-lowest p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-on-surface">
              {mode === "week" ? "12월 둘째 주" : "2026년 12월"}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="이전"
                className="flex h-7 w-7 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
              >
                <ChevronLeftIcon size={18} />
              </button>
              <button
                type="button"
                aria-label="다음"
                className="flex h-7 w-7 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
              >
                <ChevronRightIcon size={18} />
              </button>
            </div>
          </div>

          {mode === "week" ? (
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {WEEK_DAYS.map((item) => {
                const isSelected = selectedDate === item.date;
                return (
                  <button
                    key={item.date}
                    type="button"
                    onClick={() => setSelectedDate(item.date)}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl py-2.5 transition-colors ${
                      isSelected
                        ? "bg-primary text-on-primary"
                        : "hover:bg-surface-container-low"
                    }`}
                  >
                    <span
                      className={`text-[11px] ${
                        isSelected ? "text-on-primary/80" : "text-outline"
                      }`}
                    >
                      {item.day}
                    </span>
                    <span className="font-mono text-sm font-semibold">
                      {item.date}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.done === item.count
                          ? isSelected
                            ? "bg-on-primary"
                            : "bg-primary"
                          : isSelected
                            ? "bg-on-primary/50"
                            : "bg-outline-variant"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-y-2 text-center">
              {["월", "화", "수", "목", "금", "토", "일"].map((d) => (
                <div key={d} className="pb-1 text-[11px] text-outline">
                  {d}
                </div>
              ))}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => {
                const isSelected = selectedDate === date;
                return (
                  <button
                    key={date}
                    type="button"
                    onClick={() => setSelectedDate(date)}
                    className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs transition-colors ${
                      isSelected
                        ? "bg-primary font-semibold text-on-primary"
                        : "text-on-surface hover:bg-surface-container-low"
                    }`}
                  >
                    {date}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section aria-label="선택한 날짜의 할 일">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-on-surface">
              12월 {selectedDate}일 일정
            </h2>
            <span className="font-mono text-xs text-outline">
              {SAMPLE_SCHEDULE.filter((s) => s.done).length}/{SAMPLE_SCHEDULE.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {SAMPLE_SCHEDULE.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-2xl border border-outline-variant/60 bg-surface-container-lowest px-4 py-3"
              >
                <span className="font-mono text-xs text-outline">
                  {item.time}
                </span>
                <span
                  className={`flex-1 text-sm ${
                    item.done ? "text-outline line-through" : "text-on-surface"
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.done ? "bg-primary" : "bg-outline-variant"
                  }`}
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </>
  );
}
