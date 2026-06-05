import { Link } from "react-router";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { 
  Database, 
  TrendingUp, 
  Megaphone, 
  ArrowRight, 
  CheckCircle 
} from "lucide-react";

// Animated Counter Component
function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / 2000, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, isInView]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// Feature Card Component
function FeatureCard({ 
  title, 
  description, 
  features, 
  delay = 0 
}: { 
  title: string; 
  description: string; 
  features: string[]; 
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="bg-white rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-2xl transition-all duration-500"
    >
      <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 tracking-tight">
        {title}
      </h3>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed">
        {description}
      </p>
      <div className="space-y-4">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: delay + index * 0.1 }}
            className="flex items-start gap-4 bg-gray-50 rounded-2xl p-5 hover:bg-gray-100 transition-colors duration-300"
          >
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700 leading-relaxed">{feature}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function Operational() {
  const [activeService, setActiveService] = useState(0);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const services = [
    { id: 0, title: "Veri ve Analiz", icon: Database },
    { id: 1, title: "Saha Operasyonları", icon: Megaphone },
    { id: 2, title: "Medya Yönetimi", icon: TrendingUp }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Veri Toplama",
      description: "Pazar araştırması, anketler ve CRM verilerini toplayarak analiz için hazırlıyoruz."
    },
    {
      number: "02",
      title: "Derin Analiz",
      description: "İstatistiksel yöntemler ve data mining ile içgörüler elde ediyoruz."
    },
    {
      number: "03",
      title: "Strateji Oluşturma",
      description: "Veriye dayalı stratejiler geliştirip eylem planları hazırlıyoruz."
    },
    {
      number: "04",
      title: "Operasyonel Uygulama",
      description: "Saha ekipleri ve kampanyalarla stratejileri hayata geçiriyoruz."
    },
    {
      number: "05",
      title: "Sürekli Optimizasyon",
      description: "Performans takibi yaparak süreçleri sürekli iyileştiriyoruz."
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Cinematic */}
      <section className="relative h-screen flex items-center justify-center -mt-20 overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          style={{ opacity, scale }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70 z-10" />
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&h=1080&fit=crop&q=90"
            alt="Operasyonel Hizmetler"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight leading-tight">
              Operasyonel
              <br />
              <span className="text-[#e6a7e4]">Hizmetler</span>
            </h1>

            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-4 font-light max-w-4xl mx-auto leading-relaxed">
              Veri analiziyle pazarlama operasyonlarını entegre ediyoruz
            </p>

            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
              Sonuç odaklı, veriye dayalı çözümler
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1.5, 
            delay: 0.8, 
            repeat: Infinity, 
            repeatType: "reverse" 
          }}
        >
          <div className="w-8 h-14 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-3 bg-white rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
              Operasyonel Gücümüz
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Data-driven yaklaşımla ölçülebilir sonuçlar
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16">
            {[
              { value: 250, suffix: "K+", label: "Veri Noktası" },
              { value: 100, suffix: "+", label: "Aktif Kampanya" },
              { value: 85, suffix: "%", label: "ROI Artışı" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl lg:text-6xl font-semibold bg-gradient-to-br from-[#4e134c] to-[#6b1868] bg-clip-text text-transparent mb-4">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-lg md:text-xl text-gray-600 font-light">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
              Hizmet Alanlarımız
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Kapsamlı operasyonel çözümler
            </p>
          </motion.div>

          {/* Service Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {services.map((service, index) => (
              <motion.button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-full transition-all duration-500 ${
                  activeService === service.id
                    ? "bg-gradient-to-r from-[#4e134c] to-[#6b1868] text-white shadow-lg shadow-[#4e134c]/20"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <service.icon className="w-5 h-5" />
                  <span className="font-medium">{service.title}</span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-6xl mx-auto">
            {/* Veri ve Analiz */}
            {activeService === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                <FeatureCard
                  title="Pazar Araştırması"
                  description="Sektörel trendler ve rakip analizleriyle derinlemesine içgörüler"
                  features={[
                    "Nitel ve nicel araştırma yöntemleri",
                    "Odak grup çalışmaları ve derinlemesine görüşmeler",
                    "Sektörel raporlama ve trend analizi",
                    "Rakip ve pazar dinamikleri değerlendirmesi"
                  ]}
                  delay={0}
                />
                
                <FeatureCard
                  title="CRM ve Veri Yönetimi"
                  description="Müşteri verilerini analiz ederek değerli içgörüler sunuyoruz"
                  features={[
                    "Müşteri segmentasyonu ve profilleme",
                    "Satın alma davranışı analizi",
                    "Churn (kayıp) analizi ve önleme",
                    "Dashboard ve raporlama sistemleri"
                  ]}
                  delay={0.2}
                />
              </motion.div>
            )}

            {/* Saha Operasyonları */}
            {activeService === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                <FeatureCard
                  title="B2B Pazarlama"
                  description="Mimarlar ve tasarımcılara yönelik profesyonel aktiviteler"
                  features={[
                    "Mimar ve tasarımcı ziyaretleri",
                    "Proje bazlı ürün sunumları",
                    "Teknik eğitim ve seminerler",
                    "Demo ve showroom organizasyonları"
                  ]}
                  delay={0}
                />
                
                <FeatureCard
                  title="Saha Takip ve Yönetim"
                  description="Aktif projeleri ve satış noktalarını profesyonelce yönetiyoruz"
                  features={[
                    "Proje takip ekipleri ve koordinasyon",
                    "Satış noktası aktivasyonu",
                    "Bayiler arası iletişim yönetimi",
                    "Haftalık performans raporları"
                  ]}
                  delay={0.2}
                />
              </motion.div>
            )}

            {/* Medya Yönetimi */}
            {activeService === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                <FeatureCard
                  title="Geleneksel Medya"
                  description="Dergi, outdoor ve basılı materyallerin yönetimi"
                  features={[
                    "Sektörel dergi reklamları ve görünürlük",
                    "Outdoor (Billboard) reklam yönetimi",
                    "Katalog, broşür ve tanıtım malzemeleri",
                    "Bütçe optimizasyonu ve müzakere"
                  ]}
                  delay={0}
                />
                
                <FeatureCard
                  title="Dijital Medya"
                  description="Online platformlarda etkili kampanya yönetimi"
                  features={[
                    "Sosyal medya reklamları (Meta, LinkedIn)",
                    "Google Ads ve programmatic advertising",
                    "A/B testing ve performans optimizasyonu",
                    "Real-time reporting ve retargeting"
                  ]}
                  delay={0.2}
                />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
              Çalışma Metodolojimiz
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Veriden uygulamaya sistematik yaklaşım
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto space-y-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="flex items-start gap-8 bg-white rounded-3xl p-8 md:p-12 shadow-sm hover:shadow-2xl transition-all duration-500">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-[#4e134c] to-[#6b1868] rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl">
                      <span className="text-3xl md:text-4xl font-bold text-white">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {index < processSteps.length - 1 && (
                  <div className="absolute left-10 md:left-12 top-full w-0.5 h-8 bg-gradient-to-b from-[#4e134c] to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Data-Driven Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
              Neden Veri Odaklı?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Veriye dayalı kararlar başarılı kampanyaların temelidir
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Ölçülebilir Sonuçlar",
                description: "Her kampanya ve operasyonun performansını detaylı analiz ediyor, ROI'yi sürekli artırıyoruz."
              },
              {
                title: "Hızlı Reaksiyon",
                description: "Real-time veri takibiyle anlık müdahale yapıyor, kampanyaları optimize ediyoruz."
              },
              {
                title: "Sürekli İyileştirme",
                description: "A/B testler ve performans analizleriyle süreçleri sürekli geliştiriyoruz."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-gradient-to-br from-[#4e134c] via-[#6b1868] to-[#4e134c] rounded-[3rem] p-12 md:p-20 text-center overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#e6a7e4]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 tracking-tight">
                  Operasyonlarınızı
                  <br />
                  Optimize Edin
                </h2>
                <p className="text-xl md:text-2xl text-[#e6a7e4] mb-12 font-light max-w-2xl mx-auto">
                  Veri analizi, saha operasyonları ve medya yönetiminde profesyonel destek
                </p>

                <Link
                  to="/hakkimizda"
                  className="group inline-flex items-center gap-3 bg-white text-[#4e134c] px-10 py-5 rounded-full hover:bg-[#e6a7e4] hover:text-white transition-all duration-500 font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  Hemen İletişime Geçin
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}