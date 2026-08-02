import { Instagram, Mail, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="ml-0 md:ml-56 border-t border-zinc-200 bg-white text-zinc-600 py-10 px-4 sm:px-8 relative z-20">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center space-y-6 text-center">
        {/* SOCIAL ICONS */}
        <div className="flex items-center justify-center gap-6 text-zinc-500">
          <a href="#" className="hover:text-violet-600 transition cursor-pointer" aria-label="YouTube">
            <Youtube size={22} />
          </a>
          <a href="#" className="hover:text-violet-600 transition cursor-pointer" aria-label="Instagram">
            <Instagram size={22} />
          </a>
          <a href="#" className="hover:text-violet-600 transition cursor-pointer" aria-label="Twitter">
            <Twitter size={22} />
          </a>
          <a href="#" className="hover:text-violet-600 transition cursor-pointer" aria-label="Email">
            <Mail size={22} />
          </a>
        </div>

        {/* COPYRIGHT & INFO */}
        <div className="text-xs sm:text-sm text-zinc-500 space-y-1">
          <p className="font-semibold text-zinc-800">EventFind • Event Discovery & Volunteer Marketplace</p>
          <p>© 2026 EventFind Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
