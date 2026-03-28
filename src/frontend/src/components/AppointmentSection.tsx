import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";

export default function AppointmentSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [clinic, setClinic] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const { actor } = useActor();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setLoading(true);
    setError("");
    try {
      await actor.createAppointment({
        name,
        phone,
        clinic,
        date,
        time,
        message,
      });
      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccess(false);
    setName("");
    setPhone("");
    setMessage("");
    setClinic("");
    setDate("");
    setTime("");
    setError("");
  };

  return (
    <section id="appointment" ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4 tracking-wide uppercase">
              Schedule a Visit
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Book an Appointment
            </h2>
            <p className="text-foreground/60 text-base">
              Fill in your details and we will confirm your appointment at the
              preferred clinic.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-card rounded-4xl p-8 lg:p-10 shadow-card border border-border"
          >
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <Label
                      htmlFor="appt-name"
                      className="text-sm font-semibold text-foreground"
                    >
                      Full Name <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="appt-name"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      autoComplete="name"
                      className="rounded-xl h-11 border-border"
                      data-ocid="appointment.name.input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="appt-phone"
                      className="text-sm font-semibold text-foreground"
                    >
                      Phone Number <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="appt-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      autoComplete="tel"
                      className="rounded-xl h-11 border-border"
                      data-ocid="appointment.phone.input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="appt-clinic"
                      className="text-sm font-semibold text-foreground"
                    >
                      Preferred Clinic <span className="text-red-400">*</span>
                    </Label>
                    <Select value={clinic} onValueChange={setClinic} required>
                      <SelectTrigger
                        id="appt-clinic"
                        className="rounded-xl h-11 border-border"
                        data-ocid="appointment.select"
                      >
                        <SelectValue placeholder="Choose a clinic location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="malda">
                          Malda Clinic (Wed–Sat)
                        </SelectItem>
                        <SelectItem value="dalkhola">
                          Dalkhola Clinic (Mon–Tue)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="appt-date"
                        className="text-sm font-semibold text-foreground"
                      >
                        Preferred Date <span className="text-red-400">*</span>
                      </Label>
                      <Input
                        id="appt-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="rounded-xl h-11 border-border"
                        data-ocid="appointment.date.input"
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="appt-time"
                        className="text-sm font-semibold text-foreground"
                      >
                        Preferred Time <span className="text-red-400">*</span>
                      </Label>
                      <Input
                        id="appt-time"
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                        className="rounded-xl h-11 border-border"
                        data-ocid="appointment.time.input"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="appt-message"
                      className="text-sm font-semibold text-foreground"
                    >
                      Message / Complaint
                    </Label>
                    <Textarea
                      id="appt-message"
                      placeholder="Briefly describe your health concern or reason for visit..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="rounded-xl border-border resize-none"
                      data-ocid="appointment.textarea"
                    />
                  </div>

                  {error && (
                    <p
                      className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3"
                      data-ocid="appointment.error_state"
                    >
                      {error}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={
                      loading || !name || !phone || !clinic || !date || !time
                    }
                    className="w-full h-12 rounded-full bg-primary hover:bg-med-700 text-primary-foreground font-semibold text-base shadow-card hover:shadow-xl transition-all duration-300"
                    data-ocid="appointment.submit_button"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        Booking...
                      </>
                    ) : (
                      "Book Appointment"
                    )}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
                  className="flex flex-col items-center text-center py-8"
                  data-ocid="appointment.success_state"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: 0.2,
                      type: "spring",
                      stiffness: 250,
                      damping: 15,
                    }}
                    className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </motion.div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                    Appointment Requested!
                  </h3>
                  <p className="text-foreground/70 text-base mb-2">
                    Thank you, <strong>{name}</strong>. We have received your
                    request.
                  </p>
                  <p className="text-muted-foreground text-sm mb-8">
                    Our team will contact you at <strong>{phone}</strong> to
                    confirm your appointment at the{" "}
                    <strong>
                      {clinic === "malda" ? "Malda Clinic" : "Dalkhola Clinic"}
                    </strong>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-sm text-primary font-semibold underline underline-offset-4 hover:text-med-700 transition-colors"
                  >
                    Book another appointment
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
