// Shared container for the portals and the secondary demo views. The public
// pages (home, demo, pilot, funders, trust) sit outside this group so their
// colour fields can run edge to edge. Route groups do not change any URL.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {children}
    </main>
  );
}
