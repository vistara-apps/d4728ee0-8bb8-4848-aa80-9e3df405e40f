export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse space-y-4 w-full max-w-2xl px-6">
        <div className="h-12 bg-surface rounded-lg w-3/4"></div>
        <div className="h-8 bg-surface rounded-lg w-1/2"></div>
        <div className="space-y-3 mt-8">
          <div className="h-32 bg-surface rounded-lg"></div>
          <div className="h-32 bg-surface rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}
