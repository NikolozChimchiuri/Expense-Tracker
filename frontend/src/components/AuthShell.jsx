export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen w-full bg-[#090b14] text-white grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden">
      {/* ფონური რბილი ნათება (Ambient Glow) */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />

      {/* მარცხენა ვიზუალური პანელი (ჩანს დიდ ეკრანებზე) */}
      <div className="hidden lg:flex flex-col justify-between p-12 border-r border-white/5 bg-gradient-to-br from-[#0f1324] via-[#0b0e1a] to-[#090b14] relative z-10">
        {/* ლოგო */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-600/30">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">
            Expense<span className="text-violet-400">Tracker</span>
          </span>
        </div>

        {/* ცენტრალური ვიზუალური ბარათი და ტექსტი */}
        <div className="my-auto py-8 max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300 mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            სმარტ ფინანსური ასისტენტი
          </span>

          <h2 className="text-4xl font-bold leading-tight mb-4">
            მართე შენი ფინანსები <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">მშვიდად და მარტივად</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            აკონტროლე ყოველდღიური ხარჯები, დააყენე ბიუჯეტის ლიმიტები და დააგროვე თანხა შენი მიზნებისთვის ერთ სივრცეში.
          </p>

          {/* მინისებრი (Glassmorphism) ბარათის პრევიუ */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5 shadow-2xl mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-gray-400">თვის ბალანსი</p>
                <p className="text-2xl font-bold tracking-tight mt-0.5">₾ 4,280.50</p>
              </div>
              <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-400">
                +14.2%
              </span>
            </div>

            {/* მინი გრაფიკი (ბარები) */}
            <div className="flex items-end gap-2 h-16 mb-4">
              {[35, 55, 42, 70, 60, 88, 75].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-md transition-all ${
                    i === 5
                      ? "bg-gradient-to-t from-violet-600 to-indigo-400"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-gray-400">შემოსავალი:</span>
                <span className="font-semibold text-white">₾ 6,100</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span className="text-gray-400">ხარჯი:</span>
                <span className="font-semibold text-white">₾ 1,819</span>
              </div>
            </div>
          </div>

          {/* უპირატესობები */}
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">✓</span>
              ავტომატური კატეგორიები და დეტალური ანალიტიკა
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">✓</span>
              ბიუჯეტის კონტროლი და დანაზოგის მიზნები
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">✓</span>
              დაცული და სწრაფი წვდომა ნებისმიერი მოწყობილობიდან
            </li>
          </ul>
        </div>

        {/* ქვედა უსაფრთხოების ნიშანი */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>თქვენი ფინანსური მონაცემები სრულად დაშიფრულია</span>
        </div>
      </div>

      {/* მარჯვენა მხარე: ფორმა */}
      <div className="flex items-center justify-center p-6 sm:p-10 relative z-10">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#121629]/80 backdrop-blur-xl p-8 shadow-2xl">
          {/* მობილურზე ლოგო */}
          <div className="lg:hidden text-center mb-6">
            <span className="text-2xl font-bold">
              Expense<span className="text-violet-400">Tracker</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1">{title}</h1>
          <p className="text-sm text-gray-400 mb-6">{subtitle}</p>

          {children}

          {footer && <div className="mt-6 text-center text-sm text-gray-400">{footer}</div>}
        </div>
      </div>
    </div>
  );
}