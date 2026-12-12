"use client";

import { MoriCharacter } from "./MoriCharacter";

interface CelebrationModalProps {
  isOpen: boolean;
  completedTitle?: string;
  onClose: () => void;
}

export function CelebrationModal({
  isOpen,
  completedTitle,
  onClose,
}: CelebrationModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/30 px-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
    >
      <div className="flex w-full max-w-xs flex-col items-center rounded-3xl border border-outline-variant/60 bg-surface-container-lowest px-6 py-8 text-center">
        <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-secondary-container/50">
          <MoriCharacter mood="celebrate" size={76} />
        </div>

        <h2 id="celebration-title" className="text-lg font-semibold text-on-surface">
          오늘의 할 일을 마쳤어요
        </h2>

        {completedTitle && (
          <p className="mt-1.5 text-sm text-on-surface-variant">
            &ldquo;{completedTitle}&rdquo; 완료
          </p>
        )}

        <p className="mt-3 text-xs leading-relaxed text-outline">
          작은 걸음도 충분히 잘하고 있어요. 잠시 숨을 고르며 쉬어가도 좋아요.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-2xl bg-primary py-3 text-sm font-medium text-on-primary hover:bg-primary-container"
        >
          계속하기
        </button>
      </div>
    </div>
  );
}
