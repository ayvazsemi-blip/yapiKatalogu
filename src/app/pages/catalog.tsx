import { motion } from "motion/react";
import { ExternalLink, Award, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";
const yapiKataloguImage = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&fit=crop&q=80";
const altinCekulImage = "https://images.unsplash.com/photo-1541888086050-48206d289ff1?w=800&fit=crop&q=80";

export function Catalog() {
  const [hoveredBrand, setHoveredBrand] = useState<number | null>(null);

  const brands = [
    {
      name: "Yapı Kataloğu",
      description: "Yapı sektörünün en kapsamlı ürün ve hizmet kataloğu platformu",
      tagline: "Türkiye'nin yapı sektörü dijital vitrini",
      url: "https://www.yapikatalogu.com/",
      image: yapiKataloguImage,
      icon: BookOpen,
      detailedDescription: "YAPI KATALOĞU, Türkiye'nin 1973 yılından beri yayımda olan ve yapı malzemeleri alanında, çok önemli bir boşluğu doldurmuş ilk ve tek malzeme kataloğudur. 2006 yılına kadar 2 yılda bir yayımlanan Katalog, bu yıldan itibaren her yıl yayımlanmıştır. 1983 yılında Türkçe ve İngilizce olarak ayrı ciltler halinde yayımlanan Katalog, 1997 yılında 4 ciltlik bir hacme ulaşmıştır. 2005 yılından itibaren dijital yüzüyle yayın hayatına devam eden Katalog, mobil arayüzleriyle de kullanıcının her zaman yanında olma iddiasını başarıyla pekiştirmiştir.\n\nMalzeme kataloğu (product directory) pazarlaması dünyada gittikçe büyüyen bir reklam türüdür. Firmaların ürünlerini yerleştirdiği bu dijital kataloglar toplam satış rakamlarının 1/3'üne denk gelecek bir yatırım dönüşü sağlar. Kataloğu incelenmiş bir firmanın talep oranı 8/10'dur.\n\nYAPI KATALOĞU 49 yıldır yapı malzemesi firmalarına, bir ürün vitrini, iletişim kanalı, malzeme seçicilerle tanışma imkanı sunan çok kanallı tanıtım hizmetiyle, inşaat piyasasındaki kilit endüstri profesyonellerine erişim sağlar. Mimarlar, iç mimarlar, inşaat mühendisleri, müteahhitler, şantiye şefleri ve satın almacılar YAPI KATALOĞU'ndan ürün ve malzeme seçer, teklif alır ve satın alım yapar, ihale veya bayilik teklifi alır, detaylı bilgi sorgular.\n\nYAPI KATALOĞU, firmaları bu profesyonellere yakınlaştırarak, ürün ve malzeme satışlarına katkı sağlar. Firmaların pazarlama çalışmalarına, online fuar kimliği, pazarlama otomasyonu, SEO, içerik pazarlaması, web sitesi trafiğini geliştirme, basılı reklamcılık gibi hizmetler sunarak destek olur. Bunun yanı sıra firmaların müşteri ilişkilerini, kullanıcılarından yönlendirdiği ürün formlarıyla yönetir ve CRM yapılarına katkıda bulunur.\n\n2018 yılı itibariyle yepyeni bir altyapıyla yenilenen YAPI KATALOĞU, kolayca aranabilir bir formatta geniş kapsamlı ürün, tasarım, marka, proje bilgisi sağlamakta ve mimarlara yeni ürünler, vaka analizleri (case study), sürdürülebilirlik, BIM ve diğer yeni teknolojiler hakkında en son konularda bilgiler, günlük güncellemeler, düzenli bültenler ve blog içerikleri sunmaktadır.",
      features: [
        "10.000+ Ürün Kataloğu",
        "500+ Üretici Firma",
        "Teknik Dokümantasyon",
        "Dijital Katalog Erişimi"
      ],
      stats: [
        { label: "Ürün", value: "10K+" },
        { label: "Firma", value: "500+" },
        { label: "Kategori", value: "50+" }
      ]
    },
    {
      name: "Altın Çekül",
      description: "Yapı sektörünün en prestijli ödül platformu",
      tagline: "İnovasyonu, kaliteyi ve sürdürülebilirliği ödüllendiriyoruz",
      url: "https://www.altincekul.com/",
      image: altinCekulImage,
      icon: Award,
      detailedDescription: "ALTIN ÇEKÜL Uluslararası Yapı Kataloğu Ödülleri, yapı sektörünün prestij ödülleridir. 1991 yılından 2017 yılına kadar Yapı-Endüstri Merkezi tarafından düzenlenen Türkiye'nin yapı malzemesi alanındaki ilk ürün ödülü \"ALTIN ÇEKÜL\", 2020 yılı itibariyle YAPI KATALOĞU çatısının altında 3 kategoriye uygun kriterler etrafında, profesyonel ve kendi alanlarında uzman nitelikte kişi ve kurumlarca, ürün ve firmalara verilmeye devam ediliyor. Neredeyse 50 yıllık tarihinde mimarların, projelerin, şantiyelerin yapı malzeme firmalarıyla tanışmalarını ve ürünlerle ilgili detaylı bilgi edinmelerini hedefleyerek yapı sektörünün en güvenilir kaynağı olan YAPI KATALOĞU, 2020 yılı itibariyle ALTIN ÇEKÜL ödüllerini bünyesinde düzenleyerek, yapı sektörünü uluslararası boyuta taşıyacak misyona bürünüyor.\n\nALTIN ÇEKÜL Uluslararası Yapı Kataloğu Ödül programı, 30. yılına yaklaşırken, Türk yapı sektöründe yapı malzemesi alanında faaliyet gösteren yapı malzemesi üreticisi veya temsilcisi firmaların, kuruluşların, akademik grupların, araştırma laboratuvarlarının, girişimcilerin başvurabileceği bir ödül programı olup, yapı malzemesi alanında yeni fikir, teknoloji ve ürünleri destekleyerek sektörün gelişimine sağladığı katkıyı her geçen gün artırmayı hedefliyor. Detaylı bilgi için www.altincekul.com adresini ziyaret edebilirsiniz.",
      features: [
        "15 Ödül Kategorisi",
        "Seçkin Jüri Heyeti",
        "Yıllık Gala Organizasyonu",
        "Sektörel Tanınırlık"
      ],
      stats: [
        { label: "Kategori", value: "15+" },
        { label: "Başvuru", value: "200+" },
        { label: "Yıl", value: "30+" }
      ]
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=90"
          alt="Markalarımız"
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
                Markalarımız
              </h1>
              <p className="text-2xl md:text-3xl text-white mb-6 font-light">
                Yapı sektörünün dijital platformları
              </p>
              <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto font-light leading-relaxed">
                Sektöre değer katan iki güçlü marka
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

      {/* Brands Section */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-32">
            {brands.map((brand, index) => {
              return (
                <div key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    onHoverStart={() => setHoveredBrand(index)}
                    onHoverEnd={() => setHoveredBrand(null)}
                    className="group mb-20"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                      {/* Content Side - Always Left */}
                      <div className="lg:order-1">
                        <h2 className="text-6xl md:text-7xl font-semibold text-black mb-6 tracking-tight">
                          {brand.name}
                        </h2>
                        
                        <p className="text-2xl text-[#4e134c] font-medium mb-6">
                          {brand.tagline}
                        </p>
                        
                        <p className="text-xl text-gray-600 font-light leading-relaxed mb-10">
                          {brand.description}
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 mb-10">
                          {brand.stats.map((stat, statIndex) => (
                            <div key={statIndex} className="text-center">
                              <div className="text-4xl font-semibold text-[#4e134c] mb-2">
                                {stat.value}
                              </div>
                              <div className="text-sm text-gray-600 font-light">
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Features */}
                        <div className="space-y-4 mb-10">
                          {brand.features.map((feature, featureIndex) => (
                            <motion.div
                              key={featureIndex}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                              viewport={{ once: true }}
                              className="flex items-center gap-4"
                            >
                              <div className="w-2 h-2 bg-[#4e134c] rounded-full"></div>
                              <span className="text-lg text-gray-700 font-light">{feature}</span>
                            </motion.div>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <a
                          href={brand.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-3 bg-[#4e134c] text-white px-10 py-5 rounded-full hover:bg-[#3d0f3a] transition-all text-lg font-medium shadow-lg hover:shadow-xl group/btn"
                        >
                          <span>Siteyi Ziyaret Et</span>
                          <ExternalLink className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                        </a>
                      </div>

                      {/* Image Side - Always Right */}
                      <div className="lg:order-2">
                        <div className="relative group/img">
                          <div className="absolute inset-0 bg-[#4e134c]/10 rounded-3xl transform group-hover/img:scale-105 transition-transform duration-700"></div>
                          <div className="relative rounded-3xl overflow-hidden border-2 border-gray-200 group-hover:border-[#4e134c] transition-all duration-500 shadow-2xl">
                            <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                              <img
                                src={brand.image}
                                alt={brand.name}
                                className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700 ease-out"
                              />
                            </div>
                            
                            {/* Overlay with URL */}
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: hoveredBrand === index ? 1 : 0 }}
                              transition={{ duration: 0.3 }}
                              className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center"
                            >
                              <div className="text-center">
                                <div className="inline-flex items-center gap-2 bg-white text-[#4e134c] px-6 py-3 rounded-full text-lg font-medium">
                                  <ExternalLink className="w-5 h-5" />
                                  <span>{brand.url.replace('https://www.', '').replace('/', '')}</span>
                                </div>
                              </div>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Detailed Description Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto"
                  >
                    <div className="bg-[#f5f5f7] rounded-3xl p-12 md:p-16">
                      <div className="prose prose-lg max-w-none">
                        {brand.detailedDescription.split('\n\n').map((paragraph, pIndex) => (
                          <p key={pIndex} className="text-gray-700 font-light leading-relaxed mb-6 last:mb-0">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-gradient-to-br from-[#4e134c] via-[#6b1868] to-[#4e134c] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight leading-tight">
              İşbirliği
              <br />
              Yapalım
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-16 font-light leading-relaxed">
              Markalarımız hakkında detaylı bilgi almak için iletişime geçin
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/hakkimizda"
                className="inline-flex items-center justify-center gap-2 bg-[#4e134c] text-white px-10 py-5 rounded-full hover:bg-[#3d0f3a] transition-all text-lg font-medium shadow-lg hover:shadow-xl"
              >
                İletişime Geçin
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/isbirlikleri"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-white px-10 py-5 rounded-full border-2 border-white/20 hover:bg-white hover:text-black hover:border-white transition-all text-lg font-medium"
              >
                Tüm İş Ortaklarımız
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}