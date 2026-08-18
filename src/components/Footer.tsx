export default function Footer() {
  const links = {
    Product: [
      { name: 'Features', href: '#explainable-scoring' },
      { name: 'How It Works', href: '#role-intelligence' },
      { name: 'Security', href: '#security-trust' },
      { name: 'Interactive Demo', href: '#product-demo' },
    ],
    Company: [
      { name: 'About AcdyON', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#early-access-form' },
    ],
    Legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  }

  return (
    <footer className="border-t border-gray-800/80 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          {/* Brand Col */}
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center">
                <span className="text-gray-950 font-black text-xs">A</span>
              </div>
              <span className="font-extrabold text-base text-white tracking-tight">
                AcdyON <span className="text-gray-400 font-semibold">AI</span>
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Hire smarter. Ship faster. AI hiring intelligence based on demonstrated ability rather than keywords.
            </p>
          </div>

          {/* Nav Categories */}
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat} className="space-y-2.5">
              <h4 className="text-[11px] font-bold text-gray-300 uppercase tracking-widest">
                {cat}
              </h4>
              <ul className="space-y-1.5">
                {items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-xs text-gray-400 hover:text-white transition-colors"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© 2026 AcdyON Technologies. All rights reserved.</p>
          <p>Built with React & TypeScript · Grounded AI Hiring Intelligence</p>
        </div>
      </div>
    </footer>
  )
}
