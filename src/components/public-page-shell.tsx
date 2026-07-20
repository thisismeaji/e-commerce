export function PublicPageShell({ title }: { title: string }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold">{title}</h1>
      </main>
    </div>
  );
}
