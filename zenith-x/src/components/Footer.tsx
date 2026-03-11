export default function Footer() {
  const footerLinks = {
    Collection: ["Zenith X", "Chronomaster", "Defy", "Pilot"],
    Company: ["Heritage", "Manufacture", "Sustainability", "Careers"],
    Support: ["Contact", "Boutiques", "Service", "FAQ"],
    Legal: ["Privacy", "Terms", "Cookies", "Accessibility"],
  };

  return (
    <footer className="relative border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 border border-[#c9a84c] flex items-center justify-center">
                <span className="text-[#c9a84c] text-xs font-bold">Z</span>
              </div>
              <span className="text-white/90 text-sm tracking-[0.2em] uppercase font-medium">
                Zenith<span className="text-[#c9a84c]"> X</span>
              </span>
            </div>
            <p className="text-white/30 text-xs leading-relaxed max-w-[200px]">
              Swiss watchmaking excellence since 1865. Le Locle, Switzerland.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/30 text-sm hover:text-white/60 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-white/20 text-xs">
            © 2026 Zenith X. All rights reserved.
          </p>

          {/* Credit */}
          <p className="text-white/30 text-xs tracking-wide">
            Built by{" "}
            <span className="text-[#c9a84c]/70 font-medium">Sushruth Samson</span>
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-6">
            {["Instagram", "Twitter", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-white/20 text-xs hover:text-[#c9a84c] transition-colors duration-300"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
