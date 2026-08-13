function Feature({
  title = "Get better answers with GPT-4o",
  subtitle = "Our most advanced model with deep reasoning, advanced coding, and visual capabilities.",
}: FeatureProps) {
  return (
    <section className="bg-[#212121] px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-[#b4b4b4]">
            {subtitle}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Answer questions",
              desc: "Get instant, accurate answers on any topic with sources you can verify.",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              ),
            },
            {
              title: "Generate images",
              desc: "Create stunning visuals, illustrations, and artwork from simple text descriptions.",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              ),
            },
            {
              title: "Write & edit code",
              desc: "Debug, refactor, and write code in any programming language with expert precision.",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              ),
            },
            {
              title: "Analyze data",
              desc: "Upload spreadsheets and documents to extract insights, summaries, and trends.",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 3v18h18" />
                  <path d="M18 17V9" />
                  <path d="M13 17V5" />
                  <path d="M8 17v-3" />
                </svg>
              ),
            },
            {
              title: "Brainstorm ideas",
              desc: "Kickstart creative projects with fresh concepts, outlines, and strategic thinking.",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
                  <line x1="9" y1="21" x2="15" y2="21" />
                </svg>
              ),
            },
            {
              title: "Learn anything",
              desc: "Break down complex topics into simple explanations tailored to your level.",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              ),
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-[#3e3e3e] bg-[#2f2f2f] p-6 transition-colors hover:border-[#565656] hover:bg-[#3a3a3a]"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-[#424242] p-2.5 text-[#ececec] group-hover:bg-[#4f4f4f] transition-colors">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-base font-semibold text-[#ececec]">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#8e8e8e]">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface FeatureProps {
  title?: string;
  subtitle?: string;
}

export default Feature;