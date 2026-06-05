import { MessageCircle, Video, Calendar, User } from "lucide-react";
import { motion } from "motion/react";

export function Interviews() {
  const upcomingInterviews = [
    {
      title: "Yapı Sektöründe Yapay Zeka Uygulamaları",
      guest: "Dr. Mehmet Kaya - Teknoloji Direktörü",
      company: "Knauf",
      date: "28 Şubat 2026",
      format: "Canlı Yayın",
      platform: "YouTube & LinkedIn",
      status: "Yaklaşan",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop",
    },
    {
      title: "Sürdürülebilir Yapı Malzemeleri",
      guest: "Prof. Dr. Ayşe Demir - Akademisyen",
      company: "İTÜ İnşaat Fakültesi",
      date: "15 Mart 2026",
      format: "Panel Tartışması",
      platform: "Online",
      status: "Kayıtlar Açık",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=300&fit=crop",
    },
  ];

  const recentInterviews = [
    {
      title: "İzolasyon Teknolojilerinde Yenilikler",
      guest: "Ahmet Yılmaz",
      position: "Genel Müdür",
      company: "İzocam",
      date: "10 Şubat 2026",
      duration: "35 dk",
      views: "8.5K",
      topics: ["İnovasyon", "Teknoloji", "Sürdürülebilirlik"],
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop",
    },
    {
      title: "Dijital Dönüşüm Deneyimleri",
      guest: "Zeynep Kara",
      position: "Dijital Pazarlama Müdürü",
      company: "Weber",
      date: "5 Şubat 2026",
      duration: "42 dk",
      views: "12.3K",
      topics: ["Dijital", "Pazarlama", "Strateji"],
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=300&fit=crop",
    },
    {
      title: "Yeşil Bina Sertifikaları",
      guest: "Mimar Burak Şen",
      position: "Sürdürülebilirlik Danışmanı",
      company: "LEED AP",
      date: "28 Ocak 2026",
      duration: "38 dk",
      views: "9.8K",
      topics: ["LEED", "Sertifikasyon", "Çevre"],
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop",
    },
    {
      title: "Seramik Sektörünün Geleceği",
      guest: "Elif Arslan",
      position: "Tasarım Direktörü",
      company: "Vitra",
      date: "20 Ocak 2026",
      duration: "40 dk",
      views: "15.2K",
      topics: ["Tasarım", "Trend", "İnovasyon"],
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=300&fit=crop",
    },
    {
      title: "Enerji Verimliliği Uygulamaları",
      guest: "Müh. Deniz Kara",
      position: "Enerji Müdürü",
      company: "Baumit",
      date: "12 Ocak 2026",
      duration: "33 dk",
      views: "7.1K",
      topics: ["Enerji", "Verimlilik", "Sistem"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    },
    {
      title: "Cam Teknolojilerinde İleri Adımlar",
      guest: "Can Özkan",
      position: "Ar-Ge Müdürü",
      company: "Şişecam",
      date: "5 Ocak 2026",
      duration: "45 dk",
      views: "11.7K",
      topics: ["Teknoloji", "Ar-Ge", "İnovasyon"],
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=300&fit=crop",
    },
  ];

  const dialogSeries = [
    {
      series: "Sektör Liderleri ile Diyalog",
      description: "Sektörün öncü isimlerinin deneyim ve öngörüleri",
      episodes: "24",
      frequency: "Haftalık",
    },
    {
      series: "Teknik Sohbetler",
      description: "Uzmanlarla teknik detaylar ve uygulamalar",
      episodes: "18",
      frequency: "İki haftada bir",
    },
    {
      series: "Yenilikçi Fikirler",
      description: "Genç profesyoneller ve startup girişimcileri",
      episodes: "12",
      frequency: "Aylık",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-center justify-center -mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1920&h=1080&fit=crop&q=90"
          alt="Röportajlar"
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
                Röportajlar &
                <br />
                <span className="text-[#e6a7e4]">Söyleşiler</span>
              </h1>
              <p className="text-2xl md:text-3xl text-white mb-6 font-light">
                Sektör liderlerinin deneyim ve vizyonları
              </p>
              <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto font-light leading-relaxed">
                İlham veren hikayeler ve değerli içgörüler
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
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-[#e6a7e4]/10 rounded-xl p-6 text-center">
            <MessageCircle className="w-10 h-10 text-[#4e134c] mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 mb-1">54</div>
            <div className="text-gray-600">Toplam Röportaj</div>
          </div>
          <div className="bg-[#e6a7e4]/10 rounded-xl p-6 text-center">
            <User className="w-10 h-10 text-[#4e134c] mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 mb-1">45+</div>
            <div className="text-gray-600">Sektör Lideri</div>
          </div>
          <div className="bg-[#e6a7e4]/10 rounded-xl p-6 text-center">
            <Video className="w-10 h-10 text-[#4e134c] mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 mb-1">125K+</div>
            <div className="text-gray-600">Toplam İzlenme</div>
          </div>
          <div className="bg-[#e6a7e4]/10 rounded-xl p-6 text-center">
            <Calendar className="w-10 h-10 text-[#4e134c] mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 mb-1">3</div>
            <div className="text-gray-600">Seri Program</div>
          </div>
        </div>

        {/* Upcoming Interviews */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Yaklaşan Röportajlar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingInterviews.map((interview, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-48 overflow-hidden bg-gradient-to-br from-[#e6a7e4]/20 to-[#e6a7e4]/10 flex items-center justify-center">
                  <Video className="w-20 h-20 text-[#4e134c]" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-[#e6a7e4]/20 text-[#4e134c] px-3 py-1 rounded-full text-sm font-semibold">
                      {interview.status}
                    </span>
                    <span className="text-sm text-gray-600">{interview.format}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {interview.title}
                  </h3>
                  <div className="mb-4">
                    <p className="text-[#4e134c] font-semibold">{interview.guest}</p>
                    <p className="text-sm text-gray-600">{interview.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 mb-4">
                    <Calendar className="w-5 h-5 text-[#4e134c]" />
                    <span>{interview.date}</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    Platform: <span className="font-semibold">{interview.platform}</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-[#4e134c] to-[#6b1868] text-white py-3 rounded-lg hover:shadow-lg transition">
                    Hatırlatma Ayarla
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Interviews */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Son Yayınlanan Röportajlar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentInterviews.map((interview, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={interview.image}
                    alt={interview.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    {interview.title}
                  </h3>
                  <div className="mb-3">
                    <p className="text-[#4e134c] font-semibold text-sm">
                      {interview.guest}
                    </p>
                    <p className="text-xs text-gray-600">
                      {interview.position} - {interview.company}
                    </p>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mb-3">
                    <span>{interview.date}</span>
                    <span>{interview.duration} • {interview.views} görüntülenme</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {interview.topics.map((topic, idx) => (
                      <span
                        key={idx}
                        className="bg-[#e6a7e4]/20 text-[#4e134c] px-2 py-1 rounded text-xs"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <button className="w-full bg-gradient-to-r from-[#4e134c] to-[#6b1868] text-white py-2 rounded-lg hover:shadow-lg transition text-sm">
                    İzle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dialog Series */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Röportaj Serileri
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dialogSeries.map((series, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#e6a7e4]/10 to-[#e6a7e4]/5 rounded-xl p-8 border-2 border-[#e6a7e4]/30"
              >
                <MessageCircle className="w-12 h-12 text-[#4e134c] mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {series.series}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">{series.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bölüm Sayısı:</span>
                    <span className="font-semibold text-gray-900">
                      {series.episodes}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Yayın Sıklığı:</span>
                    <span className="font-semibold text-[#4e134c]">
                      {series.frequency}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#4e134c] via-[#6b1868] to-[#4e134c] rounded-2xl p-10 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Konuk Olmak İster misiniz?</h3>
          <p className="text-xl mb-8 text-[#e6a7e4]">
            Sektördeki deneyimlerinizi ve vizyonunuzu paylaşın
          </p>
          <button className="bg-white text-[#4e134c] px-10 py-4 rounded-lg hover:bg-[#e6a7e4]/20 transition text-lg font-semibold">
            Başvuru Yapın
          </button>
        </div>
      </div>
    </div>
  );
}