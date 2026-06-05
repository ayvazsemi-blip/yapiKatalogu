import { Rocket, Trophy, Calendar, MapPin } from "lucide-react";
import { motion } from "motion/react";

export function Launches() {
  const upcomingLaunches = [
    {
      title: "Weber Yeni Ürün Serisi Lansmanı",
      date: "25 Şubat 2026",
      location: "Hilton Hotel İstanbul",
      type: "Ürün Lansmanı",
      format: "Hibrit (Fiziksel + Dijital)",
      status: "Yaklaşan",
      description: "Dış cephe sistemlerinde yeni nesil çözümler",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    },
    {
      title: "İzocam XPS Pro Serisi",
      date: "10 Mart 2026",
      location: "Online - Canlı Yayın",
      type: "Ürün Lansmanı",
      format: "Dijital",
      status: "Kayıtlar Açık",
      description: "Gelişmiş ısı yalıtım teknolojisi",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop",
    },
  ];

  const competitions = [
    {
      title: "Genç Mimarlar Yarışması 2026",
      category: "Tasarım Yarışması",
      deadline: "30 Nisan 2026",
      theme: "Sürdürülebilir Kent Mobilyaları",
      participants: "Tüm Mimarlık Öğrencileri",
      status: "Başvurular Devam Ediyor",
    },
    {
      title: "İnovatif Yapı Çözümleri Yarışması",
      category: "İnovasyon Yarışması",
      deadline: "15 Mayıs 2026",
      theme: "Akıllı Bina Teknolojileri",
      participants: "Mühendisler ve Mimarlar",
      status: "Başvurular Devam Ediyor",
    },
    {
      title: "En İyi Restorasyon Projesi",
      category: "Proje Yarışması",
      deadline: "30 Haziran 2026",
      theme: "Kültür Varlıklarının Korunması",
      participants: "Profesyonel Mimarlar",
      status: "Başvurular Devam Ediyor",
    },
  ];

  const pastEvents = [
    {
      title: "Knauf Yeni Sistem Lansmanı",
      date: "15 Ocak 2026",
      participants: "320",
      reach: "2.5M",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
    },
    {
      title: "Baumit Sürdürülebilirlik Konferansı",
      date: "8 Ocak 2026",
      participants: "180",
      reach: "1.8M",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop",
    },
    {
      title: "Vitra Yeni Koleksiyon Tanıtımı",
      date: "20 Aralık 2025",
      participants: "250",
      reach: "3.2M",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-center justify-center -mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1920&h=1080&fit=crop&q=90"
          alt="Lansmanlar"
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
                Lansmanlar &
                <br />
                <span className="text-[#e6a7e4]">Yarışmalar</span>
              </h1>
              <p className="text-2xl md:text-3xl text-white mb-6 font-light">
                Ürün lansmanları, etkinlikler ve sektörel yarışmalar
              </p>
              <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto font-light leading-relaxed">
                Sektörün en prestijli organizasyonları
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Upcoming Launches */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Rocket className="w-8 h-8 text-[#4e134c]" />
            <h2 className="text-3xl font-bold text-gray-900">Yaklaşan Lansmanlar</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingLaunches.map((launch, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={launch.image}
                    alt={launch.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-[#e6a7e4]/20 text-[#4e134c] px-3 py-1 rounded-full text-sm font-semibold">
                      {launch.status}
                    </span>
                    <span className="bg-[#e6a7e4]/20 text-[#4e134c] px-3 py-1 rounded-full text-sm">
                      {launch.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                    {launch.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{launch.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar className="w-5 h-5 text-[#4e134c]" />
                      <span>{launch.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-5 h-5 text-[#4e134c]" />
                      <span>{launch.location}</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    Format: <span className="font-semibold">{launch.format}</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-[#4e134c] to-[#6b1868] text-white py-3 rounded-lg hover:shadow-lg transition">
                    Kayıt Ol
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Competitions */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Trophy className="w-8 h-8 text-[#4e134c]" />
            <h2 className="text-3xl font-bold text-gray-900">Aktif Yarışmalar</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {competitions.map((comp, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#e6a7e4]/10 to-[#e6a7e4]/5 rounded-xl p-6 border-2 border-[#e6a7e4]/30 hover:border-[#4e134c] transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <Trophy className="w-10 h-10 text-[#4e134c]" />
                  <span className="bg-[#e6a7e4]/20 text-[#4e134c] px-3 py-1 rounded-full text-sm font-semibold">
                    {comp.status}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {comp.title}
                </h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Kategori:</span>
                    <span className="font-semibold text-gray-900">{comp.category}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Son Başvuru:</span>
                    <span className="font-semibold text-red-600">{comp.deadline}</span>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 mb-4">
                  <p className="text-sm text-gray-600 mb-1">Tema:</p>
                  <p className="font-semibold text-gray-900">{comp.theme}</p>
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  <span className="font-semibold">Katılımcılar:</span> {comp.participants}
                </div>
                <button className="w-full bg-gradient-to-r from-[#4e134c] to-[#6b1868] text-white py-2 rounded-lg hover:shadow-lg transition">
                  Başvuru Yap
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Son Düzenlenen Lansmanlar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{event.date}</p>
                  <div className="flex justify-between text-sm">
                    <div>
                      <p className="text-gray-600">Katılımcı</p>
                      <p className="font-semibold text-[#4e134c]">{event.participants}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Erişim</p>
                      <p className="font-semibold text-[#4e134c]">{event.reach}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-[#4e134c] to-[#6b1868] rounded-2xl p-8 text-white">
            <Rocket className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Lansman Organizasyonu</h3>
            <p className="mb-6 text-[#e6a7e4]">
              Ürününüzü en etkileyici şekilde tanıtmak için profesyonel destek alın
            </p>
            <button className="bg-white text-[#4e134c] px-6 py-3 rounded-lg hover:bg-[#e6a7e4]/20 transition">
              Teklif Alın
            </button>
          </div>
          
          <div className="bg-gradient-to-br from-[#4e134c] to-[#6b1868] rounded-2xl p-8 text-white">
            <Trophy className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Yarışma Düzenleyin</h3>
            <p className="mb-6 text-[#e6a7e4]">
              Markanız için özel yarışma organizasyonu planlayalım
            </p>
            <button className="bg-white text-[#4e134c] px-6 py-3 rounded-lg hover:bg-[#e6a7e4]/20 transition">
              İletişime Geçin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}