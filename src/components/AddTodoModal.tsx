"use client";

import { useState, type FormEvent } from "react";
import { CloseIcon } from "./Icons";

interface AddTodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, note?: string, tag?: string) => void;
}

const PRESET_TAGS = ["오늘", "집안일", "공부", "건강"];

export function AddTodoModal({ isOpen, onClose, onAdd }: AddTodoModalProps) {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [selectedTag, setSelectedTag] = useState("오늘");

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed, note.trim() || undefined, selectedTag);
    setTitle("");
    setNote("");
    setSelectedTag("오늘");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-on-surface/30 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-todo-title"
    >
      <div className="w-full max-w-md rounded-t-3xl border border-outline-variant/60 bg-surface-container-lowest p-6 sm:rounded-3xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="add-todo-title" className="text-lg font-semibold text-on-surface">
            새로운 할 일
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="todo-title-input" className="mb-1.5 block text-xs font-medium text-on-surface-variant">
              할 일
            </label>
            <input
              id="todo-title-input"
              type="text"
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 물 한 잔 마시기"
              className="w-full rounded-2xl border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="todo-note-input" className="mb-1.5 block text-xs font-medium text-on-surface-variant">
              메모 (선택)
            </label>
            <textarea
              id="todo-note-input"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="부담 없이 짧게 적어두세요"
              className="w-full resize-none rounded-2xl border border-outline-variant bg-surface-container-low px-4 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium text-on-surface-variant">
              분류
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_TAGS.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-secondary-container text-on-secondary-container"
                        : "border border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-2xl border border-outline-variant bg-surface py-3 text-sm font-medium text-on-surface-variant hover:bg-surface-container-low"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="flex-1 rounded-2xl bg-primary py-3 text-sm font-medium text-on-primary transition-opacity disabled:opacity-40"
            >
              추가하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
