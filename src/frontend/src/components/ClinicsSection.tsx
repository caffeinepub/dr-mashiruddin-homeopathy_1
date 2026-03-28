import { CalendarDays, Clock, MapPin, XCircle } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export default function ClinicsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="clinics"
      ref={ref}
      className="py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.97 0.018 145) 0%, white 100%)",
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
            Visit Us
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Clinics
          </h2>
          <p className="text-foreground/60 max-w-lg mx-auto text-base">
            Two convenient locations serving patients across northern West
            Bengal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Malda Clinic */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0 }}
            className="glass-card rounded-4xl shadow-card border border-border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="bg-gradient-to-r from-med-50 to-white px-8 py-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary shadow-soft" />
                <h3 className="font-serif text-xl font-bold text-foreground">
                  Malda Clinic
                </h3>
              </div>
            </div>
            <div className="px-8 py-7 space-y-5">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-foreground/80 leading-relaxed">
                  Digendra Apartment, 16/12, K.J. Sanyal Road,
                  <br />
                  Malda – 732101, West Bengal
                </p>
              </div>
              <div className="flex gap-3">
                <CalendarDays className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-2">
                    Consultation Days
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Wednesday", "Thursday", "Friday", "Saturday"].map(
                      (day) => (
                        <span
                          key={day}
                          className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full"
                        >
                          {day}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1">
                    Hours
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    10:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Dr.M.Mashiruddin"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="clinics.malda.button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-primary text-primary text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                >
                  <MapPin className="w-4 h-4" />
                  View on Map
                </a>
              </div>
            </div>
          </motion.div>

          {/* Dalkhola Clinic */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-card rounded-4xl shadow-card border border-border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="bg-gradient-to-r from-blue-50 to-white px-8 py-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-500 shadow-soft" />
                <h3 className="font-serif text-xl font-bold text-foreground">
                  Dalkhola Clinic
                </h3>
              </div>
            </div>
            <div className="px-8 py-7 space-y-5">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-foreground/80 leading-relaxed">
                  (Purnia More), Usman Market,
                  <br />
                  Uttar Dinajpur, West Bengal
                </p>
              </div>
              <div className="flex gap-3">
                <CalendarDays className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-2">
                    Consultation Days
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Monday", "Tuesday"].map((day) => (
                      <span
                        key={day}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1">
                    Hours
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    10:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-500 font-medium">
                  Closed on Sunday
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  disabled
                  data-ocid="clinics.dalkhola.button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-muted text-muted-foreground text-sm font-semibold cursor-not-allowed opacity-60"
                >
                  <MapPin className="w-4 h-4" />
                  Map Coming Soon
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
