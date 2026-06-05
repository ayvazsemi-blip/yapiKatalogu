import { motion, AnimatePresence } from "motion/react";
import { Mail, Award, Building2, ArrowRight, X, Send, User, Phone } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { TeamDetailModal } from "../components/team-detail-modal";

export function Experts() {
  const [selectedExpertObj, setSelectedExpertObj] = useState<typeof experts[0] | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    expert: "",
    subject: "",
    message: "",
  });

  const experts = [
    {
      name: "Prof. Dr. Bilge Işık",
      title: "Uzman - Kerpiç & Toprak Yapılar",
      specialty: "Kerpiç & Toprak Yapılar",
      credentials: "UNESCO ICOMOS Üyesi",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Geleneksel yapı malzemeleri ve sürdürülebilir inşaat teknikleri konusunda uluslararası düzeyde tanınan uzman. UNESCO ve ICOMOS bünyesinde tarihi yapıların korunmasına yönelik projeler yürütmektedir.",
      experience: "30+ yıl geleneksel yapı malzemeleri ve sürdürülebilir inşaat",
      education: "İTÜ Mimarlık - UNESCO ICOMOS Üyesi",
      topics: ["Toprak Yapı Tekniği", "Restorasyon", "Geleneksel Malzemeler", "Sürdürülebilirlik"],
    },
    {
      name: "Efe Gözen",
      title: "Uzman - Hesaplamalı Tasarım & Robotik",
      specialty: "Hesaplamalı Tasarım & Robotik Üretim",
      credentials: "FABB Kurucu Ortağı",
      image: "https://images.unsplash.com/photo-1599408443565-829a8dfd7e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Dijital tasarım ve ileri üretim teknolojileri alanında öncü çalışmalar yürütmektedir. Parametrik tasarım ve robotik üretim sistemleriyle mimarlığın geleceğini şekillendirmektedir.",
      experience: "15+ yıl dijital tasarım ve robotik üretim",
      education: "İTÜ Mimarlık - FABB Kurucu Ortağı",
      topics: ["Parametrik Tasarım", "Dijital Fabrikasyon", "Robotik Üretim", "Algoritmik Mimarlık"],
      events: [
        {
          id: "evt-1",
          title: "Dijital Mimarlık ve Gelecek Sempozyumu 2025",
          date: "2025-11-15",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1771911644758-cd625f3bc7da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          role: "Ana Konuşmacı",
        },
        {
          id: "evt-2",
          title: "Robotik Üretim Teknolojileri Workshop",
          date: "2026-01-20",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1768796370577-c6e8b708b980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          role: "Workshop Eğitmeni",
        },
      ],
    },
    {
      name: "Dr. Gökçe Tuna Taygun",
      title: "Uzman - Yapı Biyolojisi",
      specialty: "Yapı Biyolojisi & Sürdürülebilir Tasarım",
      credentials: "YTÜ Öğretim Üyesi",
      image: "https://images.unsplash.com/photo-1667400104797-132f6be037ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Yapı biyolojisi ve sağlıklı iç mekan tasarımı konularında araştırmalar yapmaktadır. İnsan sağlığı ve çevre dostu yapı malzemeleri üzerine uzmanlaşmıştır.",
      experience: "18+ yıl yapı biyolojisi ve sağlıklı mekan tasarımı",
      education: "YTÜ Mimarlık Fakültesi - Öğretim Üyesi",
      topics: ["Yapı Biyolojisi", "Sağlıklı Binalar", "Ekolojik Malzemeler", "İç Hava Kalitesi"],
      events: [
        {
          id: "evt-3",
          title: "Sürdürülebilir Yapı Malzemeleri Konferansı",
          date: "2025-09-10",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1581093195302-e5365c4d7a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          role: "Teknik Danışman",
        },
        {
          id: "evt-4",
          title: "Sağlıklı Binalar Online Webinar Serisi",
          date: "2026-02-05",
          type: "digital" as const,
          image: "https://images.unsplash.com/photo-1613031729579-ace1feefda4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          role: "Moderatör",
        },
      ],
    },
    {
      name: "M. Haldun Yılmaz",
      title: "Uzman - Yapı Kabuğu & Cephe",
      specialty: "Yapı Kabuğu & Cephe Mühendisliği",
      credentials: "FMT Mühendislik GM",
      image: "https://images.unsplash.com/photo-1747811854184-95f49a6d024d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Enerji verimli cephe sistemleri ve yapı kabuğu teknolojileri konusunda geniş deneyime sahiptir. Yüksek performanslı cephe çözümlerinde sektör lideridir.",
      experience: "25+ yıl cephe sistemleri ve enerji verimliliği",
      education: "İTÜ İnşaat Mühendisliği - FMT Mühendislik GM",
      topics: ["Cephe Sistemleri", "Enerji Verimliliği", "Yapı Fiziği", "Isı Yalıtımı"],
    },
    {
      name: "Murat Yurdakul",
      title: "Uzman - Doğal Taş",
      specialty: "Doğal Taş & Kalite Standartları",
      credentials: "Doğal Taş Danışmanı",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Doğal taş sektöründe 30 yılı aşkın deneyime sahip, kalite kontrol ve standartlar konusunda otorite olarak kabul edilmektedir.",
      experience: "30+ yıl doğal taş sektörü ve kalite kontrol",
      education: "Jeoloji Mühendisliği - Doğal Taş Uzmanı",
      topics: ["Doğal Taş Seçimi", "Kalite Kontrol", "CE Belgesi", "Uygulamalar"],
    },
    {
      name: "Prof. Dr. Onuralp Yücel",
      title: "Uzman - Metalurji & Malzeme",
      specialty: "Metalurji & Malzeme",
      credentials: "İTÜ Öğretim Üyesi",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Metal malzemeler ve alaşımları konusunda akademik ve endüstriyel projelerde çalışmaktadır. Yapı sektöründe kullanılan metallerin performansı üzerine araştırmalar yapmaktadır.",
      experience: "28+ yıl metalurji ve malzeme mühendisliği",
      education: "İTÜ Metalurji ve Malzeme Mühendisliği - Öğretim Üyesi",
      topics: ["Metal Malzemeler", "Alaşımlar", "Malzeme Bilimi", "Dayanıklılık Testleri"],
    },
    {
      name: "Prof. Dr. Özlem Eren",
      title: "Uzman - Yapısal Çelik",
      specialty: "Yapısal Çelik & Çelik Yapı Teknolojileri",
      credentials: "MSGSÜ Öğretim Üyesi",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Çelik yapı tasarımı ve üretimi konusunda akademik çalışmalar yürütmektedir. Depreme dayanıklı çelik yapı sistemleri konusunda uzmanlaşmıştır.",
      experience: "22+ yıl çelik yapı tasarımı ve deprem mühendisliği",
      education: "MSGSÜ Mimarlık - Öğretim Üyesi",
      topics: ["Çelik Yapı Tasarımı", "Deprem Mühendisliği", "Hafif Çelik Sistemler", "Bağlantı Detayları"],
      events: [
        {
          id: "evt-5",
          title: "Depreme Dayanıklı Yapı Sistemleri Workshop",
          date: "2025-10-22",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1768796370577-c6e8b708b980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          role: "Ana Konuşmacı",
        },
      ],
    },
    {
      name: "Prof. Dr. Seden Acun Özgünler",
      title: "Uzman - Malzeme Koruma",
      specialty: "Malzeme Koruma Teknikleri",
      credentials: "İTÜ Öğretim Üyesi",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Tarihi yapılarda kullanılan malzemelerin korunması ve restorasyonu konusunda uzmanlaşmıştır. Malzeme bozulmaları ve koruma yöntemleri üzerine çalışmaktadır.",
      experience: "26+ yıl restorasyon ve malzeme koruma",
      education: "İTÜ Mimarlık - Öğretim Üyesi",
      topics: ["Restorasyon", "Malzeme Analizi", "Koruma Teknikleri", "Tarihi Yapılar"],
    },
    {
      name: "Tekin Kahraman",
      title: "Uzman - Gastronomi Yatırımları",
      specialty: "Gastronomi Yatırımları",
      credentials: "Gastronomi Danışmanı",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Restoran ve mutfak tasarımı konusunda uzmanlaşmış, gastronomi mekanlarının fonksiyonel planlanması ve ekipman seçiminde danışmanlık vermektedir.",
      experience: "20+ yıl gastronomi mekan tasarımı ve danışmanlık",
      education: "Gastronomi ve Mutfak Sanatları",
      topics: ["Mutfak Tasarımı", "Ekipman Seçimi", "Fonksiyonel Planlama", "İşletme Konsepti"],
    },
    {
      name: "Tolga Aycı",
      title: "Uzman - Pasif Yangın Sistemleri",
      specialty: "Pasif Yangın Sistemleri",
      credentials: "Yangın Güvenliği Uzmanı",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Bina yangın güvenliği sistemleri, yangından korunma teknikleri ve mevzuat konularında danışmanlık hizmeti vermektedir.",
      experience: "17+ yıl yangın güvenliği ve pasif koruma",
      education: "Makine Mühendisliği - Yangın Güvenliği Uzmanı",
      topics: ["Yangın Güvenliği", "Pasif Koruma", "Yangın Mevzuatı", "Tahliye Planları"],
    },
    {
      name: "Tolga Dıraz",
      title: "Uzman - Korozyon Mühendisliği",
      specialty: "Korozyon Mühendisliği & Kaplama Seçimi",
      credentials: "Kimya Mühendisi",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      bio: "Metal korozyonu ve koruyucu kaplama sistemleri konusunda uzmanlaşmıştır. Endüstriyel yapılarda uzun ömürlü koruma çözümleri sunmaktadır.",
      experience: "19+ yıl korozyon kontrolü ve koruyucu kaplamalar",
      education: "Kimya Mühendisliği - Korozyon Uzmanı",
      topics: ["Korozyon Kontrolü", "Koruyucu Kaplamalar", "Metal Bakımı", "Dayanıklılık"],
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Uzman Seçin",
      description: "İhtiyacınıza uygun uzmanlık alanına sahip kişiyi belirleyin",
    },
    {
      number: "02",
      title: "Soru Sorun",
      description: "\"Uzmana Sor\" formu üzerinden sorunuzu detaylı bir şekilde iletin",
    },
    {
      number: "03",
      title: "Yanıt Alın",
      description: "Uzmanımız size kısa sürede profesyonel bir yanıt gönderecektir",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=1080&fit=crop&q=90"
          alt="Uzmanlar Heyeti"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight leading-tight">
                Dezinti & Yapı Kataloğu
                <br />
                <span className="text-[#e6a7e4]">Uzmanlar Heyeti</span>
              </h1>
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

      {/* How It Works - Interactive Steps */}
      <section className="py-40 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-white mb-6 tracking-tight">
              Nasıl Çalışır?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:bg-[#4e134c] hover:border-[#4e134c] transition-all duration-500 cursor-pointer text-center">
                  <div className="text-8xl font-semibold text-white/10 mb-6 group-hover:text-white/20 transition-colors">
                    {step.number}
                  </div>
                  <h3 className="text-3xl font-semibold text-white mb-4 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-lg text-white/70 font-light leading-relaxed group-hover:text-white transition-colors">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experts Grid - Interactive Cards */}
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
              Uzmanlarımız
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 font-light">
              Yapı ve mimarlık alanında önde gelen profesyoneller
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experts.map((expert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
                viewport={{ once: true }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                onClick={() => setSelectedExpertObj(expert)}
                className="group relative"
              >
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#4e134c] transition-all duration-500 cursor-pointer hover:shadow-2xl">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                      src={expert.image}
                      alt={expert.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-xl font-semibold text-black mb-1.5 tracking-tight">
                      {expert.name}
                    </h3>
                    <p className="text-[#4e134c] font-medium mb-2 text-base">
                      {expert.specialty}
                    </p>
                    <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                      <Building2 className="w-4 h-4 text-[#4e134c]" />
                      <span>{expert.credentials}</span>
                    </div>

                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedExpertObj(expert);
                      }}
                      className="flex items-center gap-2 text-[#4e134c] font-medium hover:gap-3 transition-all group-hover:text-[#3d0f3a] text-sm"
                    >
                      <span>Detayları Görüntüle</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ask Expert Form Section */}
      <section id="ask-expert-form" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&h=1080&fit=crop&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-3 tracking-tight">
              Uzmana Sor
            </h2>
            <p className="text-lg md:text-xl text-white/70 font-light">
              Sorularınızı bize gönderin, uzmanlarımız size en kısa sürede yanıt versin
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            onSubmit={(e) => {
              e.preventDefault();
              alert("Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.");
              setFormData({
                name: "",
                email: "",
                phone: "",
                expert: "",
                subject: "",
                message: "",
              });
            }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Name */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-1.5">
                  Adınız Soyadınız *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-10 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition-all"
                    placeholder="Ad Soyad"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-1.5">
                  E-posta Adresiniz *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-10 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition-all"
                    placeholder="ornek@email.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-1.5">
                  Telefon Numaranız
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-10 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition-all"
                    placeholder="+90 (5XX) XXX XX XX"
                  />
                </div>
              </div>

              {/* Expert Selection */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-1.5">
                  Uzman Seçimi
                </label>
                <select
                  value={formData.expert}
                  onChange={(e) => setFormData({ ...formData, expert: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition-all"
                >
                  <option value="" className="bg-gray-900">Uzman Seçiniz (İsteğe Bağlı)</option>
                  {experts.map((expert, index) => (
                    <option key={index} value={expert.name} className="bg-gray-900">
                      {expert.name} - {expert.specialty}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Subject */}
            <div className="mb-4">
              <label className="block text-white/80 text-sm font-medium mb-1.5">
                Konu *
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition-all"
                placeholder="Sorunuzun konusunu kısaca belirtin"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label className="block text-white/80 text-sm font-medium mb-1.5">
                Mesajınız *
              </label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#4e134c] focus:border-transparent transition-all resize-none"
                placeholder="Sorunuzu detaylı bir şekilde yazın..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#4e134c] text-white font-semibold py-3.5 px-6 rounded-lg hover:bg-[#3d0f3a] transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl"
            >
              <span>Gönder</span>
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.form>
        </div>
      </section>

      {/* Team Detail Modal */}
      <TeamDetailModal
        expert={selectedExpertObj}
        onClose={() => setSelectedExpertObj(null)}
      />
    </div>
  );
}