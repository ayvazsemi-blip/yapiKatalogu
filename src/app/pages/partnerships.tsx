import { useState } from "react";
import { motion } from "motion/react";
import { Building2, Users, Handshake, ArrowRight, CheckCircle, ExternalLink, Calendar, Award } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface Partnership {
  id: string;
  name: string;
  logo: string;
  sector: string;
  partnershipType: string;
  description: string;
  detailedDescription: string;
  collaborationAreas: string[];
  startYear: number;
  highlights: string[];
  website?: string;
  status: "active" | "strategic";
}

// Partnership Card Component
function PartnershipCard({ 
  partnership, 
  onClick, 
  delay = 0 
}: { 
  partnership: Partnership; 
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
      className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 text-left w-full border border-gray-100 hover:border-[#4e134c]"
    >
      {/* Logo */}
      <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 mb-6 flex items-center justify-center overflow-hidden relative">
        <div className="absolute inset-0 bg-[#4e134c]/0 group-hover:bg-[#4e134c]/5 transition-colors duration-500"></div>
        <ImageWithFallback
          src={partnership.logo}
          alt={partnership.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 relative z-10"
        />
      </div>
      
      {/* Content */}
      <div className="space-y-3">
        <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 group-hover:text-[#4e134c] transition-colors duration-300">
          {partnership.name}
        </h3>
        
        <p className="text-sm text-[#4e134c] font-medium">{partnership.partnershipType}</p>
        <p className="text-sm text-gray-600 line-clamp-2">{partnership.description}</p>
        
        {/* Meta Info */}
        <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{partnership.startYear}+</span>
          </div>
          {partnership.status === "strategic" && (
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#4e134c]" />
              <span className="text-xs text-[#4e134c] font-medium">Stratejik</span>
            </div>
          )}
        </div>
      </div>
    </motion.button>
  );
}

// Partnership Detail Drawer
function PartnershipDrawer({ 
  partnership, 
  isOpen, 
  onClose 
}: { 
  partnership: Partnership | null; 
  isOpen: boolean; 
  onClose: () => void;
}) {
  if (!partnership) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-full md:w-[600px] lg:w-[700px] bg-white shadow-2xl z-50 overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between z-10">
          <h2 className="text-2xl font-semibold text-gray-900">İşbirliği Detayları</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center"
          >
            <span className="text-2xl text-gray-600">×</span>
          </button>
        </div>

        <div className="p-8">
          {/* Logo & Header */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 mb-8">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-white rounded-2xl p-4 shadow-sm flex-shrink-0">
                <ImageWithFallback
                  src={partnership.logo}
                  alt={partnership.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-semibold text-gray-900 mb-2">
                  {partnership.name}
                </h3>
                <p className="text-lg text-[#4e134c] font-medium mb-2">
                  {partnership.partnershipType}
                </p>
                <p className="text-gray-600">{partnership.sector}</p>
              </div>
            </div>
          </div>

          {/* Status & Year */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-[#4e134c]" />
                <span className="text-sm text-gray-600 font-medium">Başlangıç</span>
              </div>
              <div className="text-2xl font-semibold text-gray-900">{partnership.startYear}</div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-[#4e134c]" />
                <span className="text-sm text-gray-600 font-medium">Durum</span>
              </div>
              <div className="text-lg font-semibold text-[#4e134c]">
                {partnership.status === "strategic" ? "Stratejik Ortak" : "Aktif"}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">İşbirliği Hakkında</h4>
            <p className="text-gray-700 leading-relaxed font-light">
              {partnership.detailedDescription}
            </p>
          </div>

          {/* Collaboration Areas */}
          <div className="mb-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">İşbirliği Alanları</h4>
            <div className="space-y-3">
              {partnership.collaborationAreas.map((area, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#4e134c] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 font-light">{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="mb-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Öne Çıkanlar</h4>
            <div className="grid gap-4">
              {partnership.highlights.map((highlight, index) => (
                <div key={index} className="bg-gradient-to-r from-[#4e134c]/5 to-transparent rounded-xl p-4 border-l-4 border-[#4e134c]">
                  <p className="text-gray-700 font-light">{highlight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Website Link */}
          {partnership.website && (
            <a
              href={partnership.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#4e134c] text-white px-8 py-4 rounded-full hover:bg-[#3d0f3a] transition-all font-medium group"
            >
              <ExternalLink className="w-5 h-5" />
              <span>Web Sitesini Ziyaret Et</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          )}
        </div>
      </motion.div>
    </>
  );
}

export function Partnerships() {
  const [selectedPartnership, setSelectedPartnership] = useState<Partnership | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handlePartnershipClick = (partnership: Partnership) => {
    setSelectedPartnership(partnership);
    setIsDrawerOpen(true);
  };

  const partnerships: Partnership[] = [
    {
      id: "1",
      name: "İzocam",
      logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&h=400&fit=crop&q=80",
      sector: "İzolasyon Sistemleri",
      partnershipType: "Stratejik Danışmanlık Ortaklığı",
      description: "Türkiye'nin lider izolasyon çözümleri üreticisi ile kapsamlı iş birliği",
      detailedDescription: "İzocam ile 2010 yılından bu yana sürdürdüğümüz stratejik ortaklık kapsamında, ürün geliştirme süreçlerinden pazar stratejilerine, eğitim programlarından teknik dokümantasyon hazırlığına kadar geniş bir yelpazede danışmanlık hizmeti sunuyoruz. Bu işbirliği ile sektörde sürdürülebilir izolasyon çözümlerinin yaygınlaşmasına katkı sağlıyoruz.",
      collaborationAreas: [
        "Ürün geliştirme ve inovasyon danışmanlığı",
        "Pazar araştırması ve strateji geliştirme",
        "Teknik eğitim programları ve sertifikasyon",
        "Sürdürülebilirlik ve enerji verimliliği projeleri",
        "Dijital dönüşüm ve pazarlama stratejileri"
      ],
      startYear: 2010,
      highlights: [
        "500+ mimar ve mühendise yönelik teknik eğitim programları düzenledik",
        "25+ yenilikçi ürün lansmanında danışmanlık sağladık",
        "Türkiye'nin ilk karbon nötr izolasyon ürünü geliştirme sürecinde yer aldık"
      ],
      website: "https://www.izocam.com.tr",
      status: "strategic"
    },
    {
      id: "2",
      name: "Knauf",
      logo: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=400&fit=crop&q=80",
      sector: "Yapı Sistemleri",
      partnershipType: "Eğitim ve Gelişim Ortaklığı",
      description: "Küresel yapı sistemleri lideri ile eğitim ve AR-GE odaklı işbirliği",
      detailedDescription: "Knauf ile kurduğumuz ortaklık, sektördeki profesyonellerin sürekli gelişimini desteklemeye odaklanıyor. Alçı sistemlerinden akustik çözümlere, yangın güvenliği sistemlerinden sürdürülebilir yapı uygulamalarına kadar geniş bir yelpazede eğitim programları ve teknik danışmanlık hizmetleri sunuyoruz.",
      collaborationAreas: [
        "Profesyonel eğitim programları ve sertifikasyon",
        "Teknik dokümantasyon ve uygulama kılavuzları",
        "BIM içerik geliştirme ve dijital çözümler",
        "Akustik ve yangın güvenliği danışmanlığı",
        "Sürdürülebilir yapı sertifikasyon süreçleri"
      ],
      startYear: 2012,
      highlights: [
        "1000+ profesyonele alçı sistemleri eğitimi verdik",
        "Türkiye'nin ilk BIM tabanlı alçı sistem kütüphanesini oluşturduk",
        "30+ LEED ve BREEAM projesinde teknik danışmanlık sağladık"
      ],
      website: "https://www.knauf.com.tr",
      status: "strategic"
    },
    {
      id: "3",
      name: "Baumit",
      logo: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=400&fit=crop&q=80",
      sector: "Dış Cephe Sistemleri",
      partnershipType: "Teknik Danışmanlık Ortaklığı",
      description: "Avusturya merkezli dış cephe sistemleri uzmanı ile yenilikçi işbirliği",
      detailedDescription: "Baumit ile sürdürdüğümüz ortaklık, dış cephe sistemlerinde inovasyonu ve enerji verimliliğini ön plana çıkarıyor. Isı yalıtım sistemlerinden dekoratif sıvalar, renk danışmanlığından uygulama tekniklerine kadar geniş kapsamlı destek sağlıyoruz.",
      collaborationAreas: [
        "Dış cephe sistemi tasarım danışmanlığı",
        "Renk ve estetik danışmanlık hizmetleri",
        "Enerji verimliliği hesaplamaları ve optimizasyon",
        "Uygulayıcı eğitimleri ve sertifikasyon programları",
        "Teknik şartname ve detay hazırlama"
      ],
      startYear: 2015,
      highlights: [
        "200+ binada enerji verimliliği analizi gerçekleştirdik",
        "Türkiye'nin en büyük renk danışmanlığı veri tabanını oluşturduk",
        "500+ uygulayıcıya profesyonel sertifika eğitimi verdik"
      ],
      website: "https://www.baumit.com.tr",
      status: "active"
    },
    {
      id: "4",
      name: "Weber",
      logo: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=400&h=400&fit=crop&q=80",
      sector: "Yapı Kimyasalları",
      partnershipType: "Ar-Ge ve İnovasyon Ortaklığı",
      description: "Saint-Gobain Weber ile yapı kimyasalları alanında stratejik iş birliği",
      detailedDescription: "Weber ile kurduğumuz ortaklık, yapı kimyasalları sektöründe inovasyonun ve sürdürülebilirliğin öncüsü olmayı hedefliyor. Harç sistemlerinden su yalıtımına, zemin kaplamalarından tamir ve güçlendirme ürünlerine kadar geniş bir portföyde danışmanlık sunuyoruz.",
      collaborationAreas: [
        "Yeni ürün geliştirme ve test süreçleri",
        "Sürdürülebilir harç formülasyonları",
        "Uygulama teknikleri ve kalite kontrol",
        "Teknik eğitim ve sertifikasyon programları",
        "Proje bazlı özel çözüm geliştirme"
      ],
      startYear: 2013,
      highlights: [
        "15+ yenilikçi ürün formülasyonu geliştirdik",
        "Türkiye'nin ilk karbon azaltımlı harç serisinin geliştirilmesinde rol aldık",
        "300+ projeye özel teknik çözüm sunduk"
      ],
      website: "https://www.tr.weber",
      status: "strategic"
    },
    {
      id: "5",
      name: "Caparol",
      logo: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=400&fit=crop&q=80",
      sector: "Boya ve Kaplama Sistemleri",
      partnershipType: "Renk ve Estetik Danışmanlığı",
      description: "Alman boya devi ile renk bilimi ve estetik odaklı ortaklık",
      detailedDescription: "Caparol ile yürüttüğümüz işbirliği, renk bilimi, estetik danışmanlık ve sürdürülebilir boya sistemleri üzerine kurulu. Mimarlar ve iç mimarlar için renk atölyeleri düzenliyor, projelere özel renk paletleri geliştiriyoruz.",
      collaborationAreas: [
        "Mimari renk danışmanlığı ve trend analizi",
        "Sürdürülebilir boya sistemleri geliştirme",
        "Renk bilimi eğitim programları",
        "Proje bazlı renk paleti oluşturma",
        "Tarihi yapı restorasyonunda boya danışmanlığı"
      ],
      startYear: 2014,
      highlights: [
        "50+ mimarlık ofisine renk danışmanlığı workshop'ları düzenledik",
        "Türkiye'nin ilk dijital renk kütüphanesini oluşturduk",
        "100+ restorasyon projesinde özel boya formülasyonu geliştirdik"
      ],
      website: "https://www.caparol.com.tr",
      status: "active"
    },
    {
      id: "6",
      name: "Vitra",
      logo: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=400&fit=crop&q=80",
      sector: "Seramik ve Banyo",
      partnershipType: "Tasarım ve Trend Danışmanlığı",
      description: "Türkiye'nin lider banyo ve seramik markası ile tasarım odaklı ortaklık",
      detailedDescription: "Vitra ile kurduğumuz ortaklık, banyo tasarımında estetik ve fonksiyonelliği birleştirmeyi amaçlıyor. Tasarım trendlerinden su tasarrufu teknolojilerine, hijyen standartlarından erişilebilir tasarıma kadar geniş bir yelpazede çalışıyoruz.",
      collaborationAreas: [
        "Banyo tasarımı ve konsept geliştirme",
        "Su verimliliği ve sürdürülebilirlik danışmanlığı",
        "Erişilebilir banyo tasarımı standartları",
        "Mimarlara yönelik ürün eğitim programları",
        "Showroom ve sergileme konseptleri"
      ],
      startYear: 2016,
      highlights: [
        "150+ otel ve toplu konut projesinde banyo konsepti geliştirdik",
        "Türkiye'nin ilk sıfır atık banyo konseptini tasarladık",
        "Erişilebilir banyo tasarımı rehberi yayınladık"
      ],
      website: "https://www.vitra.com.tr",
      status: "strategic"
    },
    {
      id: "7",
      name: "Eczacıbaşı Yapı Ürünleri",
      logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=400&fit=crop&q=80",
      sector: "Yapı Ürünleri ve Seramik",
      partnershipType: "Kurumsal Danışmanlık Ortaklığı",
      description: "Türkiye'nin köklü sanayi grubu ile çok yönlü işbirliği",
      detailedDescription: "Eczacıbaşı Yapı Ürünleri ile sürdürdüğümüz kapsamlı ortaklık, grup şirketlerinin tamamında danışmanlık hizmeti sunmamızı sağlıyor. VitrA'dan Artema'ya, Burgbad'dan Intema'ya kadar farklı markalarda stratejik danışmanlık veriyoruz.",
      collaborationAreas: [
        "Kurumsal stratejik planlama ve danışmanlık",
        "Marka konumlandırma ve portföy yönetimi",
        "Dijital dönüşüm ve e-ticaret stratejileri",
        "Sürdürülebilirlik raporlaması ve hedef belirleme",
        "Ürün inovasyon yönetimi"
      ],
      startYear: 2011,
      highlights: [
        "5 farklı marka için yeniden konumlandırma stratejisi geliştirdik",
        "Grubun ilk sürdürülebilirlik raporunu hazırladık",
        "Digital showroom konseptini Türkiye'de ilk kez hayata geçirdik"
      ],
      website: "https://www.eczacibasiyapiurunleri.com.tr",
      status: "strategic"
    },
    {
      id: "8",
      name: "Şişecam",
      logo: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=400&fit=crop&q=80",
      sector: "Cam Sistemleri",
      partnershipType: "Teknik ve Eğitim Ortaklığı",
      description: "Türkiye'nin cam devi ile mimari cam uygulamaları ortaklığı",
      detailedDescription: "Şişecam ile yürüttüğümüz işbirliği, mimari cam uygulamalarında teknik bilginin yaygınlaştırılması ve enerji verimli cam sistemlerinin teşvik edilmesi üzerine kurulu. Mimarlar ve yapı profesyonelleri için kapsamlı eğitim programları düzenliyoruz.",
      collaborationAreas: [
        "Mimari cam seçimi ve uygulama danışmanlığı",
        "Enerji verimliliği hesaplamaları ve optimizasyon",
        "Güvenlik camı standartları ve uygulamaları",
        "Akustik cam çözümleri ve test metodolojileri",
        "Profesyonel eğitim ve sertifikasyon programları"
      ],
      startYear: 2017,
      highlights: [
        "800+ mimarı cam teknolojileri konusunda eğittik",
        "Türkiye'nin ilk cam seçim yazılımını geliştirdik",
        "50+ yüksek yapıda enerji optimizasyon danışmanlığı verdik"
      ],
      website: "https://www.sisecam.com.tr",
      status: "active"
    },
    {
      id: "9",
      name: "Kale",
      logo: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop&q=80",
      sector: "Seramik ve Banyo Mobilyaları",
      partnershipType: "Ürün Geliştirme Ortaklığı",
      description: "Kale Grubu ile inovasyon ve ürün geliştirme odaklı işbirliği",
      detailedDescription: "Kale ile kurduğumuz ortaklık, seramik ve banyo mobilyası sektöründe Ar-Ge ve ürün inovasyonuna odaklanıyor. Kullanıcı araştırmalarından tasarım süreçlerine, test aşamalarından pazarlama stratejilerine kadar tüm değer zincirinde yer alıyoruz.",
      collaborationAreas: [
        "Kullanıcı deneyimi araştırmaları",
        "Ürün tasarım ve inovasyon danışmanlığı",
        "Sürdürülebilir üretim süreçleri geliştirme",
        "Dijital showroom ve sanal gerçeklik uygulamaları",
        "Pazar araştırması ve tüketici davranış analizi"
      ],
      startYear: 2018,
      highlights: [
        "20+ yeni ürün serisinin geliştirilmesine katkı sağladık",
        "Türkiye'nin ilk sanal banyo tasarım platformunu geliştirdik",
        "1000+ kullanıcı ile deneyim araştırması gerçekleştirdik"
      ],
      website: "https://www.kale.com.tr",
      status: "active"
    },
    {
      id: "10",
      name: "Sika",
      logo: "https://images.unsplash.com/photo-1517582082532-16a092d47074?w=400&h=400&fit=crop&q=80",
      sector: "Yapı Kimyasalları ve Çözümleri",
      partnershipType: "Teknik Eğitim ve Danışmanlık",
      description: "İsviçre merkezli kimya devi ile global standartlarda işbirliği",
      detailedDescription: "Sika ile sürdürdüğümüz ortaklık, yapı kimyasalları alanında teknik bilginin geliştirilmesi ve uluslararası standartların yaygınlaştırılması misyonunu taşıyor. Su yalıtımından beton katkılarına, zemin sistemlerinden yapısal güçlendirmeye kadar geniş bir alanda çalışıyoruz.",
      collaborationAreas: [
        "Su yalıtım sistemleri teknik danışmanlığı",
        "Beton teknolojisi ve katkı maddeleri eğitimi",
        "Yapısal onarım ve güçlendirme çözümleri",
        "Teknik şartname ve detay hazırlama",
        "Uygulama eğitimleri ve sertifikasyon programları"
      ],
      startYear: 2015,
      highlights: [
        "600+ mühendis ve uygulamacıya teknik eğitim verdik",
        "Türkiye'nin en kapsamlı su yalıtım uygulama kılavuzunu hazırladık",
        "100+ restorasyon projesinde güçlendirme danışmanlığı sağladık"
      ],
      website: "https://tur.sika.com",
      status: "strategic"
    },
    {
      id: "11",
      name: "BASF",
      logo: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=400&fit=crop&q=80",
      sector: "İnşaat Kimyasalları",
      partnershipType: "İnovasyon ve Ar-Ge Ortaklığı",
      description: "Dünya kimya lideri ile sürdürülebilirlik odaklı işbirliği",
      detailedDescription: "BASF ile kurduğumuz ortaklık, kimya sektöründe sürdürülebilirlik ve inovasyonu bir araya getirmeyi hedefliyor. Beton katkı maddelerinden zemin sistemlerine, su yalıtım çözümlerinden tamir sistemlerine kadar geniş bir portföyde danışmanlık sunuyoruz.",
      collaborationAreas: [
        "Sürdürülebilir kimyasal çözümler geliştirme",
        "Karbon ayak izi azaltma stratejileri",
        "High-tech beton uygulamaları",
        "Zemin kaplama ve kaplama sistemleri",
        "Teknik eğitim ve akademik işbirlikleri"
      ],
      startYear: 2019,
      highlights: [
        "Türkiye'nin ilk karbon nötr beton projesini gerçekleştirdik",
        "25+ akademik kurum ile Ar-Ge işbirliği başlattık",
        "Sürdürülebilir kimya çözümleri veri tabanı oluşturduk"
      ],
      website: "https://www.basf.com.tr",
      status: "strategic"
    },
    {
      id: "12",
      name: "Saint-Gobain",
      logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop&q=80",
      sector: "Yapı Malzemeleri",
      partnershipType: "Global Stratejik Ortaklık",
      description: "355 yıllık global lider ile kapsamlı stratejik iş birliği",
      detailedDescription: "Saint-Gobain ile sürdürdüğümüz ortaklık, yapı malzemeleri sektörünün tüm segmentlerini kapsayan bir stratejik işbirliği. Cam çözümlerinden izolasyon sistemlerine, alçı ürünlerinden yapı kimyasallarına kadar geniş bir yelpazede danışmanlık ve eğitim hizmetleri sunuyoruz.",
      collaborationAreas: [
        "Kurumsal sürdürülebilirlik stratejileri",
        "Ürün portföyü yönetimi ve inovasyon",
        "Multi-comfort konsepti ve uygulamaları",
        "Dijital dönüşüm ve endüstri 4.0",
        "Akademik işbirlikleri ve Ar-Ge projeleri"
      ],
      startYear: 2014,
      highlights: [
        "Saint-Gobain'in Türkiye sürdürülebilirlik stratejisini geliştirdik",
        "Multi-comfort konseptini 500+ projede uyguladık",
        "10+ üniversite ile ortak Ar-Ge programları başlattık"
      ],
      website: "https://www.saint-gobain.com.tr",
      status: "strategic"
    }
  ];

  const stats = [
    {
      icon: Handshake,
      number: "12+",
      label: "Stratejik Ortak",
      description: "Sektörün lider firmaları ile güçlü işbirlikleri"
    },
    {
      icon: Users,
      number: "5000+",
      label: "Eğitim Katılımcısı",
      description: "Ortaklarımız ile düzenlediğimiz programlar"
    },
    {
      icon: Building2,
      number: "1000+",
      label: "Ortak Proje",
      description: "İşbirliği ile gerçekleştirilen başarılı projeler"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#4e134c]/70 via-[#6b1868]/50 to-[#4e134c]/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=1080&fit=crop&q=90"
          alt="İşbirliklerimiz"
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
                İşbirliklerimiz
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed">
                Sektörün lider firmalarıyla kurduğumuz güçlü ortaklıklar ve iş birlikleri
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-[#4e134c] rounded-2xl mb-6">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-4xl md:text-5xl font-semibold text-[#4e134c] mb-4">
                    {stat.number}
                  </div>
                  <div className="text-xl font-medium text-gray-900 mb-3">
                    {stat.label}
                  </div>
                  <p className="text-gray-600 font-light">
                    {stat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnerships Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
              İş Ortaklarımız
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Yapı sektörünün önde gelen firmalarıyla uzun soluklu ve değer yaratan işbirlikleri yürütüyoruz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnerships.map((partnership, index) => (
              <PartnershipCard
                key={partnership.id}
                partnership={partnership}
                onClick={() => handlePartnershipClick(partnership)}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-[#4e134c] via-[#6b1868] to-[#4e134c] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&h=1080&fit=crop&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6 tracking-tight leading-tight">
              Siz de İş Ortağımız Olun
            </h2>
            <p className="text-xl text-white/90 mb-12 font-light leading-relaxed max-w-3xl mx-auto">
              Güçlü iş birliği ağımıza katılarak sektörde fark yaratan projeler gerçekleştirin
            </p>
            <a
              href="/iletisim"
              className="inline-flex items-center gap-2 bg-white text-[#4e134c] px-10 py-5 rounded-full hover:bg-[#e6a7e4] hover:text-white transition-all text-lg font-medium shadow-xl hover:shadow-2xl"
            >
              <span>İletişime Geçin</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Partnership Detail Drawer */}
      <PartnershipDrawer
        partnership={selectedPartnership}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}