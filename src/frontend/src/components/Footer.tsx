import { Leaf } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Doctor", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our Clinics", href: "#clinics" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Book Appointment", href: "#appointment" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-serif font-bold text-white">
                  Dr. M. Mashiruddin
                </p>
                <p className="text-white/50 text-xs">
                  B.H.M.S. (Calcutta University)
                </p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4 max-w-xs">
              Classical homeopathic physician with 25+ years of experience.
              Treating over 450,000 patients across West Bengal with natural,
              safe, and effective homeopathic medicine.
            </p>
            <p className="text-white/50 text-sm font-semibold">
              +91 81457 78292
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-semibold text-white text-sm mb-4 uppercase tracking-wide">
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-white/60 hover:text-primary text-sm transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinics */}
          <div>
            <p className="font-semibold text-white text-sm mb-4 uppercase tracking-wide">
              Clinics
            </p>
            <div className="space-y-4">
              <div>
                <p className="text-white text-sm font-semibold mb-0.5">
                  Malda Clinic
                </p>
                <p className="text-white/50 text-xs leading-relaxed">
                  K.J. Sanyal Road, Malda-732101
                </p>
                <p className="text-primary text-xs mt-1">
                  Wed – Sat · 10AM–5PM
                </p>
              </div>
              <div>
                <p className="text-white text-sm font-semibold mb-0.5">
                  Dalkhola Clinic
                </p>
                <p className="text-white/50 text-xs leading-relaxed">
                  Usman Market, Uttar Dinajpur
                </p>
                <p className="text-primary text-xs mt-1">
                  Mon – Tue · 10AM–5PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {year} Dr. M. Mashiruddin. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
