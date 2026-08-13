function Footer({
  companyName = 'PromptX AI',
}: FooterProps) {
  return (
    <footer className="border-t border-[#2f2f2f] bg-[#212121] px-6 py-12 text-[#b4b4b4]">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            {
              title: 'Product',
              links: ['ChatGPT', 'GPT-4o', 'GPT-4', 'API', 'Pricing'],
            },
            {
              title: 'Company',
              links: ['About', 'Careers', 'Blog', 'Brand'],
            },
            {
              title: 'Resources',
              links: ['Documentation', 'Help Center', 'Status', 'Terms of Use'],
            },
            {
              title: 'Legal',
              links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
            },
          ].map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold text-[#ececec]">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#8e8e8e] hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2f2f2f] pt-8 md:flex-row">
          <div className="flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-[#ececec]">
              <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
            </svg>
            <span className="text-sm font-medium text-[#ececec]">{companyName}</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-[#676767] hover:text-[#b4b4b4] transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs text-[#676767] hover:text-[#b4b4b4] transition-colors">
              Terms
            </a>
            <span className="text-xs text-[#676767]">
              &copy; {new Date().getFullYear()} {companyName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface FooterProps {
  companyName?: string;
}

export default Footer;