import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { CheckCircle } from "lucide-react";
import { CompanyDrawer } from "../components/company-drawer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  sector: string;
  website?: string;
  status: "current" | "past";
  startYear: number;
  endYear?: number;
  relatedEvents: Array<{
    id: string;
    title: string;
    date: string;
    type: "physical" | "digital" | "podcast";
    image: string;
  }>;
}

// Animated Counter Component
function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / 2000, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, isInView]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// Company Card Component
function CompanyCard({ 
  company, 
  onClick, 
  delay = 0 
}: { 
  company: Company; 
  onClick: () => void; 
  delay?: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
      onClick={onClick}
      className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 text-left w-full"
    >
      <div className="aspect-square bg-gray-50 rounded-2xl p-6 mb-6 flex items-center justify-center overflow-hidden">
        <ImageWithFallback
          src={company.logo}
          alt={company.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      
      <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 group-hover:text-[#4e134c] transition-colors duration-300">
        {company.name}
      </h3>
      
      <p className="text-sm text-gray-500 mb-4">{company.sector}</p>
      
      {company.relatedEvents.length > 0 && (
        <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span className="text-sm text-gray-600 font-medium">
            {company.relatedEvents.length} Etkinlik
          </span>
        </div>
      )}
    </motion.button>
  );
}

export function References() {
  const [filter, setFilter] = useState<"all" | "current" | "past">("all");
  const [serviceFilter, setServiceFilter] = useState<"all" | "consultancy" | "organization">("all");
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const companies: Company[] = [
    {
      id: "1",
      name: "ARTSTONE",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "Doğal taş ve yapı malzemeleri sektöründe lider firma. 360 derece pazarlama hizmetleri ile ulusal ve uluslararası bilinirliğini artırdık.",
      sector: "Doğal Taş & Yapı Malzemeleri",
      website: "https://artstone.com.tr",
      status: "current",
      startYear: 2020,
      relatedEvents: [
        {
          id: "1",
          title: "Yapı İnovasyon Günleri 2026",
          date: "2026-03-15",
          type: "physical",
          image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400",
        },
        {
          id: "art-2",
          title: "Artstone Global Lansmanı",
          date: "2025-11-10",
          type: "physical",
          image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400",
        },
      ],
    },
    {
      id: "2",
      name: "SILKARSTONE",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "Kimyasal dayanımlı taş ürünlerde uzman. Online ve fiziksel etkinliklerle kilit profesyonellere hızlı erişim sağladık.",
      sector: "Kimyasal Dayanımlı Taş",
      status: "current",
      startYear: 2021,
      relatedEvents: [
        {
          id: "silk-1",
          title: "Silkarstone Ürün Lansmanı",
          date: "2026-02-20",
          type: "physical",
          image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400",
        },
      ],
    },
    {
      id: "3",
      name: "Weber Saint-Gobain",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "Dış cephe sistemlerinde küresel lider. Editoryal içerik ve etkinlik organizasyonlarıyla marka görünürlüğünü artırdık.",
      sector: "Dış Cephe Sistemleri",
      website: "https://weber.com.tr",
      status: "current",
      startYear: 2019,
      relatedEvents: [
        {
          id: "weber-1",
          title: "Weber Yeni Ürün Serisi Webinarı",
          date: "2026-04-05",
          type: "digital",
          image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400",
        },
      ],
    },
    {
      id: "4",
      name: "İzocam",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "İzolasyon sistemlerinde Türkiye'nin öncü markası. Medya danışmanlığı ve sosyal medya yönetimi ile dijital varlığını güçlendirdik.",
      sector: "İzolasyon Sistemleri",
      status: "current",
      startYear: 2020,
      relatedEvents: [
        {
          id: "5",
          title: "Yeni Nesil İzolasyon Teknolojileri",
          date: "2026-04-10",
          type: "physical",
          image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400",
        },
      ],
    },
    {
      id: "5",
      name: "Knauf",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "Yapı sistemlerinde global oyuncu. Yıllık pazarlama danışmanlığı ve fuar organizasyonları ile sektördeki liderliğini pekiştirdik.",
      sector: "Yapı Sistemleri",
      status: "current",
      startYear: 2019,
      relatedEvents: [],
    },
    {
      id: "6",
      name: "Vitra",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "Banyo ve seramik sektöründe öncü marka. Sosyal medya kampanyaları ve içerik üretimi ile genç kitlelere ulaşımını artırdık.",
      sector: "Seramik & Banyo",
      status: "current",
      startYear: 2022,
      relatedEvents: [],
    },
    {
      id: "7",
      name: "Sika",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "İnşaat kimyasallarında dünya lideri. 2018-2023 yılları arası yıllık danışmanlık ve etkinlik yönetimi hizmetleri verdik.",
      sector: "İnşaat Kimyasalları",
      status: "past",
      startYear: 2018,
      endYear: 2023,
      relatedEvents: [],
    },
    {
      id: "8",
      name: "Kale Seramik",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      description: "Türkiye'nin köklü seramik markası. Sosyal medya yönetimi ve içerik stratejisi ile dijital dönüşümüne destek verdik.",
      sector: "Seramik",
      status: "past",
      startYear: 2017,
      endYear: 2022,
      relatedEvents: [],
    },
  ];

  const filteredCompanies = companies.filter((company) => {
    if (filter !== "all" && company.status !== filter) return false;
    return true;
  });

  const currentCompanies = filteredCompanies.filter((c) => c.status === "current");
  const pastCompanies = filteredCompanies.filter((c) => c.status === "past");

  const handleCompanyClick = (company: Company) => {
    setSelectedCompany(company);
    setIsDrawerOpen(true);
  };

  return (
    <div className="bg-white">
      {/* Hero Section - Cinematic */}
      <section className="relative h-screen flex items-center justify-center -mt-20 overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          style={{ opacity, scale }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70 z-10" />
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&h=1080&fit=crop&q=90"
            alt="Referanslar"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight leading-tight">
              Referanslar &
              <br />
              <span className="text-[#e6a7e4]">Portföy</span>
            </h1>

            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-4 font-light max-w-4xl mx-auto leading-relaxed">
              Sektörün önde gelen markaları ile başarılı projeler
            </p>

            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
              Güven ve uzmanlık üzerine kurulu iş birlikleri
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1.5, 
            delay: 0.8, 
            repeat: Infinity, 
            repeatType: "reverse" 
          }}
        >
          <div className="w-8 h-14 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-3 bg-white rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { value: companies.length, suffix: "", label: "Toplam Referans" },
              { value: companies.filter(c => c.status === "current").length, suffix: "", label: "Aktif İşbirliği" },
              { value: 150, suffix: "+", label: "Tamamlanan Proje" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-semibold text-gray-900 mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-base md:text-lg text-gray-600 font-light">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section - Minimal Design */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Status Filters */}
            {[
              { id: "all", label: "Tümü" },
              { id: "current", label: "Güncel" },
              { id: "past", label: "Geçmiş" }
            ].map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setFilter(item.id as typeof filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full transition-all duration-300 font-medium text-sm ${
                  filter === item.id
                    ? "bg-[#4e134c] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {item.label}
              </motion.button>
            ))}

            <div className="w-px h-6 bg-gray-300 mx-2" />

            {/* Service Filters */}
            {[
              { id: "all", label: "Tüm Hizmetler" },
              { id: "consultancy", label: "Danışmanlık" },
              { id: "organization", label: "Organizasyon" }
            ].map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setServiceFilter(item.id as typeof serviceFilter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full transition-all duration-300 font-medium text-sm ${
                  serviceFilter === item.id
                    ? "bg-[#4e134c] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Current References */}
      {(filter === "all" || filter === "current") && currentCompanies.length > 0 && (
        <section className="py-32 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-2 tracking-tight">
                Güncel Referanslar
              </h2>
              <p className="text-sm text-gray-500 font-light">
                Aktif olarak çalıştığımız markalar
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentCompanies.map((company, index) => (
                <CompanyCard
                  key={company.id}
                  company={company}
                  onClick={() => handleCompanyClick(company)}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Past References */}
      {(filter === "all" || filter === "past") && pastCompanies.length > 0 && (
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-2 tracking-tight">
                Geçmiş Referanslar
              </h2>
              <p className="text-sm text-gray-500 font-light">
                Başarıyla tamamladığımız işbirlikleri
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {pastCompanies.map((company, index) => (
                <motion.div
                  key={company.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleCompanyClick(company)}
                  className="bg-white rounded-3xl p-6 shadow-sm opacity-60 hover:opacity-100 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 group"
                >
                  <div className="aspect-square bg-gray-50 rounded-2xl p-4 mb-4 flex items-center justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-300">
                    <ImageWithFallback
                      src={company.logo}
                      alt={company.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-700 text-center mb-2">
                    {company.name}
                  </h3>
                  <p className="text-sm text-gray-500 text-center">
                    {company.startYear} - {company.endYear}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Company Drawer */}
      <CompanyDrawer
        company={selectedCompany}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}