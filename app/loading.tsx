export default function Loading() {
  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid max-w-3xl gap-4">
        <div className="h-3 w-28 rounded-sm bg-muted" />
        <div className="h-12 w-full max-w-2xl rounded-sm bg-muted" />
        <div className="h-5 w-full max-w-xl rounded-sm bg-muted" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="h-56 rounded-md border border-border bg-card/60" />
        <div className="h-56 rounded-md border border-border bg-card/60" />
      </div>
    </main>
  );
}
