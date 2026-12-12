"use client";

import { useState, type FormEvent } from "react";
import { AddTodoModal } from "@/components/AddTodoModal";
import { BottomNav } from "@/components/BottomNav";
import { CelebrationModal } from "@/components/CelebrationModal";
import {
  CheckIcon,
  CloseIcon,
  EditNoteIcon,
  PlusIcon,
} from "@/components/Icons";
import { MoriCharacter } from "@/components/MoriCharacter";

interface TodoItem {
  id: string;
  title: string;
  note?: string;
  tag?: string;
  completed: boolean;
}

const INITIAL_TODOS: TodoItem[] = [
  { id: "1", title: "아침 물 한 잔 마시기", tag: "건강", completed: true },
  { id: "2", title: "책상 위 가볍게 정리하기", tag: "집안일", completed: false },
  { id: "3", title: "읽고 있던 책 15분 읽기", tag: "공부", completed: false },
];

export default function HomePage() {
  const [todos, setTodos] = useState<TodoItem[]>(INITIAL_TODOS);
  const [quickInput, setQuickInput] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [celebratingTitle, setCelebratingTitle] = useState<string | null>(null);

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const pendingTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  const handleQuickAdd = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = quickInput.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: String(Date.now()), title: trimmed, tag: "오늘", completed: false },
      ...prev,
    ]);
    setQuickInput("");
  };

  const handleModalAdd = (title: string, note?: string, tag?: string) => {
    setTodos((prev) => [
      { id: String(Date.now()), title, note, tag, completed: false },
      ...prev,
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo;
        const nextCompleted = !todo.completed;
        if (nextCompleted) {
          setCelebratingTitle(todo.title);
        }
        return { ...todo, completed: nextCompleted };
      })
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <>
      <header className="flex items-center justify-between px-5 pt-6 pb-4">
        <div>
          <p className="text-xs font-medium text-on-surface-variant">
            오늘의 기록
          </p>
          <h1 className="mt-0.5 text-[22px] font-semibold tracking-tight text-on-surface">
            오늘의 할 일
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-full border border-outline-variant/70 bg-surface-container-low px-3 py-1 font-mono text-xs font-medium text-on-surface-variant">
            {completedCount}/{totalCount}
          </div>
        </div>
      </header>

      <main className="flex-1 px-5 pb-8">
        {/* Character greeting card */}
        <section className="mb-5 flex items-center gap-4 rounded-3xl border border-outline-variant/60 bg-surface-container-low px-4 py-3.5">
          <MoriCharacter
            mood={totalCount > 0 && completedCount === totalCount ? "celebrate" : "idle"}
            size={56}
            className="shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-medium text-on-surface">
              {totalCount === 0
                ? "오늘 첫 할 일을 적어볼까요?"
                : completedCount === totalCount
                  ? "오늘 할 일을 모두 마쳤어요."
                  : `남은 할 일이 ${pendingTodos.length}개 있어요.`}
            </p>
            <p className="mt-0.5 text-xs text-on-surface-variant">
              서두르지 않고 하나씩 차분하게 해봐요.
            </p>
          </div>
        </section>

        {/* Quick add bar */}
        <form onSubmit={handleQuickAdd} className="mb-6 flex items-center gap-2">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant">
              <EditNoteIcon size={18} />
            </span>
            <input
              type="text"
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              placeholder="할 일을 빠르게 입력..."
              className="w-full rounded-2xl border border-outline-variant/70 bg-surface-container-lowest py-3 pr-4 pl-10 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            aria-label="상세 할 일 추가"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-on-primary transition-colors hover:bg-primary-container"
          >
            <PlusIcon size={20} />
          </button>
        </form>

        {/* Pending list */}
        <section aria-label="진행 중인 할 일" className="space-y-2.5">
          {pendingTodos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-start gap-3 rounded-2xl border border-outline-variant/60 bg-surface-container-lowest px-4 py-3.5"
            >
              <button
                type="button"
                onClick={() => toggleTodo(todo.id)}
                aria-label={`${todo.title} 완료 표시`}
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-outline transition-colors hover:border-primary"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] leading-snug text-on-surface">
                  {todo.title}
                </p>
                {(todo.note || todo.tag) && (
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    {todo.tag && (
                      <span className="rounded-full bg-surface-container px-2.5 py-0.5 text-[11px] font-medium text-on-surface-variant">
                        {todo.tag}
                      </span>
                    )}
                    {todo.note && (
                      <span className="text-xs text-outline">{todo.note}</span>
                    )}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => deleteTodo(todo.id)}
                aria-label={`${todo.title} 삭제`}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-outline hover:bg-surface-container hover:text-on-surface"
              >
                <CloseIcon size={16} />
              </button>
            </div>
          ))}
        </section>

        {/* Completed list */}
        {completedTodos.length > 0 && (
          <section aria-label="완료한 할 일" className="mt-6">
            <h2 className="mb-2.5 text-xs font-medium text-on-surface-variant">
              완료됨 ({completedTodos.length})
            </h2>
            <div className="space-y-2">
              {completedTodos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center gap-3 rounded-2xl border border-outline-variant/40 bg-surface-container-low px-4 py-3"
                >
                  <button
                    type="button"
                    onClick={() => toggleTodo(todo.id)}
                    aria-label={`${todo.title} 완료 해제`}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary"
                  >
                    <CheckIcon size={12} />
                  </button>
                  <span className="min-w-0 flex-1 truncate text-sm text-outline line-through">
                    {todo.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteTodo(todo.id)}
                    aria-label={`${todo.title} 삭제`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-outline hover:bg-surface-container"
                  >
                    <CloseIcon size={16} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <BottomNav />

      <AddTodoModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleModalAdd}
      />

      <CelebrationModal
        isOpen={celebratingTitle !== null}
        completedTitle={celebratingTitle ?? undefined}
        onClose={() => setCelebratingTitle(null)}
      />
    </>
  );
}
