import React from 'react';

export default function TopHeader({
  title,
  subtitle,
  searchQuery,
  setSearchQuery,
  onOpenMenu,
  onQuickAdd,
  onExport,
}) {
  return (
    <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 glass-card border-t-0 border-x-0 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMenu}
          className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
          aria-label="Open menu"
        >
          ☰
        </button>
        <div className="truncate">
          <h2 className="text-lg font-bold tracking-tight truncate">{title}</h2>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative hidden md:block w-56 lg:w-72">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
            🔍
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ძებნა კატეგორიით ან აღწერით..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition-all"
          />
        </div>

        {onExport && (
          <button
            onClick={onExport}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            title="CSV ექსპორტი"
          >
            <span>↓</span>
            <span className="hidden xl:inline">ექსპორტი</span>
          </button>
        )}

        <button
          onClick={onQuickAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-500/25 active:scale-[0.98] transition-all"
        >
          <span className="text-base leading-none">+</span>
          <span>ახალი ჩანაწერი</span>
        </button>
      </div>
    </header>
  );
}