import { Link, useParams } from "react-router";
import { Calendar, MapPin, Video, Download, ArrowRight, Play } from "lucide-react";
import { EventCalendar } from "../components/event-calendar";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { GalleryLightbox } from "../components/gallery-lightbox";
import { useState } from "react";

export function EventDetail() {
  const { id } = useParams();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  // Mock data - gerçek uygulamada API'den gelecek
  const event = {
    id: id || "1",
    title: "Yapı İnovasyon Günleri 2026 - Sürdürülebilir Mimarlık",
    date: "2026-03-15",
    time: "14:00 - 18:00",
    company: {
      name: "ARTSTONE",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "Doğal taş ve yapı malzemeleri sektöründe lider firma",
    },
    type: "physical" as const,
    location: "İstanbul Kongre Merkezi, Harbiye",
    description:
      "Sürdürülebilir mimarlık ve yeşil bina uygulamaları konusunda sektörün öncü isimlerinin bir araya geldiği kapsamlı bir etkinlik. Mimari tasarımda enerji verimliliği, çevre dostu malzemeler ve gelecek nesil yapı teknolojileri masaya yatırılacak.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    speaker: {
      name: "Mehpare Evrenol",
      title: "Kurucu Mimar",
      company: "Evrenol Architects",
      bio: "20 yılı aşkın deneyimi ile sürdürülebilir mimarlık alanında Türkiye'nin önde gelen isimlerinden. Sayısız ödüllü projeye imza atmış, yeşil bina sertifikasyonları konusunda uzman.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    },
    resources: [
      { name: "Etkinlik Sunumu.pdf", size: "2.4 MB" },
      { name: "Katılımcı Listesi.xlsx", size: "145 KB" },
      { name: "Fotoğraf Arşivi.zip", size: "45 MB" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    ],
  };

  const similarEvents = [
    {
      id: "2",
      title: "Dijital Dönüşüm Webinarı",
      date: "2026-03-22",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      type: "digital" as const,
    },
    {
      id: "5",
      title: "Yeni Nesil İzolasyon Teknolojileri",
      date: "2026-04-10",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      type: "physical" as const,
    },
  ];

  const calendarEvents = [
    { date: "2026-03-15", title: event.title, type: event.type },
    ...similarEvents.map((e) => ({ date: e.date, title: e.title, type: e.type })),
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <Link to="/etkinlikler" className="text-[#4e134c] hover:underline">
            Etkinlikler
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">{event.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                        event.type === "physical"
                          ? "bg-blue-100 text-blue-700"
                          : event.type === "digital"
                          ? "bg-green-100 text-green-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {event.type === "physical" ? (
                        <MapPin className="w-4 h-4" />
                      ) : (
                        <Video className="w-4 h-4" />
                      )}
                      {event.type === "physical" ? "Fiziksel Etkinlik" : "Dijital Etkinlik"}
                    </span>
                  </div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    {event.title}
                  </h1>
                  <div className="flex flex-wrap gap-4 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      <span>
                        {new Date(event.date).toLocaleDateString("tr-TR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>•</span>
                      <span>{event.time}</span>
                    </div>
                    {event.location && (
                      <>
                        <div className="flex items-center gap-2">
                          <span>•</span>
                          <MapPin className="w-5 h-5" />
                          <span>{event.location}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="w-20 h-20 bg-white border-2 border-gray-200 rounded-xl p-2 flex items-center justify-center flex-shrink-0">
                  <ImageWithFallback
                    src={event.company.logo}
                    alt={event.company.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">{event.description}</p>
            </div>

            {/* Video Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Etkinlik Kaydı</h2>
              <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden relative group">
                <iframe
                  src={event.videoUrl}
                  title={event.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition pointer-events-none">
                  <Play className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>

            {/* Speaker Profile */}
            <div className="bg-gradient-to-br from-[#4e134c] to-[#6b1868] rounded-2xl shadow-lg p-8 text-white mb-8">
              <h2 className="text-2xl font-bold mb-6">Konuşmacı</h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 bg-white/10">
                  <ImageWithFallback
                    src={event.speaker.image}
                    alt={event.speaker.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{event.speaker.name}</h3>
                  <p className="text-[#e6a7e4] mb-1">{event.speaker.title}</p>
                  <p className="text-white/80 mb-4">{event.speaker.company}</p>
                  <p className="text-white/90 leading-relaxed">{event.speaker.bio}</p>
                  <Link
                    to="/uzmanlar"
                    className="inline-flex items-center gap-2 mt-4 text-[#e6a7e4] hover:text-white transition"
                  >
                    Tüm Uzmanları Görüntüle
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Download Resources */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Etkinlik Kaynakları
              </h2>
              <div className="space-y-3">
                {event.resources.map((resource, idx) => (
                  <button
                    key={idx}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#4e134c] rounded-lg flex items-center justify-center">
                        <Download className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-gray-900 group-hover:text-[#4e134c] transition">
                          {resource.name}
                        </div>
                        <div className="text-sm text-gray-500">{resource.size}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#4e134c] transition" />
                  </button>
                ))}
              </div>
            </div>

            {/* Gallery Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Etkinlik Fotoğrafları
              </h2>
              <div className="grid grid-cols-3 grid-rows-3 gap-4">
                {event.gallery.slice(0, 5).map((image, idx) => {
                  const isLastVisible = idx === 4;
                  const remainingCount = event.gallery.length - 5;
                  
                  return (
                    <div
                      key={idx}
                      className={`relative rounded-xl overflow-hidden bg-gray-200 hover:scale-105 transition-transform cursor-pointer ${
                        idx === 0 ? "col-span-2 row-span-2" : ""
                      }`}
                      onClick={() => openLightbox(idx)}
                    >
                      <ImageWithFallback
                        src={image}
                        alt={`Etkinlik fotoğrafı ${idx + 1}`}
                        className={`w-full h-full object-cover aspect-square`}
                      />
                      {isLastVisible && remainingCount > 0 && (
                        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors">
                          <div className="text-center">
                            <div className="text-5xl font-bold text-white mb-2">
                              +{remainingCount}
                            </div>
                            <div className="text-white text-sm font-medium">
                              Daha Fazla Fotoğraf
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Calendar */}
              <EventCalendar events={calendarEvents} />

              {/* Similar Events */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Benzer Etkinlikler
                </h3>
                <div className="space-y-4">
                  {similarEvents.map((similar) => (
                    <Link
                      key={similar.id}
                      to={`/etkinlikler/${similar.id}`}
                      className="block group"
                    >
                      <div className="aspect-video rounded-lg overflow-hidden mb-2 bg-gray-200">
                        <ImageWithFallback
                          src={similar.image}
                          alt={similar.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <h4 className="font-semibold text-gray-900 group-hover:text-[#4e134c] transition line-clamp-2 mb-1">
                        {similar.title}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {new Date(similar.date).toLocaleDateString("tr-TR", {
                          day: "numeric",
                          month: "long",
                        })}
                      </p>
                    </Link>
                  ))}
                </div>
                <Link
                  to="/etkinlikler"
                  className="mt-4 flex items-center justify-center gap-2 w-full bg-[#4e134c] text-white px-4 py-2 rounded-lg hover:bg-[#e6a7e4] hover:text-[#4e134c] transition font-semibold text-sm"
                >
                  Tüm Etkinlikler
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GalleryLightbox
        images={event.gallery}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}