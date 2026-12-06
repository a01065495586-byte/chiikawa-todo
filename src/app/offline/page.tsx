export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-pink-50 px-6 text-center">
      <h1 className="text-2xl font-bold text-gray-900">오프라인 상태입니다</h1>
      <p className="mt-3 text-sm text-gray-600">
        인터넷 연결이 끊어졌습니다. 연결을 확인한 뒤 다시 시도해 주세요.
      </p>
    </main>
  );
}
