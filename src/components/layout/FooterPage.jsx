import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1c1c1c] text-[#fefefe]">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {/* Left: brand / copyright */}
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} Card Kingdom
          </p>

          {/* Center: contacts */}
          <div className="flex flex-col gap-1 text-sm sm:flex-row sm:items-center sm:gap-4 text-white/80">
            <a className="hover:text-white" href="mailto:cardkingdom@mail.com">
              cardkingdom@mail.com
            </a>
            <span className="hidden sm:inline text-white/30">•</span>
            <a className="hover:text-white" href="tel:+10453457788">
              045-345-7788
            </a>
            <span className="hidden md:inline text-white/30">•</span>
            <span className="hidden md:inline">
              Silicon Valley, Main st. 345 (CA)
            </span>
          </div>

          {/* Right: social */}
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded-lg p-1 transition hover:bg-white/10"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-lg p-1 transition hover:bg-white/10"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
