import { useState, useMemo, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { FileText, BookOpen, TrendingUp, FileBarChart, Mic, Download, Play, ExternalLink, X, Calendar, Building2, User, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useLocation } from "react-router";
import HTMLFlipBook from "react-pageflip";

type ContentType = "all" | "publication" | "whitepaper" | "trendbook" | "case-history" | "sector-report" | "podcast";

interface Content {
  id: string;
  title: string;
  description: string;
  image: string;
  type: ContentType;
  date: string;
  company?: string;
  expert?: string;
  // Action based on type
  downloadUrl?: string; // For PDFs, whitepapers, reports
  flippingBookUrl?: string; // For FlippingBook embedded content
  podcastUrl?: string; // For Spotify, Apple Podcast links
  videoUrl?: string; // For YouTube, Vimeo embeds
  externalUrl?: string; // For external links
}

// Mock data - defined outside component to prevent re-renders
const MOCK_CONTENTS: Content[] = [
  {
    id: "1",
    title: "Sürdürülebilir Yapı Malzemeleri Trendbook 2024",
    description: "2024 yılının en öne çıkan sürdürülebilir yapı malzemeleri trendlerini derledik. Karbon nötr ürünlerden döngüsel ekonomiye, yeşil sertifikasyonlardan bio-bazlı malzemelere kadar geniş bir perspektif.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop&q=80",
    type: "trendbook",
    date: "2024-01-15",
    company: "İzocam",
    expert: "Dr. Ayşe Demir",
    flippingBookUrl: "https://online.flippingbook.com/view/example", // Example URL
    downloadUrl: "/downloads/trendbook-2024.pdf"
  },
  {
    id: "2",
    title: "Enerji Verimliliği Whitepaper: Dış Cephe Sistemleri",
    description: "Binalarda enerji verimliliğinin anahtarı olan dış cephe sistemleri hakkında kapsamlı teknik rapor. Isı yalıtımından hava sızdırmazlığına, detay çözümlerinden uygulama hatalarına kadar her şey.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop&q=80",
    type: "whitepaper",
    date: "2024-02-10",
    company: "Baumit",
    expert: "Mimar Mehmet Yılmaz",
    downloadUrl: "/downloads/energy-efficiency-whitepaper.pdf"
  },
  {
    id: "3",
    title: "YapıTech Podcast #12: BIM'in Geleceği",
    description: "BIM teknolojilerinin yapı sektöründeki geleceğini konuştuk. Dijital ikizlerden yapay zeka uygulamalarına, bulut tabanlı iş birliği araçlarından entegre proje yönetimine kadar...",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=500&fit=crop&q=80",
    type: "podcast",
    date: "2024-03-05",
    expert: "Prof. Dr. Zeynep Kaya",
    podcastUrl: "https://open.spotify.com/episode/example"
  },
  {
    id: "4",
    title: "Case History: İstanbul Finans Merkezi Seramik Uygulamaları",
    description: "Türkiye'nin en yüksek binasında kullanılan seramik çözümleri ve uygulama süreçleri. Proje yönetiminden kalite kontrole, lojistikten montaj tekniklerine kadar tüm süreç detayları.",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=500&fit=crop&q=80",
    type: "case-history",
    date: "2023-11-20",
    company: "Vitra",
    expert: "İnş. Müh. Ahmet Özkan",
    flippingBookUrl: "https://online.flippingbook.com/view/example2",
    downloadUrl: "/downloads/ifm-case-study.pdf"
  },
  {
    id: "5",
    title: "Türkiye Yapı Sektörü Dijitalleşme Raporu 2024",
    description: "Türkiye yapı sektöründe dijitalleşme seviyesi, teknoloji adaptasyonu ve gelecek öngörüleri. 500+ şirket ve 2000+ profesyonelle yapılan kapsamlı araştırma.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&q=80",
    type: "sector-report",
    date: "2024-01-30",
    downloadUrl: "/downloads/digitalization-report-2024.pdf"
  },
  {
    id: "6",
    title: "Yapı Kataloğu 2024 - Dijital Yayın",
    description: "Türkiye'nin en kapsamlı yapı malzemeleri kataloğunun 2024 yılı dijital edisyonu. 10.000+ ürün, 500+ firma, 50+ kategori.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=500&fit=crop&q=80",
    type: "publication",
    date: "2024-01-01",
    flippingBookUrl: "https://online.flippingbook.com/view/yapikatalogu2024"
  },
  {
    id: "7",
    title: "Whitepaper: Akustik Konfor ve Alçı Sistemler",
    description: "İç mekanlarda akustik konforun sağlanmasında alçı sistem çözümleri. Ses yalıtımı hesaplamaları, detay çözümleri ve uygulama kılavuzu.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=500&fit=crop&q=80",
    type: "whitepaper",
    date: "2023-12-15",
    company: "Knauf",
    expert: "Dr. Can Arslan",
    downloadUrl: "/downloads/acoustic-comfort-whitepaper.pdf"
  },
  {
    id: "8",
    title: "YapıTech Podcast #15: Yapay Zeka ve İnşaat",
    description: "Yapay zekanın inşaat sektöründeki uygulamaları. Proje tasarımından şantiye yönetimine, maliyet tahmininden kalite kontrole AI çözümleri.",
    image: "https://images.unsplash.com/photo-1590650213165-d4cd3d1e8c7f?w=800&h=500&fit=crop&q=80",
    type: "podcast",
    date: "2024-02-28",
    expert: "Doç. Dr. Emre Tekin",
    podcastUrl: "https://open.spotify.com/episode/example3",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "9",
    title: "Case History: Çamlıca Kulesi Cam Sistemleri",
    description: "Çamlıca TV ve Radyo Kulesi'nde kullanılan özel cam sistemleri ve uygulama detayları. Rüzgar yüklerinden ısı kontrolüne tüm mühendislik süreci.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=500&fit=crop&q=80",
    type: "case-history",
    date: "2023-10-10",
    company: "Şişecam",
    expert: "Mimar Deniz Acar",
    downloadUrl: "/downloads/camlica-case-study.pdf"
  },
  {
    id: "10",
    title: "Renk Trendleri 2024: Mimari ve İç Mekan",
    description: "2024 yılının öne çıkan renk trendleri. Uluslararası fuarlar, tasarımcı görüşleri ve sektör analizleri ışığında derlenen kapsamlı trend raporu.",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&h=500&fit=crop&q=80",
    type: "trendbook",
    date: "2024-01-20",
    company: "Caparol",
    expert: "İç Mimar Selin Kaya",
    flippingBookUrl: "https://online.flippingbook.com/view/color-trends-2024",
    downloadUrl: "/downloads/color-trends-2024.pdf"
  },
  {
    id: "11",
    title: "Yapı Kimyasalları Sektör Raporu 2023",
    description: "Türkiye yapı kimyasalları sektörünün 2023 yılı performans analizi. Pazar büyüklüğü, segment analizleri, ithalat-ihracat verileri ve 2024 öngörüleri.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=500&fit=crop&q=80",
    type: "sector-report",
    date: "2023-12-30",
    company: "Weber",
    downloadUrl: "/downloads/construction-chemicals-report-2023.pdf"
  },
  {
    id: "12",
    title: "YapıTech Podcast #18: Net Sıfır Karbon Hedefi",
    description: "Yapı sektöründe net sıfır karbon hedefine ulaşma yol haritası. Sürdürülebilir malzemeler, enerji verimliliği ve karbon dengeleme stratejileri.",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&h=500&fit=crop&q=80",
    type: "podcast",
    date: "2024-03-12",
    company: "BASF",
    expert: "Dr. Aylin Şen",
    podcastUrl: "https://open.spotify.com/episode/example4"
  }
];

// Sample pages for FlippingBook
const TRENDBOOK_PAGES = [
  {
    title: "Sürdürülebilir Yapı Malzemeleri",
    subtitle: "Trendbook 2024",
    content: "2024 yılının en öne çıkan trendleri",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=1200&fit=crop&q=80",
    type: "cover" as const
  },
  {
    title: "İçindekiler",
    items: [
      "Karbon Nötr Ürünler",
      "Döngüsel Ekonomi",
      "Yeşil Sertifikasyonlar",
      "Bio-bazlı Malzemeler",
      "Enerji Verimliliği",
      "Gelecek Öngörüleri"
    ],
    type: "toc" as const
  },
  {
    title: "Karbon Nötr Ürünler",
    content: "Karbon nötr yapı malzemeleri, 2024'ün en önemli trendlerinden biri. Üreticiler, ürünlerinin yaşam döngüsü boyunca oluşturdukları karbon emisyonlarını ölçüyor ve dengeliyor.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=1200&fit=crop&q=80",
    stats: "% 65 artış",
    type: "content" as const
  },
  {
    title: "Döngüsel Ekonomi",
    content: "Yapı malzemelerinde döngüsel ekonomi yaklaşımı hızla yaygınlaşıyor. Geri dönüştürülmüş ve geri dönüştürülebilir malzemeler tercih ediliyor.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=1200&fit=crop&q=80",
    stats: "% 45 büyüme",
    type: "content" as const
  },
  {
    title: "Yeşil Sertifikasyonlar",
    content: "LEED, BREEAM ve DGNB gibi yeşil bina sertifikaları, projelerde standart haline geliyor. Sertifikalı ürün talebi yükseliyor.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=1200&fit=crop&q=80",
    stats: "% 80 talep artışı",
    type: "content" as const
  },
  {
    title: "Bio-bazlı Malzemeler",
    content: "Bitkisel kökenli yalıtım malzemeleri, ahşap kompozitler ve doğal boyalar gibi bio-bazlı ürünler sektörde öne çıkıyor.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=1200&fit=crop&q=80",
    stats: "% 55 artış",
    type: "content" as const
  },
  {
    title: "Enerji Verimliliği",
    content: "Yüksek performanslı yalıtım sistemleri, enerji verimli camlar ve akıllı bina sistemleri zorunlu hale geliyor.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=1200&fit=crop&q=80",
    stats: "% 70 verimlilik",
    type: "content" as const
  },
  {
    title: "2025 Öngörüleri",
    content: "Gelecek yıl sürdürülebilirlik, dijitalleşme ve dayanıklılık konularında daha fazla inovasyon bekleniyor.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=1200&fit=crop&q=80",
    type: "content" as const
  }
];

// FlippingBook Page Component
const FlipBookPage = ({ pageData, pageNumber }: { pageData: typeof TRENDBOOK_PAGES[0], pageNumber: number }) => {
  if (pageData.type === "cover") {
    return (
      <div className="w-full h-full relative overflow-hidden select-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4e134c] via-[#6b1868] to-[#8b1a89]">
          <div className="absolute inset-0 opacity-10">
            <img 
              src={pageData.image} 
              alt="" 
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        </div>
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-12">
          <div className="text-center space-y-6">
            <div className="text-xs font-light tracking-[0.3em] text-white/80 uppercase">
              Dezinti Tasarım Danışmanlık
            </div>
            <h1 className="text-5xl font-bold text-white leading-tight max-w-lg">
              {pageData.title}
            </h1>
            <div className="text-3xl font-light text-white/90">
              {pageData.subtitle}
            </div>
            <div className="w-16 h-0.5 bg-[#e6a7e4] mx-auto" />
            <p className="text-lg text-white/80 max-w-md mx-auto">
              {pageData.content}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (pageData.type === "toc") {
    return (
      <div className="w-full h-full bg-white p-10 flex flex-col overflow-hidden select-none">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-[#4e134c]">{pageData.title}</h2>
          <div className="w-12 h-1 bg-[#e6a7e4] mt-4" />
        </div>
        <div className="flex-1 space-y-3 overflow-hidden">
          {pageData.items?.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 hover:border-[#e6a7e4] transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4e134c] to-[#6b1868] text-white flex items-center justify-center font-bold flex-shrink-0">
                {index + 1}
              </div>
              <div className="flex-1 text-gray-800 font-medium text-base">
                {item}
              </div>
              <div className="text-gray-400 font-light text-sm flex-shrink-0">
                {index + 3}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center text-gray-400 text-sm mt-8 pt-4 border-t border-gray-200">
          {pageNumber}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden select-none">
      <div className="relative h-[55%] flex-shrink-0 overflow-hidden">
        <img 
          src={pageData.image} 
          alt={pageData.title} 
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {pageData.stats && (
          <div className="absolute bottom-6 left-6">
            <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-lg">
              <TrendingUp className="w-5 h-5 text-[#4e134c]" />
              <span className="text-[#4e134c] font-bold text-lg">{pageData.stats}</span>
            </div>
          </div>
        )}
      </div>
      <div className="flex-1 p-8 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-hidden">
          <h3 className="text-3xl font-bold text-[#4e134c] mb-4 line-clamp-2">
            {pageData.title}
          </h3>
          <p className="text-gray-700 leading-relaxed text-base line-clamp-4">
            {pageData.content}
          </p>
        </div>
        <div className="text-center text-gray-400 text-sm pt-4 border-t border-gray-100">
          {pageNumber}
        </div>
      </div>
    </div>
  );
};

// FlippingBook Viewer Modal
function FlippingBookModal({ 
  url, 
  isOpen, 
  onClose,
  title,
  contentType
}: { 
  url: string | undefined; 
  isOpen: boolean; 
  onClose: () => void;
  title: string;
  contentType?: ContentType;
}) {
  const bookRef = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setTotalPages(TRENDBOOK_PAGES.length);
      setCurrentPage(0);
    }
  }, [isOpen]);

  const nextPage = () => {
    if (bookRef.current) {
      bookRef.current.pageFlip().flipNext();
    }
  };

  const prevPage = () => {
    if (bookRef.current) {
      bookRef.current.pageFlip().flipPrev();
    }
  };

  const onFlip = (e: any) => {
    setCurrentPage(e.data);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/95 backdrop-blur-md z-50"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="fixed inset-0 z-50 flex flex-col p-4 md:p-8 pointer-events-none"
      >
        {/* Header */}
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between mb-6 pointer-events-auto">
          <div className="bg-white/10 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/20">
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <div className="text-sm text-white/60 mt-1">
              Sayfa {currentPage + 1} / {totalPages}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl hover:bg-white/20 border border-white/20 transition-all flex items-center justify-center group"
          >
            <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* FlipBook Container */}
        <div className="flex-1 flex items-center justify-center pointer-events-auto overflow-hidden">
          <div className="relative flex items-center justify-center">
            {/* Left Navigation Button */}
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="absolute left-[-80px] z-10 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all disabled:opacity-20 disabled:cursor-not-allowed shadow-2xl flex items-center justify-center group"
              aria-label="Önceki sayfa"
            >
              <ChevronLeft className="w-7 h-7 group-hover:-translate-x-1 transition-transform" />
            </button>

            {/* FlipBook */}
            <div className="flipbook-container" style={{ perspective: '2000px' }}>
              <HTMLFlipBook
                width={450}
                height={650}
                size="fixed"
                minWidth={350}
                maxWidth={450}
                minHeight={500}
                maxHeight={650}
                showCover={true}
                mobileScrollSupport={false}
                onFlip={onFlip}
                ref={bookRef}
                className="flipbook shadow-2xl"
                style={{}}
                startPage={0}
                drawShadow={true}
                flippingTime={800}
                usePortrait={true}
                startZIndex={0}
                autoSize={false}
                maxShadowOpacity={0.3}
                showPageCorners={true}
                disableFlipByClick={false}
                clickEventForward={true}
                useMouseEvents={true}
                swipeDistance={50}
                showSwipeHint={false}
              >
                {TRENDBOOK_PAGES.map((page, index) => (
                  <div 
                    key={index} 
                    className="page-wrapper"
                    style={{
                      backgroundColor: 'white',
                      boxShadow: '0 0 20px rgba(0,0,0,0.1)',
                      overflow: 'hidden'
                    }}
                  >
                    <FlipBookPage pageData={page} pageNumber={index + 1} />
                  </div>
                ))}
              </HTMLFlipBook>
            </div>

            {/* Right Navigation Button */}
            <button
              onClick={nextPage}
              disabled={currentPage >= totalPages - 1}
              className="absolute right-[-80px] z-10 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all disabled:opacity-20 disabled:cursor-not-allowed shadow-2xl flex items-center justify-center group"
              aria-label="Sonraki sayfa"
            >
              <ChevronRight className="w-7 h-7 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="w-full max-w-7xl mx-auto mt-6 pointer-events-auto">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-4">
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={prevPage}
                disabled={currentPage === 0}
                className="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed font-medium text-white border border-white/20 flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Önceki
              </button>
              
              <div className="flex items-center gap-3">
                <div className="text-white/60 text-sm">Sayfa</div>
                <div className="px-4 py-2 bg-white/20 rounded-lg text-white font-semibold min-w-[80px] text-center">
                  {currentPage + 1} / {totalPages}
                </div>
              </div>

              <button
                onClick={nextPage}
                disabled={currentPage >= totalPages - 1}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#4e134c] to-[#6b1868] hover:from-[#3d0f3a] hover:to-[#5a1457] transition-all disabled:opacity-30 disabled:cursor-not-allowed font-medium text-white shadow-lg flex items-center gap-2"
              >
                Sonraki
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

// Content Card Component
function ContentCard({ 
  content, 
  onClick, 
  delay = 0 
}: { 
  content: Content; 
  onClick: () => void; 
  delay?: number;
}) {
  const typeConfig = {
    "publication": { icon: BookOpen, label: "Yayın Projesi", color: "bg-blue-500" },
    "whitepaper": { icon: FileText, label: "Whitepaper", color: "bg-purple-500" },
    "trendbook": { icon: TrendingUp, label: "Trendbook", color: "bg-pink-500" },
    "case-history": { icon: FileBarChart, label: "Case History", color: "bg-green-500" },
    "sector-report": { icon: FileBarChart, label: "Sektör Raporu", color: "bg-orange-500" },
    "podcast": { icon: Mic, label: "Podcast", color: "bg-red-500" },
    "all": { icon: FileText, label: "Tümü", color: "bg-gray-500" }
  };

  const config = typeConfig[content.type];
  const Icon = config.icon;

  return (
    <motion.button
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
      onClick={onClick}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 text-left w-full"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={content.image}
          alt={content.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Type Badge */}
        <div className="absolute top-4 right-4">
          <span className={`${config.color} text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2`}>
            <Icon className="w-4 h-4" />
            {config.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 group-hover:text-[#4e134c] transition-colors duration-300 line-clamp-2">
          {content.title}
        </h3>
        
        <p className="text-gray-600 font-light mb-4 line-clamp-2">
          {content.description}
        </p>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{new Date(content.date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' })}</span>
          </div>
          {content.company && (
            <div className="flex items-center gap-1.5 text-sm text-[#4e134c]">
              <Building2 className="w-4 h-4" />
              <span>{content.company}</span>
            </div>
          )}
          {content.expert && (
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              <User className="w-4 h-4" />
              <span>{content.expert}</span>
            </div>
          )}
        </div>
      </div>
    </motion.button>
  );
}

export function Contents() {
  const [selectedType, setSelectedType] = useState<ContentType>("all");
  const [selectedCompany, setSelectedCompany] = useState<string>("all");
  const [selectedExpert, setSelectedExpert] = useState<string>("all");
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [isFlippingBookOpen, setIsFlippingBookOpen] = useState(false);
  const [isFilterVisible, setIsFilterVisible] = useState(true);
  const location = useLocation();
  const contents = MOCK_CONTENTS;

  // Track scroll position to hide/show filters
  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide filter when scrolling down past 200px, show when scrolling up or at top
      if (currentScrollY > 200 && currentScrollY > lastScrollY) {
        setIsFilterVisible(false);
      } else if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsFilterVisible(true);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-filter based on URL
  useEffect(() => {
    if (location.pathname === "/icerikler/yayinlar") {
      setSelectedType("publication");
    } else if (location.pathname === "/icerikler/multimedya") {
      setSelectedType("podcast");
    } else {
      setSelectedType("all");
    }
  }, [location.pathname]);

  // Get unique companies and experts
  const companies = useMemo(() => {
    const uniqueCompanies = new Set(contents.filter(c => c.company).map(c => c.company!));
    return Array.from(uniqueCompanies).sort();
  }, [contents]);

  const experts = useMemo(() => {
    const uniqueExperts = new Set(contents.filter(c => c.expert).map(c => c.expert!));
    return Array.from(uniqueExperts).sort();
  }, [contents]);

  // Filter contents
  const filteredContents = useMemo(() => {
    return contents.filter(content => {
      const typeMatch = selectedType === "all" || content.type === selectedType;
      const companyMatch = selectedCompany === "all" || content.company === selectedCompany;
      const expertMatch = selectedExpert === "all" || content.expert === selectedExpert;
      return typeMatch && companyMatch && expertMatch;
    });
  }, [contents, selectedType, selectedCompany, selectedExpert]);

  const filterTypes: Array<{ value: ContentType; label: string; icon: any }> = [
    { value: "all", label: "Tüm İçerikler", icon: FileText },
    { value: "publication", label: "Yayın Projeleri", icon: BookOpen },
    { value: "whitepaper", label: "Whitepaper", icon: FileText },
    { value: "trendbook", label: "Trendbook", icon: TrendingUp },
    { value: "case-history", label: "Case History", icon: FileBarChart },
    { value: "sector-report", label: "Sektör Raporları", icon: FileBarChart },
    { value: "podcast", label: "Podcast", icon: Mic }
  ];

  const handleContentClick = (content: Content) => {
    setSelectedContent(content);
    
    // If content has FlippingBook, open it immediately
    if (content.flippingBookUrl) {
      setIsFlippingBookOpen(true);
    }
  };

  const handleAction = (content: Content) => {
    if (content.flippingBookUrl) {
      setIsFlippingBookOpen(true);
    } else if (content.downloadUrl) {
      window.open(content.downloadUrl, '_blank');
    } else if (content.podcastUrl) {
      window.open(content.podcastUrl, '_blank');
    } else if (content.externalUrl) {
      window.open(content.externalUrl, '_blank');
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#4e134c]/70 via-[#6b1868]/50 to-[#4e134c]/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&h=1080&fit=crop&q=90"
          alt="İçeriklerimiz"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl font-semibold text-white mb-6 tracking-tight leading-tight">
                İçeriklerimiz
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed">
                Sektöre değer katan yayınlar, raporlar, podcast'ler ve daha fazlası
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <motion.section 
        initial={{ y: 0 }}
        animate={{ 
          y: isFilterVisible ? 0 : -300
        }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="py-16 bg-gray-50 sticky top-20 z-40 border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Type Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            {filterTypes.map((filter) => {
              const Icon = filter.icon;
              return (
                <button
                  key={filter.value}
                  onClick={() => setSelectedType(filter.value)}
                  className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${
                    selectedType === filter.value
                      ? 'bg-[#4e134c] text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Company & Expert Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Firma Filtrele</label>
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4e134c] transition-all"
              >
                <option value="all">Tüm Firmalar</option>
                {companies.map((company) => (
                  <option key={company} value={company}>{company}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Uzman Filtrele</label>
              <select
                value={selectedExpert}
                onChange={(e) => setSelectedExpert(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4e134c] transition-all"
              >
                <option value="all">Tüm Uzmanlar</option>
                {experts.map((expert) => (
                  <option key={expert} value={expert}>{expert}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 text-center">
            <span className="text-gray-600 font-light">
              <span className="font-semibold text-[#4e134c]">{filteredContents.length}</span> içerik bulundu
            </span>
          </div>
        </div>
      </motion.section>

      {/* Contents Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {filteredContents.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500 font-light">Seçili filtrelere uygun içerik bulunamadı.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredContents.map((content, index) => (
                <ContentCard
                  key={content.id}
                  content={content}
                  onClick={() => handleContentClick(content)}
                  delay={index * 0.05}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Content Detail Modal */}
      {selectedContent && !isFlippingBookOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedContent(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-4xl bg-white rounded-3xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto"
          >
            {/* Header Image */}
            <div className="relative h-64 overflow-hidden rounded-t-3xl">
              <img
                src={selectedContent.image}
                alt={selectedContent.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                onClick={() => setSelectedContent(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white transition-colors flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-900" />
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
                {selectedContent.title}
              </h2>

              <p className="text-lg text-gray-700 font-light leading-relaxed mb-6">
                {selectedContent.description}
              </p>

              {/* Meta Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-[#4e134c]" />
                    <span className="text-sm font-medium text-gray-600">Tarih</span>
                  </div>
                  <div className="text-gray-900 font-semibold">
                    {new Date(selectedContent.date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>

                {selectedContent.company && (
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-5 h-5 text-[#4e134c]" />
                      <span className="text-sm font-medium text-gray-600">İşbirliği</span>
                    </div>
                    <div className="text-gray-900 font-semibold">
                      {selectedContent.company}
                    </div>
                  </div>
                )}

                {selectedContent.expert && (
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-5 h-5 text-[#4e134c]" />
                      <span className="text-sm font-medium text-gray-600">Uzman</span>
                    </div>
                    <div className="text-gray-900 font-semibold">
                      {selectedContent.expert}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                {selectedContent.flippingBookUrl && (
                  <button
                    onClick={() => setIsFlippingBookOpen(true)}
                    className="inline-flex items-center gap-2 bg-[#4e134c] text-white px-8 py-4 rounded-full hover:bg-[#3d0f3a] transition-all font-medium shadow-lg hover:shadow-xl"
                  >
                    <BookOpen className="w-5 h-5" />
                    <span>FlippingBook ile Oku</span>
                  </button>
                )}

                {selectedContent.downloadUrl && (
                  <a
                    href={selectedContent.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#4e134c] text-white px-8 py-4 rounded-full hover:bg-[#3d0f3a] transition-all font-medium shadow-lg hover:shadow-xl"
                  >
                    <Download className="w-5 h-5" />
                    <span>İndir</span>
                  </a>
                )}

                {selectedContent.podcastUrl && (
                  <a
                    href={selectedContent.podcastUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full hover:bg-green-700 transition-all font-medium shadow-lg hover:shadow-xl"
                  >
                    <Play className="w-5 h-5" />
                    <span>Dinle (Spotify)</span>
                  </a>
                )}

                {selectedContent.videoUrl && (
                  <a
                    href={selectedContent.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-full hover:bg-red-700 transition-all font-medium shadow-lg hover:shadow-xl"
                  >
                    <Play className="w-5 h-5" />
                    <span>İzle (YouTube)</span>
                  </a>
                )}

                {selectedContent.externalUrl && (
                  <a
                    href={selectedContent.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gray-700 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all font-medium shadow-lg hover:shadow-xl"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>Dış Bağlantı</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* FlippingBook Modal */}
      <FlippingBookModal
        url={selectedContent?.flippingBookUrl}
        isOpen={isFlippingBookOpen}
        onClose={() => {
          setIsFlippingBookOpen(false);
          setSelectedContent(null);
        }}
        title={selectedContent?.title || ""}
        contentType={selectedContent?.type}
      />
    </div>
  );
}