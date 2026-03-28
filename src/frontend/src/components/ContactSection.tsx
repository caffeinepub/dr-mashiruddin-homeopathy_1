import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { SiWhatsapp } from "react-icons/si";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, white 0%, oklch(0.97 0.018 145) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4 tracking-wide uppercase">
            Get in Touch
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <p className="text-foreground/60 max-w-lg mx-auto text-base">
            Reach out to schedule an appointment or to ask any health-related
            questions.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Phone number prominent display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-4xl p-10 shadow-card border border-border text-center mb-8"
          >
            <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
            <p className="text-muted-foreground text-sm mb-2 font-medium tracking-wide uppercase">
              Call for Appointment
            </p>
            <a
              href="tel:+918145778292"
              className="font-serif text-4xl lg:text-5xl font-bold text-foreground hover:text-primary transition-colors block mb-8"
            >
              +91 81457 78292
            </a>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+918145778292"
                className="flex items-center gap-2.5 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full shadow-card hover:shadow-xl hover:scale-105 transition-all duration-300 w-full sm:w-auto justify-center"
                data-ocid="contact.button"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href="https://wa.me/918145778292"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-8 py-3.5 bg-[#25D366] text-white font-semibold rounded-full shadow-card hover:shadow-xl hover:scale-105 transition-all duration-300 w-full sm:w-auto justify-center"
                data-ocid="contact.button"
              >
                <SiWhatsapp className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Schedule summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {[
              {
                icon: MapPin,
                title: "Malda Clinic",
                line1: "K.J. Sanyal Road, Malda",
                line2: "Wed · Thu · Fri · Sat",
              },
              {
                icon: MapPin,
                title: "Dalkhola Clinic",
                line1: "Usman Market, Uttar Dinajpur",
                line2: "Mon · Tue",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="glass-card rounded-3xl p-6 shadow-soft border border-border"
              >
                <div className="flex items-center gap-3 mb-3">
                  <c.icon className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground text-sm">
                    {c.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{c.line1}</p>
                <p className="text-sm font-semibold text-primary">{c.line2}</p>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    10:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
