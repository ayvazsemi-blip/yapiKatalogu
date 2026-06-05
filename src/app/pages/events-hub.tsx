import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Calendar, MapPin, Video, Mic, Filter, Search, Trophy, Megaphone, MessageCircle, Newspaper } from "lucide-react";
import { EventCalendar } from "../components/event-calendar";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

type EventCategory = "all" | "innovation-days" | "physical" | "launch" | "digital" | "competition" | "interview" | "dialogue";
type TimeFilter = "upcoming" | "past";

interface Event {
  id: string;
  title: string;
  date: string;
  company: {
    name: string;
    logo: string;
  };
  category: "innovation-days" | "physical" | "launch" | "digital" | "competition" | "interview" | "dialogue";
  speaker: string;
  location?: string;
  image: string;
  isPast: boolean;
}

export function EventsHub() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("upcoming");
  const [categoryFilter, setCategoryFilter] = useState<EventCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCompany, setSelectedCompany] = useState<string>("all");
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>("all");

  // Mock data
  const events: Event[] = [
    {
      id: "1",
      title: "Yapı İnovasyon Günleri 2026 - Sürdürülebilir Mimarlık",
      date: "2026-05-15",
      company: {
        name: "ARTSTONE",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      },
      category: "innovation-days",
      speaker: "Mehpare Evrenol",
      location: "İstanbul Kongre Merkezi",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      isPast: false,
    },
    {
      id: "2",
      title: "Dijital Dönüşüm Webinarı - BIM ve Yapı Bilişimi",
      date: "2026-03-22",
      company: {
        name: "SILKARSTONE",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      },
      category: "digital",
      speaker: "Prof. Dr. Ayşe Yılmaz",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      isPast: false,
    },
    {
      id: "3",
      title: "Yeni Nesil İzolasyon Teknolojileri Lansmanı",
      date: "2026-04-10",
      company: {
        name: "İzocam",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      },
      category: "launch",
      speaker: "Mimar Selim Demir",
      location: "İzocam Showroom",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      isPast: false,
    },
    {
      id: "4",
      title: "Altın Çekül Mimarlık Yarışması 2026",
      date: "2026-06-15",
      company: {
        name: "Dezinti",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      },
      category: "competition",
      speaker: "Jüri Kurulu",
      location: "Online",
      image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      isPast: false,
    },
    {
      id: "5",
      title: "Röportaj: Sürdürülebilir Malzemeler ve Geleceğimiz",
      date: "2026-03-18",
      company: {
        name: "Weber",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      },
      category: "interview",
      speaker: "Dr. Zeynep Kara",
      image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      isPast: false,
    },
    {
      id: "6",
      title: "Diyalog & Haftaya: Yapı Sektöründe Dijitalleşme",
      date: "2026-03-25",
      company: {
        name: "Knauf",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      },
      category: "dialogue",
      speaker: "Bilal Emre Türkgeldi",
      image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      isPast: false,
    },
    {
      id: "7",
      title: "Yapı İnovasyon Günleri 2025 - Dijital Dönüşüm",
      date: "2025-05-20",
      company: {
        name: "Vitra",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      },
      category: "innovation-days",
      speaker: "Aşkın Tezuysal Çağatay",
      location: "Çırağan Sarayı",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      isPast: true,
    },
    {
      id: "8",
      title: "Yeni Seramik Koleksiyonu Tanıtımı",
      date: "2025-11-15",
      company: {
        name: "Vitra",
        logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      },
      category: "launch",
      speaker: "Tasarım Ekibi",
      location: "Vitra Showroom",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      isPast: true,
    },
  ];

  const companies = Array.from(new Set(events.map((e) => e.company.name)));
  const speakers = Array.from(new Set(events.map((e) => e.speaker)));

  const calendarEvents = events.map((event) => ({
    date: event.date,
    title: event.title,
    type: event.category === "digital" ? "digital" : event.category === "innovation-days" ? "physical" : "physical",
  }));

  const filteredEvents = events.filter((event) => {
    if (timeFilter === "upcoming" && event.isPast) return false;
    if (timeFilter === "past" && !event.isPast) return false;
    if (categoryFilter !== "all" && event.category !== categoryFilter) return false;
    if (selectedCompany !== "all" && event.company.name !== selectedCompany) return false;
    if (selectedSpeaker !== "all" && event.speaker !== selectedSpeaker) return false;
    if (
      searchQuery &&
      !event.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !event.company.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const getCategoryLabel = (category: Event["category"]) => {
    switch (category) {
      case "innovation-days":
        return "Yapı İnovasyon Günleri";
      case "physical":
        return "Fiziksel Etkinlik";
      case "launch":
        return "Lansmanlar";
      case "digital":
        return "Dijital Etkinlikler";
      case "competition":
        return "Yarışmalar";
      case "interview":
        return "Röportajlar";
      case "dialogue":
        return "Diyalog & Haftaya";
    }
  };

  const getCategoryIcon = (category: Event["category"]) => {
    switch (category) {
      case "innovation-days":
        return Trophy;
      case "physical":
        return MapPin;
      case "launch":
        return Megaphone;
      case "digital":
        return Video;
      case "competition":
        return Trophy;
      case "interview":
        return Mic;
      case "dialogue":
        return MessageCircle;
    }
  };

  const categoryOptions: Array<{ value: EventCategory; label: string; icon: any }> = [
    { value: "all", label: "Tüm Etkinlikler", icon: Calendar },
    { value: "innovation-days", label: "Yapı İnovasyon Günleri", icon: Trophy },
    { value: "physical", label: "Fiziksel Etkinlik", icon: MapPin },
    { value: "launch", label: "Lansmanlar", icon: Megaphone },
    { value: "digital", label: "Dijital Etkinlikler", icon: Video },
    { value: "competition", label: "Yarışmalar", icon: Trophy },
    { value: "interview", label: "Röportajlar", icon: Mic },
    { value: "dialogue", label: "Diyalog & Haftaya", icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner - Apple Style */}
      <section className="relative h-[70vh]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=600&fit=crop&q=90"
          alt="Etkinlikler"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-6xl font-semibold text-white mb-6 tracking-tight">Etkinliklerimiz</h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light">
                Sektörün en güncel etkinlikleri, lansmanları, yarışmaları ve daha fazlası
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Category Filter - Tıklanabilir Kutucuklar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Etkinlik Kategorileri</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {categoryOptions.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.value}
                  onClick={() => setCategoryFilter(category.value)}
                  className={`p-4 rounded-2xl transition-all text-center group ${
                    categoryFilter === category.value
                      ? "bg-[#4e134c] text-white shadow-lg scale-105"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:scale-105"
                  }`}
                >
                  <Icon className={`w-6 h-6 mx-auto mb-2 ${
                    categoryFilter === category.value ? "text-white" : "text-[#4e134c]"
                  }`} />
                  <div className={`text-xs font-medium leading-tight ${
                    categoryFilter === category.value ? "text-white" : "text-gray-700"
                  }`}>
                    {category.label}
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Secondary Filters - Firma ve Konuşmacı */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-gray-50 rounded-3xl p-8 mb-12"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Filtreler</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Time Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zaman
              </label>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value as TimeFilter)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4e134c] focus:border-transparent bg-white"
              >
                <option value="upcoming">Yaklaşan</option>
                <option value="past">Geçmiş</option>
              </select>
            </div>

            {/* Company Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Firma
              </label>
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4e134c] focus:border-transparent bg-white"
              >
                <option value="all">Tüm Firmalar</option>
                {companies.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
            </div>

            {/* Speaker Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Konuşmacı
              </label>
              <select
                value={selectedSpeaker}
                onChange={(e) => setSelectedSpeaker(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4e134c] focus:border-transparent bg-white"
              >
                <option value="all">Tüm Konuşmacılar</option>
                {speakers.map((speaker) => (
                  <option key={speaker} value={speaker}>
                    {speaker}
                  </option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ara
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Etkinlik ara..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4e134c] focus:border-transparent bg-white"
                />
              </div>
            </div>
          </div>

          {/* Active Filters Summary */}
          <div className="mt-6 flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold text-[#4e134c] text-lg">{filteredEvents.length}</span>
            <span>etkinlik bulundu</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Event Cards */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredEvents.map((event) => {
                const Icon = getCategoryIcon(event.category);
                return (
                  <Link
                    key={event.id}
                    to={`/etkinlikler/${event.id}`}
                    className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 group"
                  >
                    {/* Image */}
                    <div className="aspect-video overflow-hidden bg-gray-200">
                      <ImageWithFallback
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {/* Category Badge */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#4e134c]/10 text-[#4e134c]">
                          <Icon className="w-3.5 h-3.5" />
                          {getCategoryLabel(event.category)}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#4e134c] transition">
                        {event.title}
                      </h3>

                      {/* Date */}
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(event.date).toLocaleDateString("tr-TR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}</span>
                      </div>

                      {/* Location (if physical) */}
                      {event.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                      )}

                      {/* Company */}
                      <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg p-1.5">
                          <ImageWithFallback
                            src={event.company.logo}
                            alt={event.company.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Sponsor</div>
                          <div className="text-sm font-semibold text-gray-900">
                            {event.company.name}
                          </div>
                        </div>
                      </div>

                      {/* Speaker */}
                      <div className="mt-3 text-sm text-gray-600">
                        <span className="font-medium">Konuşmacı:</span> {event.speaker}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {filteredEvents.length === 0 && (
              <div className="bg-white rounded-2xl shadow-md p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Etkinlik Bulunamadı
                </h3>
                <p className="text-gray-600">
                  Seçtiğiniz filtrelere uygun etkinlik bulunmamaktadır.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar - Calendar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <EventCalendar
                events={calendarEvents}
                onDateClick={(date) => console.log("Clicked date:", date)}
              />

              {/* Stats */}
              <div className="mt-6 bg-white rounded-2xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-4">İstatistikler</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Toplam Etkinlik</span>
                    <span className="font-bold text-[#4e134c]">{events.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Yaklaşan</span>
                    <span className="font-bold text-green-600">
                      {events.filter((e) => !e.isPast).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Geçmiş</span>
                    <span className="font-bold text-gray-400">
                      {events.filter((e) => e.isPast).length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}