import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle, ArrowRight, ArrowLeft, Building, Users, Award, Briefcase, Target, ChevronDown } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    needs: [] as string[],
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // İhtiyaç - Hizmet Eşleştirme Tablosu
  const needServiceMapping = [
    {
      id: "membership",
      need: "Firmamız pazarlama konusunda yetkin. Birçok farklı ajansla çalışıyoruz. Sadece Yapı Kataloğu veritabanınızı değerli buluyor ve orada da ürün sayfalarımızın açılmasını talep ediyoruz.",
      service: "Üyelik"
    },
    {
      id: "social_media",
      need: "Sosyal medyamız çok zayıf, yönetemiyoruz. Yapı Sektörü Ajansı olarak sizden bu hizmeti istiyoruz.",
      service: "Sosyal Medya Hizmeti"
    },
    {
      id: "launch",
      need: "Bu yıl yeni bir ürünümüz çıktı. Bunu özellikle belirli bir dönem için (3 ay örneğin) öne çıkartmak istiyoruz. Ama bunu yaparken de yoğun ve sıkıştırılmış bir lansman çalışması gibi, bir çok farklı tanıtım enstrümanı ile ürünümüzün öne çıkmasını sağlamak istiyoruz.",
      service: "Yeni Ürün Lansman Paketi"
    },
    {
      id: "international",
      need: "Türkiye pazarıyla ilgilenmiyoruz. Uluslararası pazarda düzenli bilinirlik, tanınırlık ve ajans hizmeti istiyoruz.",
      service: "Uluslararası Reklam Paketi"
    },
    {
      id: "consulting",
      need: "Pazarlama ekibimiz yok / pazarlama ekibimizin desteğe ihtiyacı var. Yapı sektörüne yönelik düzenli bir dijital, kreatif ve içeriksel ajans desteğine ihtiyacımız var. Aynı zamanda yıl boyu Yapı Kataloğunun da gücünü kullanmak istiyoruz. Sizinle bizim ekibimizmişsiniz gibi çalışmak istiyoruz.",
      service: "Danışmanlık Hizmeti"
    },
    {
      id: "events",
      need: "Markamızın sektördeki bilinirliğini artırmak istiyoruz. Mimarlar, satınalmacılar veya sektör aktörleriyle yakınlaşacağımız özel B2B projelerde çalışmak istiyoruz. Kendi mekanımızı mimarlara kullandırmak istiyoruz.",
      service: "Etkinlik Hizmetleri"
    },
    {
      id: "publishing",
      need: "Referans projelerimizi öne çıkartmak, sektöre özel içerikler (kullanıcı röportajları, ürün önerileri, analizler) üretmek istiyoruz. Blogumuzu kurmak, bu içerikleri de dijital bültenlerle duyurmak istiyoruz.",
      service: "Yayın ve Bülten Çalışmaları"
    },
    {
      id: "fair",
      need: "Bu yıl katılacağımız ulusal veya uluslararası fuarlar öncesinde hedef kitlemize duyurularımızı ulaştırmak, fuar süresince dijital görünürlüğümüzü artırmak, fuar sonrasında ise temas kurduğumuz sektör profesyonelleriyle iletişimimizi sürdürmek istiyoruz.",
      service: "Fuar Tanıtım Paketi"
    },
    {
      id: "education",
      need: "Yapı sektörüne yönelik pazarlama eğitimi almak istiyorum.",
      service: "Yapı Sektörü Pazarlama Eğitimi"
    }
  ];

  const toggleNeed = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      needs: prev.needs.includes(id)
        ? prev.needs.filter((n) => n !== id)
        : [...prev.needs, id],
    }));
    if (expandedId !== id) {
      setExpandedId(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        needs: [],
        message: "",
      });
      setStep(1);
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#4e134c]/70 via-[#6b1868]/50 to-[#4e134c]/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=1080&fit=crop&q=90"
          alt="İletişim"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl font-semibold text-white mb-6 tracking-tight leading-tight">
                Bizimle
                <br />
                <span className="text-[#e6a7e4]">İletişime Geçin</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed">
                Sorularınız, projeleriniz veya iş birliği teklifleriniz için size yardımcı olmaktan mutluluk duyarız
              </p>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Bize Ulaşın
              </h2>
              <p className="text-gray-600 mb-8">
                Sorularınız, önerileriniz veya iş birliği teklifleriniz için
                formu doldurabilirsiniz.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-xl p-8 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-green-900 mb-2">
                    Mesajınız Gönderildi!
                  </h3>
                  <p className="text-green-700">
                    En kısa sürede size geri dönüş yapacağız.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="relative min-h-[400px]">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          Neye İhtiyacınız Var?
                        </h3>
                        <p className="text-sm text-gray-500 mb-4">
                          Sizi daha iyi anlayabilmemiz için birden fazla seçenek işaretleyebilirsiniz.
                        </p>
                        <div className="space-y-3 max-h-[50vh] overflow-y-auto p-2 border border-gray-200 rounded-xl custom-scrollbar" style={{ scrollbarWidth: "thin" }}>
                          {needServiceMapping.map((item) => {
                            const isSelected = formData.needs.includes(item.id);
                            const isExpanded = expandedId === item.id;

                            return (
                              <div
                                key={item.id}
                                className={`rounded-xl border-2 transition-all overflow-hidden ${
                                  isSelected
                                    ? "border-[#4e134c] bg-[#4e134c]/5"
                                    : "border-gray-100 bg-white hover:border-[#4e134c]/30"
                                }`}
                              >
                                <div
                                  className="flex items-center justify-between p-4 cursor-pointer"
                                  onClick={() => toggleNeed(item.id)}
                                >
                                  <div className="flex items-center gap-4">
                                    <div className={`w-5 h-5 flex-shrink-0 flex items-center justify-center rounded transition-colors ${isSelected ? "bg-[#4e134c] border-[#4e134c]" : "border border-gray-300 bg-white"}`}>
                                      {isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                                    </div>
                                    <span className="font-semibold text-gray-900 text-sm md:text-base">
                                      {item.service}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    className="p-1 text-gray-400 hover:text-gray-600 focus:outline-none"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setExpandedId(isExpanded ? null : item.id);
                                    }}
                                  >
                                    <ChevronDown className={`w-5 h-5 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                                  </button>
                                </div>

                                <AnimatePresence>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="px-4 pb-4 pt-1 ml-9 text-gray-600 italic text-sm">
                                        "{item.need}"
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          disabled={formData.needs.length === 0}
                          className="w-full mt-6 bg-[#4e134c] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#3d0f3a] transition flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <span>Devam Et</span>
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-2 mb-2 cursor-pointer text-gray-500 hover:text-gray-800 transition-colors w-max group" onClick={() => setStep(1)}>
                          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                          <span className="font-medium text-sm">Hizmet Seçimine Dön</span>
                        </div>

                        {/* Selected Services Summary */}
                        <div className="bg-[#4e134c]/5 p-4 rounded-xl border border-[#4e134c]/20 mb-6">
                           <div className="flex items-center gap-2 mb-3">
                             <Target className="w-4 h-4 text-[#4e134c]" />
                             <span className="text-sm font-semibold text-[#4e134c]">Talebiniz ({formData.needs.length} Hizmet)</span>
                           </div>
                           <div className="flex flex-wrap gap-2">
                             {formData.needs.map(needId => {
                               const item = needServiceMapping.find(n => n.id === needId);
                               return <span key={needId} className="inline-block bg-white text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-medium shadow-sm">{item?.service}</span>
                             })}
                           </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Name */}
                          <div>
                            <label
                              htmlFor="name"
                              className="block text-sm font-medium text-gray-700 mb-2"
                            >
                              Ad Soyad *
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition"
                              placeholder="Adınız ve soyadınız"
                            />
                          </div>

                          {/* Email */}
                          <div>
                            <label
                              htmlFor="email"
                              className="block text-sm font-medium text-gray-700 mb-2"
                            >
                              E-posta *
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition"
                              placeholder="ornek@email.com"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Phone */}
                          <div>
                            <label
                              htmlFor="phone"
                              className="block text-sm font-medium text-gray-700 mb-2"
                            >
                              Telefon
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition"
                              placeholder="+90 (5XX) XXX XX XX"
                            />
                          </div>

                          {/* Company */}
                          <div>
                            <label
                              htmlFor="company"
                              className="block text-sm font-medium text-gray-700 mb-2"
                            >
                              Firma
                            </label>
                            <input
                              type="text"
                              id="company"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition"
                              placeholder="Firma adı"
                            />
                          </div>
                        </div>

                        {/* Message */}
                        <div>
                          <label
                            htmlFor="message"
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            Mesajınız *
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition resize-none"
                            placeholder="Detaylı taleplerinizi buraya yazabilirsiniz..."
                          />
                        </div>

                        {/* Submit Button */}
                        <button
                          type="submit"
                          className="w-full bg-[#4e134c] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#3d0f3a] transition flex items-center justify-center gap-2 group"
                        >
                          <span>Gönder</span>
                          <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Information */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                İletişim Bilgileri
              </h2>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#4e134c] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Adres</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Nisbetiye Mahallesi, Aytar Caddesi<br />
                      No: 32/7 Etiler<br />
                      34340 Beşiktaş / İstanbul
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#4e134c] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Telefon
                    </h3>
                    <a
                      href="tel:+902122571010"
                      className="text-gray-600 hover:text-[#4e134c] transition"
                    >
                      +90 (212) 257 10 10
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#4e134c] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      E-posta
                    </h3>
                    <a
                      href="mailto:info@dezinti.com"
                      className="text-gray-600 hover:text-[#4e134c] transition"
                    >
                      info@dezinti.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Çalışma Saatleri
                </h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Pazartesi - Cuma:</span>
                    <span className="font-medium">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cumartesi - Pazar:</span>
                    <span className="font-medium">Kapalı</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="aspect-[4/3] w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.2975090076!2d29.014545!3d41.065932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab7b6c4e3f5d9%3A0x3e1b3e3e3e3e3e3e!2sNisbetiye%2C%20Aytar%20Cd.%20No%3A32%2C%2034340%20Be%C5%9Fikta%C5%9F%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1620000000000!5m2!1str!2str"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                  title="Dezinti Tasarım Danışmanlık Harita"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}