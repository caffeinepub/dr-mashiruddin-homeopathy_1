import { Leaf, Menu, MoreHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Clinics", href: "#clinics" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Appointment", href: "#appointment" },
  { label: "Contact", href: "#contact" },
];

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-soft border-b border-border"
            : "bg-white/70 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollTo("#home")}
              className="flex items-center gap-2.5 group"
              data-ocid="nav.link"
            >
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
                <Leaf className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="text-left">
                <p className="font-serif text-sm font-bold text-foreground leading-tight">
                  Dr. M. Mashiruddin
                </p>
                <p className="text-[10px] text-muted-foreground leading-tight">
                  B.H.M.S. · Classical Homeopathy
                </p>
              </div>
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.slice(0, 5).map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-med-50 rounded-lg transition-all duration-200"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setMoreOpen(!moreOpen)}
                className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-med-50 rounded-lg transition-all duration-200 flex items-center gap-1"
                data-ocid="nav.button"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#appointment")}
                className="ml-2 px-5 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-full shadow-soft hover:shadow-card hover:scale-105 transition-all duration-200"
                data-ocid="nav.primary_button"
              >
                Book Appointment
              </button>
            </nav>

            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-med-50 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="nav.toggle"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* More menu overlay */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-[4.5rem] right-8 z-50 glass-card rounded-2xl shadow-xl border border-border p-2 min-w-[160px]"
            data-ocid="nav.dropdown_menu"
          >
            {navLinks.slice(5).map((link, i) => (
              <motion.button
                key={link.label}
                type="button"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => {
                  setMoreOpen(false);
                  scrollTo(link.href);
                }}
                className="flex w-full items-center px-4 py-2.5 text-sm font-medium text-foreground hover:text-primary hover:bg-med-50 rounded-xl transition-all"
                data-ocid="nav.link"
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* More menu backdrop */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            onClick={() => setMoreOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-16 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-b border-border shadow-card overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => {
                    setMobileOpen(false);
                    scrollTo(link.href);
                  }}
                  className="w-full text-left px-4 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-med-50 rounded-xl transition-all"
                  data-ocid="nav.link"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
