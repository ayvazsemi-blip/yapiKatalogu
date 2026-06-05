import { useParams, Link } from "react-router";
import { Calendar, ArrowLeft, Building2, Tag, Users, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ProjectDetail() {
  const { id } = useParams();

  // Mock data - gerçek uygulamada API'den gelecek
  const project = {
    id: id || "1",
    title: "İzocam Yeni Ürün Lansmanı",
    category: "Etkinlik",
    client: "İzocam",
    date: "Ocak 2026",
    heroImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=800&fit=crop&q=90",
    description: "İzocam'ın yenilikçi ürün serisinin lansmanı için düzenlenen bu etkinlik, yapı sektörünün önde gelen profesyonellerini bir araya getirdi. 250 katılımcıyla gerçekleştirilen hibrit formattaki organizasyon, hem fiziksel mekan hem de dijital platformlarda eşzamanlı olarak gerçekleştirildi.",
    challenge: "İzocam, sürdürülebilir yapı malzemeleri alanındaki yeni ürün gamını sektöre tanıtmak ve B2B müşteri kitlesiyle güçlü bir bağ kurmak istiyordu. Pandeminin getirdiği kısıtlamalar nedeniyle hem fiziksel hem dijital katılımı aynı anda sağlayabilecek bir organizasyon gerekiyordu.",
    solution: "Dezinti Tasarım Danışmanlık olarak, hibrit etkinlik konsepti ile hem İstanbul'daki fiziksel mekanda hem de canlı yayın platformunda kusursuz bir deneyim sunduk. Etkinlik öncesi ve sonrası dijital pazarlama kampanyalarıyla erişimi maksimize ettik.",
    results: [
      "250+ katılımcı (150 fiziksel, 100 dijital)",
      "3 saatlik kesintisiz canlı yayın",
      "15 farklı ürün kategorisinin tanıtımı",
      "500+ sosyal medya etkileşimi",
      "%95 katılımcı memnuniyeti",
      "25+ B2B iş görüşmesi"
    ],
    services: [
      "Etkinlik Konsept Tasarımı",
      "Mekan Düzenlemesi ve Dekorasyon",
      "Teknik Prodüksiyon (Ses, Işık, Görüntü)",
      "Canlı Yayın Altyapısı",
      "Katılımcı Yönetimi",
      "Dijital Pazarlama ve Tanıtım",
      "Etkinlik Sonrası Raporlama"
    ],
    team: [
      { role: "Proje Yöneticisi", name: "Ayşe Yılmaz" },
      { role: "Kreatif Direktör", name: "Mehmet Kaya" },
      { role: "Teknik Koordinatör", name: "Zeynep Demir" },
      { role: "Dijital Pazarlama", name: "Can Özkan" }
    ],
    tags: ["Organizasyon", "Canlı Yayın", "Lansma", "Hibrit Etkinlik", "B2B"],
    gallery: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop"
    ]
  };

  const relatedProjects = [
    {
      id: "2",
      title: "Weber Kurumsal Kimlik Yenileme",
      category: "Kurumsal Kimlik",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop"
    },
    {
      id: "3",
      title: "Vitra Sosyal Medya Kampanyası",
      category: "Sosyal Medya",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="relative h-[60vh] md:h-[70vh] bg-gray-900">
        <ImageWithFallback
          src={project.heroImage}
          alt={project.title}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Back Button */}
        <Link
          to="/portfolyo"
          className="absolute top-32 left-8 z-10 flex items-center gap-2 text-white hover:text-[#e6a7e4] transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Portfolyoya Dön</span>
        </Link>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-8 pb-16">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#4e134c] text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {project.category}
                </span>
                <span className="text-[#e6a7e4] font-medium">{project.client}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {project.title}
              </h1>
              <div className="flex items-center gap-2 text-white/90 text-lg">
                <Calendar className="w-5 h-5" />
                <span>{project.date}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          {/* Project Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Proje Hakkında</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {project.description}
                </p>
              </motion.div>

              {/* Challenge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-gray-50 rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Zorluk</h3>
                <p className="text-gray-700 leading-relaxed">
                  {project.challenge}
                </p>
              </motion.div>

              {/* Solution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-[#4e134c] rounded-2xl p-8 text-white"
              >
                <h3 className="text-2xl font-bold mb-4">Çözümümüz</h3>
                <p className="text-white/90 leading-relaxed">
                  {project.solution}
                </p>
              </motion.div>

              {/* Results */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Sonuçlar</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.results.map((result, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-[#4e134c] transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#4e134c] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{result}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Proje Görselleri</h3>
                <div className="grid grid-cols-2 gap-4">
                  {project.gallery.map((image, idx) => (
                    <div
                      key={idx}
                      className="aspect-video rounded-xl overflow-hidden bg-gray-100 hover:scale-105 transition-transform cursor-pointer"
                    >
                      <ImageWithFallback
                        src={image}
                        alt={`${project.title} - Görsel ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* Project Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-32"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">Proje Bilgileri</h3>
                
                <div className="space-y-6">
                  {/* Client */}
                  <div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                      <Building2 className="w-4 h-4" />
                      <span>Müşteri</span>
                    </div>
                    <p className="text-gray-900 font-semibold">{project.client}</p>
                  </div>

                  {/* Category */}
                  <div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                      <Tag className="w-4 h-4" />
                      <span>Kategori</span>
                    </div>
                    <p className="text-gray-900 font-semibold">{project.category}</p>
                  </div>

                  {/* Date */}
                  <div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>Tarih</span>
                    </div>
                    <p className="text-gray-900 font-semibold">{project.date}</p>
                  </div>

                  {/* Services */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Verilen Hizmetler</h4>
                    <ul className="space-y-2">
                      {project.services.map((service, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-gray-600 flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 bg-[#4e134c] rounded-full mt-1.5 flex-shrink-0" />
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Team */}
                  <div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                      <Users className="w-4 h-4" />
                      <span>Proje Ekibi</span>
                    </div>
                    <div className="space-y-2">
                      {project.team.map((member, idx) => (
                        <div key={idx} className="text-sm">
                          <p className="font-medium text-gray-900">{member.name}</p>
                          <p className="text-gray-500">{member.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Etiketler</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Related Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-t border-gray-200 pt-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Benzer Projeler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProjects.map((relatedProject) => (
                <Link
                  key={relatedProject.id}
                  to={`/proje/${relatedProject.id}`}
                  className="group"
                >
                  <div className="aspect-video rounded-xl overflow-hidden bg-gray-100 mb-4">
                    <ImageWithFallback
                      src={relatedProject.image}
                      alt={relatedProject.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <span className="inline-block text-sm text-[#4e134c] font-medium mb-2">
                    {relatedProject.category}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#4e134c] transition-colors">
                    {relatedProject.title}
                  </h3>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center bg-gradient-to-br from-[#4e134c] to-[#6b1868] rounded-3xl p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Sizin Projenizi de Hayata Geçirelim
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              25 yılı aşkın deneyimimizle projelerinize profesyonel destek sunuyoruz
            </p>
            <Link
              to="/iletisim"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#4e134c] px-8 py-4 rounded-full hover:bg-[#e6a7e4] transition-all font-semibold text-lg shadow-xl hover:shadow-2xl"
            >
              İletişime Geçin
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}