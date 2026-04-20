export default function Navbar() {
  return (
    <nav className="bg-slate-900 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💼</span>
          <span className="text-white font-bold text-xl tracking-tight">JobPortal</span>
        </div>
        <span className="text-slate-400 text-sm hidden sm:block">Find your dream role</span>
      </div>
    </nav>
  );
}
