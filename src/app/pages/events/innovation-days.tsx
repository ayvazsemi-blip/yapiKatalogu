import { Calendar, MapPin, Users, Award, Clock, Ticket } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";

export function InnovationDays() {
  const upcomingEvent = {
    title: "Yapı İnovasyon Günleri 2026",
    date: "15-17 Mayıs 2026",
    location: "İstanbul Kongre Merkezi",
    description: "Yapı sektörünün en büyük inovasyon ve networking etkinliği",
    expectedParticipants: "1500+",
    speakers: "75+",
    brands: "25+",
    workshops: "12",
  };

  const program = [
    {
      day: "1. Gün - 15 Mayıs",
      theme: "Dijital Dönüşüm ve Akıllı Yapılar",
      sessions: [
        { time: "09:00-10:30", title: "Açılış Konferansı", speaker: "Sektör Liderleri" },
        { time: "11:00-12:30", title: "Akıllı Bina Teknolojileri", speaker: "Prof. Dr. Ali Çelik" },
        { time: "13:30-15:00", title: "IoT ve Otomasyon", speaker: "Mimar Selin Yıldız" },
        { time: "15:30-17:00", title: "Panel: Dijital Geleceğimiz", speaker: "Çeşitli Konuşmacılar" },
      ],
    },
    {
      day: "2. Gün - 16 Mayıs",
      theme: "Sürdürülebilirlik ve Yeşil Binalar",
      sessions: [
        { time: "09:00-10:30", title: "Sürdürülebilir Malzemeler", speaker: "Dr. Aylin Ateş" },
        { time: "11:00-12:30", title: "Enerji Verimliliği", speaker: "Müh. Deniz Kara" },
        { time: "13:30-15:00", title: "Yeşil Bina Sertifikaları", speaker: "Mimar Burak Şen" },
        { time: "15:30-17:00", title: "Atölye: LEED Uygulamaları", speaker: "Uzman Ekip" },
      ],
    },
    {
      day: "3. Gün - 17 Mayıs",
      theme: "İnovasyon ve Gelecek",
      sessions: [
        { time: "09:00-10:30", title: "Yeni Nesil Malzemeler", speaker: "Müh. Kemal Öztürk" },
        { time: "11:00-12:30", title: "Yapı Sektöründe Yapay Zeka", speaker: "Ahmet Yılmaz" },
        { time: "13:30-15:00", title: "Startup Sahne", speaker: "Girişimciler" },
        { time: "15:30-17:00", title: "Kapanış ve Ödül Töreni", speaker: "Organizasyon Kurulu" },
      ],
    },
  ];

  const sponsors = [
    { name: "İzocam", level: "Platinum" },
    { name: "Knauf", level: "Platinum" },
    { name: "Weber", level: "Gold" },
    { name: "Vitra", level: "Gold" },
    { name: "Baumit", level: "Silver" },
    { name: "Şişecam", level: "Silver" },
  ];

  const previousEditions = [
    { year: "2025", participants: "1200", speakers: "60", satisfaction: "%95" },
    { year: "2024", participants: "980", speakers: "52", satisfaction: "%93" },
    { year: "2023", participants: "850", speakers: "45", satisfaction: "%91" },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-center justify-center -mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=1080&fit=crop&q=90"
          alt="Yapı İnovasyon Günleri"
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
                Yapı İnovasyon
                <br />
                <span className="text-[#e6a7e4]">Günleri</span>
              </h1>
              <p className="text-2xl md:text-3xl text-white mb-6 font-light">
                Sektörün en büyük inovasyon ve networking etkinliği
              </p>
              <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto font-light leading-relaxed">
                15-17 Mayıs 2026 • İstanbul Kongre Merkezi
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-[#e6a7e4]/10 rounded-xl p-6 text-center">
            <Users className="w-10 h-10 text-[#4e134c] mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {upcomingEvent.expectedParticipants}
            </div>
            <div className="text-gray-600">Katılımcı</div>
          </div>
          <div className="bg-[#e6a7e4]/10 rounded-xl p-6 text-center">
            <Award className="w-10 h-10 text-[#4e134c] mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {upcomingEvent.speakers}
            </div>
            <div className="text-gray-600">Konuşmacı</div>
          </div>
          <div className="bg-[#e6a7e4]/10 rounded-xl p-6 text-center">
            <Ticket className="w-10 h-10 text-[#4e134c] mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {upcomingEvent.brands}
            </div>
            <div className="text-gray-600">Marka</div>
          </div>
          <div className="bg-[#e6a7e4]/10 rounded-xl p-6 text-center">
            <Clock className="w-10 h-10 text-[#4e134c] mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {upcomingEvent.workshops}
            </div>
            <div className="text-gray-600">Atölye</div>
          </div>
        </div>

        {/* Program */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Etkinlik Programı
          </h2>
          <div className="space-y-8">
            {program.map((day, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-[#4e134c] to-[#6b1868] p-6 text-white">
                  <h3 className="text-2xl font-bold mb-1">{day.day}</h3>
                  <p className="text-[#e6a7e4]">{day.theme}</p>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {day.sessions.map((session, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-4 pb-4 border-b border-gray-200 last:border-0"
                      >
                        <div className="flex-shrink-0 w-24 text-[#4e134c] font-semibold">
                          {session.time}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {session.title}
                          </h4>
                          <p className="text-sm text-gray-600">{session.speaker}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sponsors */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Sponsorlarımız
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {sponsors.map((sponsor, index) => (
              <div
                key={index}
                className={`rounded-xl p-6 text-center ${
                  sponsor.level === "Platinum"
                    ? "bg-gradient-to-br from-gray-300 to-gray-500"
                    : sponsor.level === "Gold"
                    ? "bg-gradient-to-br from-yellow-300 to-yellow-600"
                    : "bg-gradient-to-br from-gray-200 to-gray-400"
                } text-white`}
              >
                <div className="text-sm font-semibold mb-2">{sponsor.level}</div>
                <div className="text-2xl font-bold">{sponsor.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Previous Editions */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Geçmiş Etkinlikler
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previousEditions.map((edition, index) => (
              <Link
                key={index}
                to="/etkinlikler/7"
                className="bg-gray-50 rounded-xl p-8 hover:bg-[#e6a7e4]/10 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="text-4xl font-bold text-[#4e134c] mb-4 text-center group-hover:scale-110 transition-transform">
                  {edition.year}
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Katılımcı:</span>
                    <span className="font-semibold text-gray-900">
                      {edition.participants}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Konuşmacı:</span>
                    <span className="font-semibold text-gray-900">
                      {edition.speakers}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Memnuniyet:</span>
                    <span className="font-semibold text-green-600">
                      {edition.satisfaction}
                    </span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 text-center text-sm text-[#4e134c] font-medium group-hover:text-[#3d0f3a]">
                  Detayları Görüntüle →
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#4e134c] via-[#6b1868] to-[#4e134c] rounded-2xl p-10 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Etkinliğe Katılın</h3>
          <p className="text-xl mb-8 text-[#e6a7e4]">
            Erken kayıt fırsatlarından yararlanın - Sınırlı kontenjan!
          </p>
          <button className="bg-white text-[#4e134c] px-10 py-4 rounded-lg hover:bg-[#e6a7e4]/20 transition text-lg font-semibold">
            Kayıt Formu
          </button>
        </div>
      </div>
    </div>
  );
}