interface HeroProps {
  onSend?: (text: string) => void;
}

function Hero({ onSend }: HeroProps) {
  const handleSubmit = (e: any) => {
    e.preventDefault();
    const textarea = e.currentTarget.querySelector('textarea') as HTMLTextAreaElement;
    if (onSend && textarea?.value.trim()) {
      onSend(textarea.value.trim());
      textarea.value = '';
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center bg-[#212121] px-4 py-12">
      <div className="w-full max-w-3xl">
        <h1 className="mb-10 text-center text-4xl font-semibold text-white md:text-5xl">
          Hello, How can i help?
        </h1>

        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex flex-col rounded-[28px] border border-[#3e3e3e] bg-[#2f2f2f] p-4 shadow-xl transition-colors focus-within:border-[#8e8e8e]">
            <textarea
              name="message"
              rows={1}
              placeholder="Ask PropmtX AI..."
              className="w-full resize-none bg-transparent text-[15px] leading-relaxed text-white placeholder-[#8e8e8e] outline-none"
            />
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button type="button" className="rounded-lg p-2 text-[#8e8e8e] hover:bg-[#424242] transition-colors" title="Attach file">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                </button>
                <button type="button" className="rounded-lg p-2 text-[#8e8e8e] hover:bg-[#424242] transition-colors" title="Search">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </button>
                <button type="button" className="rounded-lg p-2 text-[#8e8e8e] hover:bg-[#424242] transition-colors" title="Reason">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                </button>
              </div>
              <button
                type="submit"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#212121] hover:bg-gray-200 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </button>
            </div>
          </div>
        </form>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            {
              title: 'Create an image',
              desc: 'of a futuristic city at sunset',
              icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>
            },
            {
              title: 'Analyze data',
              desc: 'from a spreadsheet',
              icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>
            },
            {
              title: 'Help me write',
              desc: 'a professional email',
              icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            },
            {
              title: 'Code',
              desc: 'a React component',
              icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              className="flex items-start gap-3 rounded-xl border border-[#3e3e3e] bg-[#2f2f2f] p-4 text-left hover:bg-[#424242] transition-colors"
            >
              <span className="mt-0.5 text-[#8e8e8e]">{card.icon}</span>
              <div>
                <p className="text-sm font-medium text-[#ececec]">{card.title}</p>
                <p className="text-xs text-[#8e8e8e] mt-0.5">{card.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#5f5f5f]">
          PromptX AI can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}

export default Hero;