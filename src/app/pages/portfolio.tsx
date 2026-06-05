import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router";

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

// Project Card Component
function ProjectCard({ 
  project, 
  delay = 0,
  index = 0
}: { 
  project: any; 
  delay?: number;
  index?: number;
}) {
  return (
    <Link to={`/projeler/${index + 1}`}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
        className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
      >
        <div className="relative h-64 overflow-hidden bg-gray-100">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute top-6 right-6">
            <span className="bg-white/95 backdrop-blur-sm text-[#4e134c] px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Calendar className="w-4 h-4" />
            <span>{project.date}</span>
            <span className="text-gray-300">•</span>
            <span className="text-[#4e134c] font-medium">{project.client}</span>
          </div>

          <h3 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-[#4e134c] transition-colors duration-300">
            {project.title}
          </h3>

          <p className="text-gray-600 mb-6 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag: string, idx: number) => (
              <span
                key={idx}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="group/btn flex items-center gap-2 text-[#4e134c] hover:text-[#e6a7e4] font-semibold transition-colors duration-300">
            Detayları Gör
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const categories = [
    "Tümü",
    "Tasarım",
    "Etkinlik",
    "Dijital Kampanya",
    "Kurumsal Kimlik",
    "Sosyal Medya",
  ];

  const projects = [
    {
      title: "İzocam Yeni Ürün Lansmanı",
      category: "Etkinlik",
      client: "İzocam",
      date: "Ocak 2026",
      description: "250 katılımcılı hibrit etkinlik organizasyonu ve dijital canlı yayın",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
      tags: ["Organizasyon", "Canlı Yayın", "Lansma"],
    },
    {
      title: "Weber Kurumsal Kimlik Yenileme",
      category: "Kurumsal Kimlik",
      client: "Weber",
      date: "Aralık 2025",
      description: "Marka kimliği güncelleme, katalog tasarımı ve kurumsal kılavuz",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      tags: ["Logo", "Katalog", "Tasarım"],
    },
    {
      title: "Vitra Sosyal Medya Kampanyası",
      category: "Sosyal Medya",
      client: "Vitra",
      date: "Kasım 2025",
      description: "6 aylık entegre sosyal medya kampanyası - 2M+ erişim",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
      tags: ["Instagram", "LinkedIn", "Kampanya"],
    },
    {
      title: "Knauf Ürün Kataloğu 2026",
      category: "Tasarım",
      client: "Knauf",
      date: "Ekim 2025",
      description: "380 sayfalık kapsamlı ürün kataloğu tasarımı ve basımı",
      image: "https://images.unsplash.com/photo-1586281010691-7f3dde6c9b6f?w=600&h=400&fit=crop",
      tags: ["Katalog", "Print", "Editorial"],
    },
    {
      title: "Yapı İnovasyon Günleri 2025",
      category: "Etkinlik",
      client: "Multi-Brand",
      date: "Eylül 2025",
      description: "3 günlük sektörel etkinlik - 15 marka, 1000+ katılımcı",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop",
      tags: ["Konferans", "Networking", "Etkinlik"],
    },
    {
      title: "Baumit Dijital Dönüşüm",
      category: "Dijital Kampanya",
      client: "Baumit",
      date: "Ağustos 2025",
      description: "Web sitesi yenileme, SEO optimizasyonu ve içerik stratejisi",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tags: ["Web", "SEO", "Dijital"],
    },
    {
      title: "Şişecam Ürün Tanıtım Filmi",
      category: "Dijital Kampanya",
      client: "Şişecam",
      date: "Temmuz 2025",
      description: "3 dakikalık ürün tanıtım filmi prodüksiyonu",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop",
      tags: ["Video", "Prodüksiyon", "Tanıtım"],
    },
    {
      title: "Sika Sosyal Medya Yönetimi",
      category: "Sosyal Medya",
      client: "Sika",
      date: "2025 Yıllık",
      description: "Tam kapsamlı sosyal medya yönetimi ve içerik üretimi",
      image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=400&fit=crop",
      tags: ["Community Management", "İçerik", "Strateji"],
    },
    {
      title: "Caparol Fuar Standı Tasarımı",
      category: "Tasarım",
      client: "Caparol",
      date: "Haziran 2025",
      description: "120m² fuar standı tasarımı ve uygulama",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
      tags: ["Stand", "Fuar", "3D Tasarım"],
    },
  ];

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "all") return true;
    return project.category === selectedCategory;
  });

  const partnerships = [
    { name: "Turkish Build", description: "Fuar Organizasyon Ortağı", logo: "https://images.unsplash.com/photo-1581626216082-f8497d54e0a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NzA1MTE0NjN8MA&ixlib=rb-4.1.0&q=80&w=400" },
    { name: "Yapı Dergisi", description: "Medya Ortağı", logo: "https://images.unsplash.com/photo-1757862351345-c7957a8c8756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBtYWdhemluZSUyMGxvZ298ZW58MXx8fHwxNzcwNTExNDYzfDA&ixlib=rb-4.1.0&q=80&w=400" },
    { name: "İMO İstanbul", description: "Kurumsal İşbirliği", logo: "https://images.unsplash.com/photo-1622294172324-5d95fecd7bfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkZSUyMG9yZ2FuaXphdGlvbiUyMGVtYmxlbXxlbnwxfHx8fDE3NzA1MTE0Njh8MA&ixlib=rb-4.1.0&q=80&w=400" },
    { name: "Türkiye İMSAD", description: "Sektörel İşbirliği", logo: "https://images.unsplash.com/photo-1581626216082-f8497d54e0a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NzA1MTE0NjN8MA&ixlib=rb-4.1.0&q=80&w=400" },
    { name: "YEM", description: "Eğitim Ortaklığı", logo: "https://images.unsplash.com/photo-1721441906254-b5d28d9114f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBpbnN0aXR1dGlvbiUyMGxvZ298ZW58MXx8fHwxNzcwNTExNDY1fDA&ixlib=rb-4.1.0&q=80&w=400" },
    { name: "İZODER", description: "Dernek İşbirliği", logo: "https://images.unsplash.com/photo-1717548377129-531fe7dcd3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc3NvY2lhdGlvbiUyMGxvZ298ZW58MXx8fHwxNzcwNTExNDY1fDA&ixlib=rb-4.1.0&q=80&w=400" },
    { name: "Build Expo", description: "Etkinlik Ortağı", logo: "https://images.unsplash.com/photo-1581626216082-f8497d54e0a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NzA1MTE0NjN8MA&ixlib=rb-4.1.0&q=80&w=400" },
  ];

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
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=90"
            alt="Portfolyo"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-8 tracking-tight leading-[0.95]">
              Portfolyomuz &
              <br />
              <span className="text-[#e6a7e4]">İşbirliklerimiz</span>
            </h1>

            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-4 font-light max-w-4xl mx-auto leading-relaxed">
              Başarılı projeler ve güçlü iş birlikleri
            </p>

            <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
              Her proje, yeni bir başarı hikayesi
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

      {/* Filter Section */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() =>
                  setSelectedCategory(category === "Tümü" ? "all" : category)
                }
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-3 rounded-full transition-all duration-500 font-medium text-sm ${
                  (selectedCategory === "all" && category === "Tümü") ||
                  selectedCategory === category
                    ? "bg-gradient-to-r from-[#4e134c] to-[#6b1868] text-white shadow-lg shadow-[#4e134c]/20"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-gray-900 mb-4 tracking-tight">
              Projelerimiz
            </h2>
            <p className="text-xl text-gray-600 font-light">
              {filteredProjects.length} proje gösteriliyor
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={index} project={project} delay={index * 0.1} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-gray-900 mb-6 tracking-tight">
              Portfolyo İstatistikleri
            </h2>
            <p className="text-xl text-gray-600 font-light">
              Sayılarla başarı hikayemiz
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {[
              { value: 150, suffix: "+", label: "Tamamlanan Proje" },
              { value: 50, suffix: "+", label: "Mutlu Müşteri" },
              { value: 25, suffix: "+", label: "Ödül & Başarı" },
              { value: 100, suffix: "%", label: "Müşteri Memnuniyeti" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-semibold bg-gradient-to-br from-[#4e134c] to-[#6b1868] bg-clip-text text-transparent mb-3">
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

      {/* Partnerships Section */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-gray-900 mb-4 tracking-tight">
              İşbirliklerimiz
            </h2>
            <p className="text-xl text-gray-600 font-light">
              Sektörün önde gelen kurumları ile güçlü bağlar
            </p>
          </motion.div>

          {/* Infinite Scroll Container */}
          <div className="relative">
            <div className="flex overflow-hidden">
              {/* Duplicate the array for seamless loop */}
              <motion.div
                animate={{ x: [0, -100 * partnerships.length] }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 30,
                    ease: "linear",
                  },
                }}
                className="flex gap-6 flex-shrink-0"
              >
                {[...partnerships, ...partnerships].map((partner, index) => (
                  <div
                    key={index}
                    className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 w-48 h-48 flex-shrink-0 flex items-center justify-center overflow-hidden"
                  >
                    {/* Logo Image - Always Visible */}
                    <div className="absolute inset-0 flex items-center justify-center p-8 transition-opacity duration-500 group-hover:opacity-0">
                      <img 
                        src={partner.logo} 
                        alt={partner.name}
                        className="w-full h-full object-contain filter grayscale opacity-70"
                      />
                    </div>
                    
                    {/* Info - Shown on Hover */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#4e134c] to-[#6b1868]">
                      <h3 className="text-lg font-semibold text-white mb-2 text-center">
                        {partner.name}
                      </h3>
                      <p className="text-sm text-[#4e134c] font-light text-center">
                        {partner.description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-gradient-to-br from-[#4e134c] via-[#6b1868] to-[#4e134c] rounded-[3rem] p-12 md:p-20 text-center overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#e6a7e4]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 tracking-tight">
                  Projenizi
                  <br />
                  Gerçekleştirelim
                </h2>
                <p className="text-xl md:text-2xl text-[#e6a7e4] mb-12 font-light max-w-2xl mx-auto">
                  Bir sonraki başarı hikayesi sizin olsun
                </p>

                <button className="group inline-flex items-center gap-3 bg-white text-[#4e134c] px-10 py-5 rounded-full hover:bg-[#e6a7e4] hover:text-white transition-all duration-500 font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105">
                  Projeni Anlat
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}