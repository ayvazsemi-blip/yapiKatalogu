import { motion } from "motion/react";
import { Target, TrendingUp, Building2, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function About() {
  const stats = [
    { value: "250K+", label: "Profesyonel Data" },
    { value: "%42", label: "Mimarlık & Tasarım" },
    { value: "%36", label: "Mühendislik & Projelendirme" },
    { value: "%22", label: "Gayrimenkul & Bireysel" },
  ];

  const services = [
    {
      icon: <Target className="w-12 h-12" />,
      title: "Stratejik Pazarlama",
      description: "Firmanızın DNA'sına uygun planlama ve pazarlama danışmanlığı.",
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Marka Bilinirliği",
      description: "Sektördeki görünürlüğünüzü artıracak en doğru pazarlama kanallarının yönetimi.",
    },
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Araştırma & Geliştirme",
      description: "Pazarlama stratejilerinizi besleyecek güncel pazar analizleri ve AR-GE çalışmaları.",
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Organizasyon",
      description: "Sektörel etkileşimi artırmak adına butik ve geniş kapsamlı etkinlik yönetimi.",
    },
  ];

  const milestones = [
    { year: "2000", title: "İlk Yapı ve Mimarlık Odaklı Araştırma Birimi'nin kuruluşu." },
    { year: "2003", title: "Türk Yapı Sektörü Raporu'nun ilk kez yayınlanması." },
    { year: "2005", title: "Türkiye'nin ilk dijital ürün veritabanı: yapikatalogu.com'un hayata geçişi." },
    { year: "2014", title: "İlk dijital mobilya ve ince yapı ürünleri portalı: dezinti.com'un yayına alınması." },
    { year: "2016", title: "Sektörün ilk pazarlama odaklı blogu: dezintidanismanlik.com'un kurulması." },
  ];

  const benefits = [
    "Yıllık Medya ve Tasarım Danışmanlığı ile görsel kimliğinizi koruyoruz.",
    "Yıllık Pazarlama ve Tanıtım Danışmanlığı ile yatırım yönetiminizi optimize ediyoruz.",
    "Editoryal İçerik Danışmanlığı ile riskleri minimize ediyor, markanızın hikayesini doğru anlatıyoruz.",
    "Fiziksel Etkinlik Organizasyonu ile alternatif mecralarda görünürlük sağlıyoruz.",
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-center justify-center -mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=90"
          alt="Dezinti Ekibi"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight leading-none">
                Hakkımızda
              </h1>
              <p className="text-2xl md:text-3xl text-white mb-4 font-light">
                Mimari Ekip, Sektörel Uzmanlık
              </p>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
        >
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section - Bold & Interactive */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4 tracking-tight">
              Sektörel Etki Verilerimiz
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 text-center hover:bg-[#4e134c] hover:border-[#4e134c] transition-all duration-500 cursor-pointer"
              >
                <div className="text-3xl md:text-4xl font-semibold text-[#4e134c] group-hover:text-white mb-4 tracking-tight group-hover:scale-110 transition-all duration-500">
                  {stat.value}
                </div>
                <div className="text-lg text-white/70 font-light group-hover:text-white transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Clean Typography */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-black mb-12 tracking-tight">
              Biz Kimiz?
            </h2>
            <p className="text-2xl md:text-3xl text-black mb-12 font-light leading-relaxed">
              Sektöre hakim, uzman ekibimizle firmanızı bir adım öne çıkarıyoruz.
            </p>
            <div className="space-y-8 text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              <p>
                <span className="text-[#4e134c] font-medium">Dezinti Tasarım Danışmanlık</span>; yapı sektörüne yönelik stratejik çözümler sunan;
                mimarlık, iç mekan ve peyzaj alanlarında uzmanlaşmış profesyonel bir danışmanlık ekibidir.
              </p>
              <p>
                <span className="text-black font-medium">2000 yılından bu yana</span>, sektör profesyonellerini doğru ürün ve markalarla buluşturarak
                projelere katma değer sağlıyoruz. Ortak bir vizyon ve tamamlayıcı yetkinliklerle çalışan
                ekibimizle; müşterilerimizin büyüme hedeflerini destekliyor, güncel sektör takibi ve güçlü
                ilişkilerimizle sürdürülebilir bir rekabet avantajı sunuyoruz.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Focus - Interactive Cards */}
      <section className="py-40 bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-black mb-6 tracking-tight">
              Hizmet Odaklarımız
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group bg-white rounded-3xl p-8 hover:bg-[#4e134c] transition-all duration-500 cursor-pointer"
              >
                <div className="w-20 h-20 bg-[#4e134c] rounded-2xl flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-[#4e134c] transition-all duration-500 group-hover:scale-110">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold text-black mb-4 tracking-tight group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-lg text-gray-600 font-light leading-relaxed group-hover:text-white/90 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline - Modern & Clean */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-6 tracking-tight">
              Kilometre Taşları
            </h2>
          </motion.div>

          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="text-4xl md:text-5xl font-semibold text-[#4e134c] group-hover:scale-110 transition-transform duration-500">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1 pt-4">
                    <div className="h-0.5 w-full bg-gradient-to-r from-[#4e134c] to-transparent mb-6 group-hover:from-[#4e134c] group-hover:to-[#4e134c] transition-all duration-500"></div>
                    <p className="text-lg md:text-xl text-gray-900 font-light leading-relaxed">
                      {milestone.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Dezinti - Bold Statement */}
      <section className="py-40 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight">
              Neden Dezinti?
            </h2>
            <p className="text-2xl md:text-3xl text-white/80 mb-6 font-light">
              Güven, Deneyim ve Stratejik Bakış Açısı
            </p>
            <p className="text-lg md:text-xl text-white/60 max-w-4xl mx-auto font-light">
              Dezinti, sadece bir danışman değil, yapı sektörünün dinamiklerini bilen bir iş ortağıdır.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-[#4e134c] hover:border-[#4e134c] transition-all duration-500"
              >
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-[#4e134c] rounded-full mt-3 flex-shrink-0 group-hover:bg-white transition-colors"></div>
                  <span className="text-xl text-white/90 font-light leading-relaxed group-hover:text-white">
                    {benefit}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Quote - Elegant */}
      <section className="py-40 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center"
          >
            <blockquote className="text-4xl md:text-5xl text-black font-light italic mb-12 leading-tight">
              "Sektördeki 25 yılı aşkın tecrübemizle, mimari vizyonu iş stratejileriyle birleştiriyoruz."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="h-0.5 w-16 bg-[#4e134c]"></div>
              <p className="text-2xl text-black font-semibold">
                Birgül Yavuz Altın
              </p>
              <div className="h-0.5 w-16 bg-[#4e134c]"></div>
            </div>
            <p className="text-xl text-gray-600 mt-2 font-light">Kurucu</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-[#f5f5f7] relative">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white/95" />
        </div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-8 tracking-tight leading-tight">
              Birlikte Büyüyelim
            </h2>
            <p className="text-2xl md:text-3xl text-gray-600 mb-16 font-light leading-relaxed">
              Ekibimizle tanışın ve projelerinize nasıl değer katabileceğimizi keşfedin
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/ekibimiz"
                className="inline-flex items-center justify-center gap-2 bg-[#4e134c] text-white px-10 py-5 rounded-full hover:bg-[#3d0f3a] transition-all text-lg font-medium shadow-lg hover:shadow-xl"
              >
                Ekibimizi Tanıyın
                <ArrowRight className="w-6 h-6" />
              </Link>
              <Link
                to="/hizmetler"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-black px-10 py-5 rounded-full border-2 border-black/20 hover:bg-black/5 hover:border-black/30 transition-all text-lg font-medium"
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