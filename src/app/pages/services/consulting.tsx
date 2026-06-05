import { Link } from "react-router";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { 
  TrendingUp, 
  FileText, 
  Target, 
  ArrowRight, 
  CheckCircle
} from "lucide-react";

// Animated Number Counter Component
function AnimatedCounter({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// Feature Card with Hover Animation
function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  delay = 0 
}: { 
  icon: any; 
  title: string; 
  description: string; 
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500"
    >
      {/* Gradient Border on Hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#4e134c]/0 via-[#e6a7e4]/0 to-[#4e134c]/0 group-hover:from-[#4e134c]/10 group-hover:via-[#e6a7e4]/10 group-hover:to-[#4e134c]/10 transition-all duration-500 -z-10" />
      
      <div className="mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-[#4e134c] to-[#6b1868] rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
      
      <h3 className="text-2xl font-semibold text-gray-900 mb-3 tracking-tight">
        {title}
      </h3>
      
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export function Consulting() {
  const [activeService, setActiveService] = useState(0);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const services = [
    {
      id: 0,
      icon: TrendingUp,
      title: "Gündem ve Trend Yönetimi",
      tagline: "Sektörün nabzını tutun",
      description: "Yapı sektöründeki güncel gelişmeleri anlık takip ediyor, trendleri analiz ederek markanızın stratejik kararlarına yön veriyoruz.",
      features: [
        "Sektörel haber ve gelişmelerin 7/24 takibi",
        "Rakip ve pazar analizleri",
        "Fırsat ve tehdit değerlendirmesi",
        "Anlık bilgilendirme ve raporlama"
      ],
      metrics: [
        { label: "Günlük Haber", value: 500, suffix: "+" },
        { label: "Trend Analizi", value: 50, suffix: "/ay" },
        { label: "Sektör Raporu", value: 12, suffix: "/yıl" }
      ]
    },
    {
      id: 1,
      icon: FileText,
      title: "İçerik Mimarlığı",
      tagline: "Doğru dil, doğru mecra",
      description: "Markanızın kurumsal kimliğine uygun, hedef kitlenize ulaşan profesyonel içerikler üretiyoruz.",
      features: [
        "Kurumsal blog ve makale yazımı",
        "Basın bültenleri ve haber üretimi",
        "Teknik katalog ve doküman hazırlığı",
        "SEO optimizasyonlu web içerikleri"
      ],
      metrics: [
        { label: "İçerik Üretimi", value: 200, suffix: "/ay" },
        { label: "Editörlük", value: 500, suffix: "+" },
        { label: "Proje", value: 100, suffix: "+" }
      ]
    },
    {
      id: 2,
      icon: Target,
      title: "Medya Stratejisi",
      tagline: "Doğru mecrada, doğru zamanda",
      description: "Medya planlama süreçlerinin stratejik tarafını yönetiyoruz. Hangi mecrada nasıl görünmeniz gerektiğini belirliyoruz.",
      features: [
        "Hedef kitle analizi ve segmentasyon",
        "Mecra seçimi ve optimizasyon",
        "Mesaj stratejisi geliştirme",
        "Yayın takvimi ve timing planı"
      ],
      metrics: [
        { label: "Medya Kanalı", value: 50, suffix: "+" },
        { label: "Kampanya", value: 30, suffix: "/yıl" },
        { label: "Erişim", value: 2, suffix: "M+" }
      ]
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Veri Toplama",
      description: "Sektörel yayınlar, sosyal medya, fuarlar ve uzman görüşlerinden kapsamlı veri topluyoruz."
    },
    {
      number: "02",
      title: "Derin Analiz",
      description: "250.000+ profesyonel datamızla çapraz analiz yapıyor, örüntüleri tespit ediyoruz."
    },
    {
      number: "03",
      title: "Strateji Geliştirme",
      description: "Gelecek trendleri öngörüyor ve markanız için özel fırsat alanları belirliyoruz."
    },
    {
      number: "04",
      title: "Uygulama",
      description: "Trendlere uygun, sürdürülebilir stratejik eylem planları oluşturup hayata geçiriyoruz."
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Tutarlı Marka Kimliği",
      description: "Tüm mecralarda tutarlı ve güçlü marka dili"
    },
    {
      icon: FileText,
      title: "Hızlı Reaksiyon",
      description: "Sektör gelişmelerine anında müdahale"
    },
    {
      icon: Target,
      title: "Hedef Odaklı",
      description: "Doğru kitleye, doğru mesaj, doğru zamanda"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Cinematic Full Screen */}
      <section className="relative h-screen flex items-center justify-center -mt-20 overflow-hidden">
        {/* Animated Background */}
        <motion.div 
          className="absolute inset-0"
          style={{ opacity, scale }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70 z-10" />
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop&q=90"
            alt="Danışmanlık Hizmetleri"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-8 tracking-tight leading-tight">
              Danışmanlık
              <br />
              <span className="text-[#4e134c]">Hizmetleri</span>
            </h1>

            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-4 font-light max-w-4xl mx-auto leading-relaxed">
              Stratejik gündem yönetimi, içerik mimarlığı ve medya stratejisi
            </p>

            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
              Markanızın sektördeki konumunu güçlendiriyoruz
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

      {/* Stats Section - Apple Style */}
      <section className="relative py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
              Sayılarla Başarı
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              2000'den bu yana yapı sektörüne hizmet veriyoruz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16">
            {[
              { value: 250, suffix: "K+", label: "Profesyonel Data" },
              { value: 24, suffix: "", label: "Yıllık Deneyim" },
              { value: 500, suffix: "+", label: "Başarılı Proje" }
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

      {/* Services Section - Interactive Cards */}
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
              Hizmetlerimiz
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Markanızı zirveye taşıyacak stratejik çözümler
            </p>
          </motion.div>

          {/* Service Tabs - Minimalist */}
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
                className={`group px-8 py-4 rounded-full transition-all duration-500 ${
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

          {/* Active Service Content */}
          {services.map((service) => (
            activeService === service.id && (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-16"
              >
                {/* Service Header */}
                <div className="text-center max-w-4xl mx-auto">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#4e134c] to-[#6b1868] rounded-3xl mb-8 shadow-xl shadow-[#4e134c]/20">
                    <service.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-2xl text-[#4e134c] font-medium mb-6">
                    {service.tagline}
                  </p>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                  {service.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="flex items-start gap-4 bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors duration-300"
                    >
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                      <span className="text-lg text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  {service.metrics.map((metric, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 text-center shadow-2xl"
                    >
                      <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                        <AnimatedCounter end={metric.value} suffix={metric.suffix} />
                      </div>
                      <p className="text-sm text-gray-400 font-medium">{metric.label}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          ))}
        </div>
      </section>

      {/* Process Section - Timeline Style */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6 tracking-tight">
              Çalışma Sürecimiz
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Başarıya giden yolda 4 adım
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
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-[#4e134c] to-[#6b1868] rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl">
                      <span className="text-3xl md:text-4xl font-bold text-white">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Connecting Line */}
                {index < processSteps.length - 1 && (
                  <div className="absolute left-10 md:left-12 top-full w-0.5 h-8 bg-gradient-to-b from-[#4e134c] to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section - Grid */}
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
              Neden Dezinti?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Sektörün en deneyimli danışmanlık ekibiyle çalışın
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <FeatureCard
                key={index}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Elegant */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-gradient-to-br from-[#4e134c] via-[#6b1868] to-[#4e134c] rounded-[3rem] p-12 md:p-20 text-center overflow-hidden shadow-2xl"
          >
            {/* Decorative Elements */}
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
                  Markanızı
                  <br />
                  Bir Sonraki Seviyeye Taşıyın
                </h2>
                <p className="text-xl md:text-2xl text-[#e6a7e4] mb-12 font-light max-w-2xl mx-auto">
                  Uzman ekibimiz, size özel stratejiler geliştirmek için hazır
                </p>

                <Link
                  to="/hakkimizda"
                  className="group inline-flex items-center gap-3 bg-white text-[#4e134c] px-10 py-5 rounded-full hover:bg-[#e6a7e4] hover:text-white transition-all duration-500 font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  Hemen Başlayın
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