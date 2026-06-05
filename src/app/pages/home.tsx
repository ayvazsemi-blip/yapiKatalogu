import { Link } from "react-router";
import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop&q=90",
      title: "Yapı Sektörünün",
      subtitle: "Stratejik Ortağı",
      description: "2000'den bu yana 250.000+ profesyonel datası ile sektörün nabzını tutuyoruz",
    },
    {
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=90",
      title: "Danışmanlıktan",
      subtitle: "Uygulamaya",
      description: "Strateji, organizasyon ve operasyonel çözümlerle markanızı büyütüyoruz",
    },
    {
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&h=1080&fit=crop&q=90",
      title: "25 Yılı Aşkın",
      subtitle: "Deneyim",
      description: "Sektörün en köklü firmalarıyla gerçekleştirdiğimiz başarılı projeler",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const services = [
    {
      title: "Danışmanlık Hizmetleri",
      description: "Stratejik gündem yönetimi ve içerik mimarlığı",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop&q=80",
      link: "/hizmetler/danismanlik",
    },
    {
      title: "Organizasyon ve Etkinlik",
      description: "Fiziksel ve dijital etkinlik yönetimi",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&q=80",
      link: "/hizmetler/organizasyon",
    },
    {
      title: "Operasyonel Hizmetler",
      description: "Veri analiziyle pazarlama operasyonları",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80",
      link: "/hizmetler/operasyonel",
    },
    {
      title: "Strateji Geliştirme",
      description: "Marka konumlandırma ve pazar stratejisi",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=80",
      link: "/hizmetler/danismanlik",
    },
    {
      title: "Dijital Pazarlama",
      description: "Online stratejiler ve sosyal medya yönetimi",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=600&fit=crop&q=80",
      link: "/hizmetler/operasyonel",
    },
    {
      title: "İçerik Üretimi",
      description: "Profesyonel içerik ve görsel üretimi",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop&q=80",
      link: "/hizmetler/danismanlik",
    },
  ];

  const philosophy = [
    {
      number: "01",
      title: "Sektörel Uzmanlık",
      description: "Yapı sektörünün dinamiklerini bilen 25 yıllık tecrübe ile markanıza yön veriyoruz.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&q=80",
    },
    {
      number: "02",
      title: "Data-Driven Yaklaşım",
      description: "250.000+ profesyonel datamız ile veriye dayalı stratejiler geliştiriyoruz.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&q=80",
    },
    {
      number: "03",
      title: "Bütüncül Hizmet",
      description: "Danışmanlıktan uygulamaya, tek elden profesyonel çözümler sunuyoruz.",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop&q=80",
    },
    {
      number: "04",
      title: "Sonuç Odaklı",
      description: "Ölçülebilir hedefler koyuyor, performansı sürekli takip ediyoruz.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80",
    },
  ];

  const stats = [
    { value: "250.000+", label: "Profesyonel Data" },
    { value: "25+", label: "Yıllık Deneyim" },
    { value: "150+", label: "Başarılı Proje" },
    { value: "50+", label: "Mutlu Müşteri" },
  ];

  const sliderRef = useRef(null);

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Slider - Apple Style */}
      <section className="relative h-screen">
        {heroSlides.map((slide, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: currentSlide === index ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            {/* Full coverage overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Text positioned bottom-left */}
            <div className="absolute inset-0 z-20 flex items-end pb-32 pl-12">
              <div className="max-w-4xl text-left">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{
                    opacity: currentSlide === index ? 1 : 0,
                    y: currentSlide === index ? 0 : 30,
                  }}
                  transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                >
                  {/* Split color heading */}
                  <h1 className="text-6xl md:text-7xl font-semibold mb-2 tracking-tight leading-none">
                    <span className="text-white">{slide.title.split(' ')[0]} </span>
                    <span className="text-[#4e134c]">{slide.title.split(' ').slice(1).join(' ')}</span>
                  </h1>
                  <h2 className="text-6xl md:text-7xl font-semibold mb-8 tracking-tight leading-none">
                    <span className="text-white">{slide.subtitle.split(' ')[0]} </span>
                    <span className="text-[#4e134c]">{slide.subtitle.split(' ').slice(1).join(' ')}</span>
                  </h2>
                  <p className="text-2xl md:text-3xl text-white/90 font-light mb-12 tracking-tight">
                    {slide.description}
                  </p>
                  <Link
                    to="/hakkimizda"
                    className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full hover:bg-gray-100 transition-all text-lg font-medium"
                  >
                    Bizi Keşfedin
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Minimal Slide Indicators */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-0.5 rounded-full transition-all ${
                currentSlide === index ? "w-8 bg-white" : "w-8 bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="absolute top-1/2 left-4 -translate-y-1/2 z-30">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            className="bg-black/50 text-white px-4 py-3 rounded-full hover:bg-black/70 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute top-1/2 right-4 -translate-y-1/2 z-30">
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            className="bg-black/50 text-white px-4 py-3 rounded-full hover:bg-black/70 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Stats - Minimal */}
      <section className="py-32 bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-16">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-semibold text-[#4e134c] mb-3 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xl text-gray-600 font-light">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Horizontal Scroll */}
      <section className="py-40 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-6 tracking-tight">
              Hizmetlerimiz
            </h2>
            <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
              Yapı sektörüne özel, bütüncül çözümlerimizle markanızı güçlendiriyoruz
            </p>
          </motion.div>

          {/* Horizontal Scroll Container */}
          <div className="relative px-16">
            {/* Navigation Buttons - Centered on photos */}
            <button
              onClick={() => {
                if (sliderRef.current) {
                  sliderRef.current.scrollBy({ left: -320, behavior: 'smooth' });
                }
              }}
              className="hidden lg:flex absolute -left-2 top-[200px] -translate-y-1/2 bg-white border-2 border-gray-200 text-black w-12 h-12 items-center justify-center rounded-full hover:bg-gray-50 hover:border-[#4e134c] transition-all shadow-lg z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                if (sliderRef.current) {
                  sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' });
                }
              }}
              className="hidden lg:flex absolute -right-2 top-[200px] -translate-y-1/2 bg-white border-2 border-gray-200 text-black w-12 h-12 items-center justify-center rounded-full hover:bg-gray-50 hover:border-[#4e134c] transition-all shadow-lg z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div 
              ref={sliderRef}
              className="flex gap-5 overflow-x-auto scroll-smooth pb-6 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="flex-shrink-0 w-[300px] snap-start"
                >
                  <Link
                    to={service.link}
                    className="group block bg-white overflow-hidden"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden mb-4 rounded-xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-black mb-2 tracking-tight leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 font-light leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-black font-medium text-sm group-hover:gap-3 transition-all">
                      <span>Detayları Keşfet</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section - Minimal Cards */}
      <section className="py-40 bg-[#f5f5f7]">
        <div className="max-w-[1600px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-6 tracking-tight">
              Çalışma Felsefemiz
            </h2>
            <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto font-light">
              Başarının ardındaki prensiplerimiz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            {philosophy.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group relative aspect-[3/4] overflow-hidden bg-white rounded-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 z-10" />
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
                  <div className="text-6xl font-bold text-white/10 mb-2 leading-none">
                    {item.number}
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/90 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Footer Üstü Banner */}
      <section className="py-40 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#4e134c]/95 via-[#3d0f3a]/90 to-[#4e134c]/95" />
        </div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight leading-tight">
              Markanızı Bir Sonraki
              <br />
              Seviyeye Taşıyın
            </h2>
            <p className="text-2xl md:text-3xl text-white mb-16 font-light leading-relaxed">
              25 yıllık deneyimimiz ve 250.000+ profesyonel datamızla yanınızdayız
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/iletisim"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#4e134c] px-10 py-5 rounded-full hover:bg-gray-100 transition-all text-lg font-medium shadow-lg hover:shadow-xl"
              >
                İletişime Geçin
                <ArrowRight className="w-6 h-6" />
              </Link>
              <Link
                to="/hizmetler"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-white px-10 py-5 rounded-full border-2 border-white/40 hover:bg-white hover:text-[#4e134c] hover:border-white transition-all text-lg font-medium"
              >
                Hizmetlerimizi Keşfedin
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}