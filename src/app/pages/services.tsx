import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Services() {
  const navigate = useNavigate();
  const [showContactPopup, setShowContactPopup] = useState(false);
  
  // Check if user has scrolled to bottom
  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('servicesContactPopupSeen');
    
    const handleScroll = () => {
      // Check if we're near the bottom (within 200px)
      const scrollPosition = window.innerHeight + window.scrollY;
      const bottomPosition = document.documentElement.scrollHeight - 200;
      
      if (scrollPosition >= bottomPosition && !hasSeenPopup && !showContactPopup) {
        setShowContactPopup(true);
        sessionStorage.setItem('servicesContactPopupSeen', 'true');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showContactPopup]);

  const handleContactClick = () => {
    setShowContactPopup(false);
    navigate('/iletisim');
  };

  const serviceCategories = [
    {
      title: "Danışmanlık Hizmetleri",
      description: "Stratejik gündem yönetimi, içerik mimarlığı ve medya stratejisi ile markanıza yön veriyoruz",
      link: "/hizmetler/danismanlik",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop&q=80",
      quickLinks: [
        "Gündem Takibi & Trend",
        "Yayın & Metinsel İçerik",
        "Medya Planlama (Strateji)",
      ],
    },
    {
      title: "Organizasyon ve Etkinlik Yönetimi",
      description: "Fiziksel ve dijital etkinliklerinizi A'dan Z'ye profesyonelce yönetiyoruz",
      link: "/hizmetler/organizasyon",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&q=80",
      quickLinks: [
        "Fiziksel Etkinlik & Organizasyon",
        "Dijital Etkinlik",
        "Hibrit Deneyimler",
      ],
    },
    {
      title: "Operasyonel Hizmetler",
      description: "Veri analiziyle pazarlama operasyonlarını entegre ederek sonuç odaklı çalışıyoruz",
      link: "/hizmetler/operasyonel",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80",
      quickLinks: [
        "CRM & Anket & Pazar Araştırması",
        "Pazarlama & Tanıtım Desteği",
        "Medya Planlama (Uygulama)",
      ],
    },
  ];

  const whyUs = [
    {
      title: "Stratejik Bakış Açısı",
      description: "Sektörün dinamiklerini bilen ekibimizle, markanız için en doğru stratejileri belirliyoruz.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop&q=80",
    },
    {
      title: "Sürekli Takip",
      description: "Sektörel gündem ve trendleri anlık takip ederek, markanızı her zaman bir adım önde tutuyoruz.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&q=80",
    },
    {
      title: "Derinlemesine Analiz",
      description: "250.000+ profesyonel datamız ve araştırma altyapımızla, veriye dayalı kararlar alıyoruz.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80",
    },
    {
      title: "Bütüncül Hizmet",
      description: "Danışmanlıktan uygulamaya, organizasyondan raporlamaya kadar tüm süreçleri yönetiyoruz.",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop&q=80",
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Analiz",
      description: "Markanızın mevcut durumunu, hedeflerini ve sektörel konumunu detaylı analiz ediyoruz.",
    },
    {
      number: "02",
      title: "Strateji",
      description: "İhtiyaçlarınıza özel, ölçülebilir hedefler içeren stratejik yol haritası oluşturuyoruz.",
    },
    {
      number: "03",
      title: "Uygulama",
      description: "Belirlenen stratejileri deneyimli ekibimizle sahada hayata geçiriyoruz.",
    },
    {
      number: "04",
      title: "Raporlama",
      description: "Performansı ölçüyor, detaylı raporlar sunuyor ve sürekli optimizasyon sağlıyoruz.",
    },
  ];

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative h-screen">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=90"
          alt="Hizmetlerimiz"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight leading-none">
                Hizmetlerimiz
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-light mb-6 max-w-4xl mx-auto leading-relaxed">
                Dezinti Danışmanlık'ta, yapı sektörünün dinamiklerini bilen bir ekip olarak,
                markanızın her ihtiyacına bütüncül ve stratejik çözümler sunuyoruz.
              </p>
              <p className="text-lg md:text-xl text-white/80 mb-12 font-light">
                Danışmanlıktan operasyona, dijital etkinliklerden fiziksel organizasyonlara kadar
                geniş bir hizmet yelpazesiyle, markanızı sektörde öne çıkarıyoruz.
              </p>
              <Link
                to="/hakkimizda"
                className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full hover:bg-gray-100 transition text-lg font-medium"
              >
                Bizimle Çalışın
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-6 tracking-tight">
              Hizmet Kategorilerimiz
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto font-light">
              Danışmanlıktan uygulamaya, bütüncül çözümler
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {serviceCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <Link to={category.link} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden mb-6">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-semibold text-black mb-3 tracking-tight">
                    {category.title}
                  </h3>
                  <p className="text-xl text-gray-600 mb-6 font-light leading-relaxed">
                    {category.description}
                  </p>
                  <div className="space-y-2 mb-6">
                    {category.quickLinks.map((link, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-[#4e134c] rounded-full"></div>
                        <span className="text-sm text-gray-600 font-light">{link}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-black font-medium group-hover:gap-3 transition-all">
                    <span>Detayları Keşfet</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-40 bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-6 tracking-tight">
              Neden Dezinti?
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto font-light">
              Mimari uzmanlığın pazarlama ile buluştuğu noktada, sizinle birlikte büyüyoruz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group relative aspect-[16/10] overflow-hidden bg-white"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 z-10" />
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 z-20 p-12 flex flex-col justify-end">
                  <h3 className="text-4xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xl text-white/90 font-light leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-6 tracking-tight">
              Hizmet Alım Sürecimiz
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 font-light">
              Analiz → Strateji → Uygulama → Raporlama
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="text-center group cursor-pointer"
              >
                <div className="w-20 h-20 bg-black group-hover:bg-[#4e134c] rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300">
                  <span className="text-3xl font-semibold text-white">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-3xl font-semibold text-black mb-4 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 font-light leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 bg-[#f5f5f7]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-8 tracking-tight leading-tight">
              Markanızı Bir Adım
              <br />
              Öne Taşıyalım
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-16 font-light leading-relaxed">
              25 yılı aşkın sektör deneyimimizle, sizin için en doğru stratejileri belirleyip
              başarıya giden yolda yanınızda oluyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/hakkimizda"
                className="inline-flex items-center justify-center gap-2 bg-[#4e134c] text-white px-8 py-4 rounded-full hover:bg-[#3d0f3a] transition text-lg font-medium"
              >
                Hemen Teklif Alın
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/referanslar"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-black px-8 py-4 rounded-full border border-black/20 hover:bg-black/5 transition text-lg font-medium"
              >
                Referanslarımız
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Popup */}
      <AnimatePresence>
        {showContactPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowContactPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with gradient */}
              <div className="bg-gradient-to-br from-[#4e134c] to-[#3d0f3a] p-8 text-white relative">
                <button
                  className="absolute top-4 right-4 text-white/80 hover:text-white transition p-2"
                  onClick={() => setShowContactPopup(false)}
                >
                  <X className="w-6 h-6" />
                </button>
                <MessageCircle className="w-12 h-12 mb-4" />
                <h3 className="text-3xl font-semibold mb-2">
                  Hizmetlerimiz ilginizi çekti mi?
                </h3>
                <p className="text-white/90 text-lg">
                  Size nasıl yardımcı olabileceğimizi konuşalım
                </p>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                  Projeleriniz için Dezinti Danışmanlık'ın 25 yıllık deneyiminden faydalanmak ister misiniz? 
                  Size özel çözümler sunmak için hazırız.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleContactClick}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#4e134c] text-white px-6 py-4 rounded-xl hover:bg-[#3d0f3a] transition font-semibold text-lg shadow-lg hover:shadow-xl"
                  >
                    <span>Evet, İletişime Geçin</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setShowContactPopup(false)}
                    className="flex-1 px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition font-semibold text-lg"
                  >
                    Daha Sonra
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}