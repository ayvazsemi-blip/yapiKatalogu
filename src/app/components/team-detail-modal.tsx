import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, MapPin, Video, Linkedin, Mail } from "lucide-react";
import { useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface TeamMember {
  name: string;
  title: string;
  image: string;
  linkedin: string;
  specialty: string;
  bio?: string;
  experience?: string;
  education?: string;
  events?: Array<{
    id: string;
    title: string;
    date: string;
    type: "physical" | "digital";
    image: string;
    role: string;
  }>;
}

interface TeamDetailModalProps {
  member?: TeamMember | null;
  expert?: TeamMember | null;
  onClose: () => void;
}

export function TeamDetailModal({ member, expert, onClose }: TeamDetailModalProps) {
  const selectedPerson = member || expert;
  
  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedPerson) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedPerson]);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!selectedPerson) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full hover:bg-gray-100 transition-colors shadow-lg"
          >
            <X className="w-5 h-5 text-gray-900" />
          </button>

          {/* Scrollable Content */}
          <div className="overflow-y-auto max-h-[90vh] custom-scrollbar">
            {/* Header Section with Image */}
            <div className="relative h-80 bg-gradient-to-br from-gray-100 to-gray-50">
              <div className="absolute inset-0 flex items-end p-10">
                <div className="flex items-end gap-8 w-full">
                  {/* Profile Image */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="relative"
                  >
                    <div className="w-48 h-48 rounded-3xl overflow-hidden bg-white shadow-2xl ring-4 ring-white">
                      <img
                        src={selectedPerson.image}
                        alt={selectedPerson.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Name and Title */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="flex-1 pb-4"
                  >
                    <h2 className="text-5xl font-semibold text-gray-900 mb-3 tracking-tight">
                      {selectedPerson.name}
                    </h2>
                    <p className="text-xl text-gray-600 mb-2">{selectedPerson.title}</p>
                    <div className="inline-flex items-center gap-2 bg-[#4e134c] text-white px-4 py-2 rounded-full text-sm font-medium">
                      {selectedPerson.specialty}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="px-10 py-8">
              {/* Bio Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mb-10"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Hakkında
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {selectedPerson.bio ||
                    `${selectedPerson.name}, ${selectedPerson.specialty} alanında uzmanlaşmış, sektörde yılların deneyimiyle öne çıkan profesyonellerimizden biridir. Dezinti Tasarım Danışmanlık ekibinde ${selectedPerson.title} olarak görev almakta ve projelere değerli katkılar sağlamaktadır.`}
                </p>

                {/* Experience & Education Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-2 text-lg">
                      Deneyim
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {selectedPerson.experience ||
                        "15+ yıl yapı sektöründe profesyonel deneyim"}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-2 text-lg">
                      Eğitim
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {selectedPerson.education || "İlgili alanda lisans ve yüksek lisans"}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Events Section - Only show if events exist AND it's an expert (not regular team member) */}
              {expert && selectedPerson.events && selectedPerson.events.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mb-10"
                >
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                    Katıldığı Etkinlikler
                  </h3>
                  <div className="space-y-4">
                    {selectedPerson.events.map((event) => (
                      <div
                        key={event.id}
                        className="group bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-[#4e134c] hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex items-start gap-6">
                          {/* Event Image */}
                          <div className="relative w-32 h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                            <img
                              src={event.image}
                              alt={event.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>

                          {/* Event Info */}
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#4e134c] text-white rounded-full text-sm font-medium">
                                {event.type === "physical" ? (
                                  <>
                                    <MapPin className="w-3.5 h-3.5" />
                                    Fiziksel
                                  </>
                                ) : (
                                  <>
                                    <Video className="w-3.5 h-3.5" />
                                    Dijital
                                  </>
                                )}
                              </span>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                                {event.role}
                              </span>
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-[#4e134c] transition-colors">
                              {event.title}
                            </h4>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span className="text-sm">
                                {new Date(event.date).toLocaleDateString("tr-TR", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Ask Expert Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mb-10"
              >
                <button
                  onClick={() => {
                    onClose();
                    setTimeout(() => {
                      const formSection = document.getElementById("ask-expert-form");
                      if (formSection) {
                        formSection.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }, 300);
                  }}
                  className="w-full bg-[#4e134c] text-white font-semibold py-5 px-8 rounded-xl hover:bg-[#3d0f3a] transition-all duration-300 flex items-center justify-center gap-3 group shadow-lg hover:shadow-xl"
                >
                  <Mail className="w-5 h-5" />
                  <span className="text-lg">Bu Uzmana Soru Sor</span>
                </button>
              </motion.div>

              {/* LinkedIn Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <a
                  href={selectedPerson.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#0077B5] text-white px-6 py-3 rounded-full hover:bg-[#005582] transition-all shadow-md hover:shadow-lg font-medium"
                >
                  <Linkedin className="w-5 h-5" />
                  LinkedIn Profilini Görüntüle
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}