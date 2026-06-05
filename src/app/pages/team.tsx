import { motion } from "motion/react";
import { Linkedin } from "lucide-react";
import { useState } from "react";
import { TeamDetailModal } from "../components/team-detail-modal";

export function Team() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);

  const teamMembers = [
    {
      name: "Birgül Yavuz Altın",
      title: "Kurucu & CEO",
      image: "https://images.unsplash.com/photo-1667400104797-132f6be037ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Stratejik Danışmanlık",
      bio: "Yapı sektöründe 25 yılı aşkın deneyime sahip olan Birgül Yavuz Altın, Dezinti Tasarım Danışmanlık'ın kurucusu ve CEO'sudur. Sektördeki derin bilgi birikimi ve vizyoner yaklaşımıyla şirketi sektörün lider danışmanlık firmalarından biri haline getirmiştir.",
      experience: "25+ yıl yapı sektörü ve stratejik danışmanlık",
      education: "Yıldız Teknik Üniversitesi - İşletme Yüksek Lisans",
      events: [
        {
          id: "1",
          title: "Yapı İnovasyon Günleri 2026 - Sürdürülebilir Mimarlık",
          date: "2026-03-15",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
          role: "Ana Konuşmacı",
        },
        {
          id: "2",
          title: "Dijital Dönüşüm Webinarı",
          date: "2026-02-22",
          type: "digital" as const,
          image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
          role: "Moderatör",
        },
      ],
    },
    {
      name: "Mimar Ali Demir",
      title: "Baş Mimar",
      image: "https://images.unsplash.com/photo-1599408443565-829a8dfd7e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Mimari Tasarım",
      bio: "Mimarlık alanında 18 yıllık deneyime sahip Ali Demir, çok sayıda ödüllü projeye imza atmış bir mimarıdır. Sürdürülebilir tasarım ve yenilikçi mimari çözümler konusunda uzmandır.",
      experience: "18+ yıl mimari tasarım ve proje yönetimi",
      education: "İTÜ Mimarlık Fakültesi - Yüksek Lisans",
      events: [
        {
          id: "1",
          title: "Yapı İnovasyon Günleri 2026 - Sürdürülebilir Mimarlık",
          date: "2026-03-15",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
          role: "Panelist",
        },
      ],
    },
    {
      name: "İç Mimar Elif Kaya",
      title: "İç Mimarlık Direktörü",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "İç Mekan Tasarımı",
      bio: "İç mimarlık ve mekan tasarımı alanında 15 yılı aşkın deneyime sahip Elif Kaya, estetik ve fonksiyonelliği bir araya getiren çalışmalarıyla tanınır.",
      experience: "15+ yıl iç mimarlık ve mekan tasarımı",
      education: "Mimar Sinan Güzel Sanatlar Üniversitesi",
      events: [
        {
          id: "3",
          title: "İç Mekan Tasarım Trendleri 2026",
          date: "2026-01-20",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
          role: "Ana Konuşmacı",
        },
      ],
    },
    {
      name: "Peyzaj Mimar Zeynep Şahin",
      title: "Peyzaj Uzmanı",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Peyzaj Mimarlığı",
      bio: "Peyzaj mimarlığı ve çevre tasarımı konusunda uzman Zeynep Şahin, doğal ve sürdürülebilir mekanlar yaratmada öncü çalışmalara imza atmıştır.",
      experience: "12+ yıl peyzaj mimarlığı ve çevre tasarımı",
      education: "Ankara Üniversitesi Peyzaj Mimarlığı",
    },
    {
      name: "Mühendis Mehmet Yılmaz",
      title: "Proje Mühendisi",
      image: "https://images.unsplash.com/photo-1747811854184-95f49a6d024d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Proje Yönetimi",
      bio: "Yapı mühendisliği alanında 20 yıllık deneyime sahip Mehmet Yılmaz, karmaşık projelerin başarıyla tamamlanmasında kritik rol oynamaktadır.",
      experience: "20+ yıl yapı mühendisliği ve proje yönetimi",
      education: "Boğaziçi Üniversitesi İnşaat Mühendisliği",
      events: [
        {
          id: "5",
          title: "Yeni Nesil İzolasyon Teknolojileri",
          date: "2026-04-10",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
          role: "Teknik Konuşmacı",
        },
      ],
    },
    {
      name: "Can Özkan",
      title: "Pazarlama Direktörü",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Dijital Pazarlama",
      bio: "Dijital pazarlama ve iletişim stratejileri konusunda 10 yılı aşkın deneyime sahip Can Özkan, markaların dijital dönüşümüne öncülük etmektedir.",
      experience: "10+ yıl dijital pazarlama ve marka yönetimi",
      education: "Galatasaray Üniversitesi İletişim Fakültesi",
    },
    {
      name: "Ayşe Arslan",
      title: "İçerik Yöneticisi",
      image: "https://images.unsplash.com/photo-1685002238434-62022421d250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "İçerik Stratejisi",
    },
    {
      name: "Dr. Deniz Yıldız",
      title: "AR-GE Uzmanı",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Araştırma & Geliştirme",
    },
    {
      name: "Cem Aydın",
      title: "Etkinlik Koordinatörü",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Etkinlik Yönetimi",
      events: [
        {
          id: "1",
          title: "Yapı İnovasyon Günleri 2026 - Sürdürülebilir Mimarlık",
          date: "2026-03-15",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
          role: "Etkinlik Koordinatörü",
        },
        {
          id: "2",
          title: "Dijital Dönüşüm Webinarı",
          date: "2026-02-22",
          type: "digital" as const,
          image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
          role: "Organizatör",
        },
        {
          id: "5",
          title: "Yeni Nesil İzolasyon Teknolojileri",
          date: "2026-04-10",
          type: "physical" as const,
          image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
          role: "Etkinlik Yöneticisi",
        },
      ],
    },
    {
      name: "Selin Çelik",
      title: "Dijital Medya Uzmanı",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Sosyal Medya",
    },
    {
      name: "Burak Koç",
      title: "Proje Koordinatörü",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Koordinasyon",
    },
    {
      name: "Esra Yalçın",
      title: "Görsel İletişim Tasarımcısı",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      linkedin: "https://linkedin.com",
      specialty: "Grafik Tasarım",
    },
  ];

  const values = [
    {
      title: "Sektörel Uzmanlık",
      description: "Yapı sektörünün içinden gelen profesyonellerle, gerçek deneyim sunuyoruz.",
    },
    {
      title: "Güncel Bilgi",
      description: "Sektördeki tüm gelişmeleri yakından takip edip, projelere aktarıyoruz.",
    },
    {
      title: "Güçlü Network",
      description: "Geniş profesyonel ağımızla, doğru bağlantıları kuruyoruz.",
    },
    {
      title: "Sonuç Odaklı",
      description: "Her projede ölçülebilir başarı için çalışıyoruz.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop&q=90"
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
                Ekibimiz
              </h1>
              <p className="text-2xl md:text-3xl text-white mb-6 font-light">
                Sektörde uzman ekibimizle tanışın!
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

      {/* Team Grid - Interactive Cards */}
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
              Profesyonel Ekip
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 font-light mb-6">
              Mimarlık, iç mimarlık, peyzaj ve yapı sektöründeki uzmanlarımız
            </p>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-4xl mx-auto">
              Dezinti Tasarım Danışmanlık ekibi; mimarlar, iç mimarlar ve yapı sektöründe aktif rol alan
              profesyonellerden oluşur. Yapı sektörünü sadece dışarıdan izleyen değil, sektörün içinde
              bizzat gelişen bir ekip olarak; güncel bilgi, saha deneyimi ve güçlü profesyonel bağlarımızla
              projelere de��er katıyoruz.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
                viewport={{ once: true }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                onClick={() => setSelectedMember(member)}
                className="group relative cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-gray-100">
                  {/* Image */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <motion.div
                      initial={{ y: 10, opacity: 0.8 }}
                      animate={{
                        y: hoveredIndex === index ? 0 : 10,
                        opacity: hoveredIndex === index ? 1 : 0.8,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-2xl font-semibold text-white mb-1 tracking-tight">
                        {member.name}
                      </h3>
                      <p className="text-[#4e134c] bg-white/90 backdrop-blur-sm inline-block px-3 py-1 rounded-full text-sm font-medium mb-2">
                        {member.title}
                      </p>
                      <p className="text-sm text-white/80 font-light mb-4">
                        {member.specialty}
                      </p>
                      
                      {/* View Details Button */}
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMember(member);
                        }}
                        className="inline-flex items-center gap-2 bg-[#4e134c] text-white px-4 py-2 rounded-full hover:bg-white hover:text-[#4e134c] transition-all text-sm font-medium"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{
                          opacity: hoveredIndex === index ? 1 : 0,
                          y: hoveredIndex === index ? 0 : 10,
                        }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        <Linkedin className="w-4 h-4" />
                        <span>Detayları Görüntüle</span>
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section - Interactive Grid */}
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
              Değerlerimiz
            </h2>
            <p className="text-xl md:text-2xl text-white/80 font-light">
              Ekibimizi bir arada tutan prensipler
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-[#4e134c] hover:border-[#4e134c] transition-all duration-500 cursor-pointer"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-[#4e134c] rounded-2xl mb-6 group-hover:bg-white group-hover:scale-110 transition-all duration-500">
                  <span className="text-2xl font-semibold text-white group-hover:text-[#4e134c]">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4 tracking-tight">
                  {value.title}
                </h3>
                <p className="text-lg text-white/70 font-light leading-relaxed group-hover:text-white transition-colors">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section - Clean Typography */}
      <section className="py-40 bg-[#f5f5f7]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-black mb-12 tracking-tight">
              Profesyonel Ekibimiz
            </h2>
            <p className="text-xl md:text-2xl text-gray-900 font-light leading-relaxed mb-6">
              Mimarlık, iç mimarlık, peyzaj tasarımı ve yapı sektöründeki deneyimli profesyonellerimizle
              projelerinize değer katıyoruz.
            </p>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              Her ekip üyemiz, sektörün dinamiklerini bilen ve güncel gelişmeleri yakından takip eden
              uzmanlardan oluşmaktadır.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Detail Modal */}
      <TeamDetailModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </div>
  );
}