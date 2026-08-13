interface NavbarProps {
  onToggleSidebar?: () => void;
  onNewChat?: () => void;
  currentModel?: string;
  userInitial?: string;
}

function Navbar({
  onToggleSidebar,
  onNewChat,
  currentModel = 'GPT-4o',
  userInitial = 'U',
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 flex h-14 items-center border-b border-[#2f2f2f] bg-[#212121] px-3 text-white select-none">
      
      {/* LEFT */}
      <div className="flex flex-1 items-center gap-1">
        <button
          onClick={onToggleSidebar}
          className="rounded-lg p-2 text-[#b4b4b4] hover:bg-[#2f2f2f] hover:text-white transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>

        <details name="nav-menu" className="group relative">
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[15px] font-medium text-[#ececec] hover:bg-[#2f2f2f] transition-colors">
            <span>PromptX AI</span>
            <span className="text-xs text-[#676767] font-normal">{currentModel}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#676767" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-open:rotate-180"><polyline points="6 9 12 15 18 9"/></svg>
          </summary>

          <div className="absolute left-0 top-full mt-2 w-[280px] rounded-xl border border-[#3e3e3e] bg-[#2f2f2f] py-2 shadow-2xl z-50">
            <div className="px-3 py-1.5 text-[11px] font-semibold text-[#676767] uppercase tracking-wider">Model</div>
            
            {[
              { v: 'GPT-4o', d: 'Smartest and fastest', a: true },
              { v: 'GPT-4', d: 'Advanced reasoning', a: false },
              { v: 'GPT-3.5', d: 'Great for everyday tasks', a: false },
            ].map((m) => (
              <button key={m.v} className="flex w-full items-start gap-3 px-3 py-2.5 text-left hover:bg-[#424242] transition-colors">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={m.a ? '#10a37f' : '#8e8e8e'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${m.a ? 'text-white' : 'text-[#ececec]'}`}>{m.v}</span>
                    {m.a && <span className="text-[10px] font-medium text-[#10a37f] bg-[#10a37f]/10 px-1.5 py-0.5 rounded shrink-0">Active</span>}
                  </div>
                  <p className="text-xs text-[#8e8e8e] mt-0.5">{m.d}</p>
                </div>
              </button>
            ))}
          </div>
        </details>
      </div>

      {/* CENTER - perfectly centered and clickable */}
      <button
        onClick={onNewChat}
        className="hidden md:block text-sm font-medium text-[#8e8e8e] hover:text-white hover:bg-[#2f2f2f] rounded-lg px-3 py-1.5 transition-colors cursor-pointer"
      >
        New chat
      </button>

      {/* RIGHT */}
      <div className="flex flex-1 items-center justify-end gap-1">
        <button
          onClick={onNewChat}
          className="rounded-lg p-2 text-[#b4b4b4] hover:bg-[#2f2f2f] hover:text-white transition-colors md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>

        <button className="hidden md:flex items-center gap-2 rounded-lg border border-[#3e3e3e] px-3 py-1.5 text-sm text-[#ececec] hover:bg-[#2f2f2f] transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
          Share
        </button>

        <details name="nav-menu" className="group relative ml-1">
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex h-8 w-8 items-center justify-center rounded-full bg-[#10a37f] text-sm font-semibold text-white hover:bg-[#0d8c6d] transition-colors">
            {userInitial}
          </summary>

          <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-[#3e3e3e] bg-[#2f2f2f] py-2 shadow-2xl z-50">
            <div className="px-4 py-3 border-b border-[#3e3e3e]">
              <p className="text-sm font-medium text-white truncate">user@example.com</p>
              <p className="text-xs text-[#8e8e8e] mt-0.5">Free plan</p>
            </div>

            <button className="flex w-full items-center gap-3 px-4 py-2 text-sm text-[#ececec] hover:bg-[#424242] transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              My GPTs
            </button>
            <button className="flex w-full items-center gap-3 px-4 py-2 text-sm text-[#ececec] hover:bg-[#424242] transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              Settings
            </button>
            <button className="flex w-full items-center gap-3 px-4 py-2 text-sm text-[#ececec] hover:bg-[#424242] transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              Help & FAQ
            </button>

            <div className="my-1 border-t border-[#3e3e3e]" />

            <button className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-400 hover:bg-[#424242] transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              Log out
            </button>
          </div>
        </details>
      </div>
    </nav>
  );
}

export default Navbar;