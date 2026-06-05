import { Outlet, Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Instagram, Linkedin, Facebook, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
const dezintiLogo = "https://placehold.co/200x50/white/4e134c?text=Dezinti";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Disabled for debugging
  const [typedText, setTypedText] = useState("");
  const location = useLocation();

  const fullText = "Dezinti Tasarım Danışmanlık";

  // Typewriter Effect
  useEffect(() => {
    if (!isLoading) return;

    // Mark as visited
    sessionStorage.setItem('hasVisited', 'true');

    let currentIndex = 0;
    const typingSpeed = 80; // milliseconds per character

    const typeInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        // Wait 500ms after typing completes, then start exit animation
        setTimeout(() => {
          setIsLoading(false);
        }, 500);
      }
    }, typingSpeed);

    return () => clearInterval(typeInterval);
  }, [isLoading]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Force header to be scrolled state on pages without hero banners
  const pagesWithoutBanner = ['/iletisim'];
  const isEventDetailPage = location.pathname.startsWith('/etkinlikler/') && location.pathname !== '/etkinlikler';
  const forceScrolledHeader = pagesWithoutBanner.includes(location.pathname) || isEventDetailPage;
  const headerIsScrolled = isScrolled || forceScrolledHeader;

  const navigation = [
    {
      name: "Ana Sayfa",
      href: "/",
    },
    {
      name: "Kurumsal",
      items: [
        { name: "Hakkımızda", href: "/hakkimizda" },
        { name: "Ekibimiz", href: "/ekibimiz" },
        { name: "Uzmanlar Heyeti", href: "/uzmanlar" },
        { name: "Yapı Kataloğu & Altın Çekül", href: "/yapi-katalogu" },
      ],
    },
    {
      name: "Hizmetlerimiz",
      items: [
        { name: "Tüm Hizmetler", href: "/hizmetler" },
        { name: "Danışmanlıklar", href: "/hizmetler/danismanlik" },
        { name: "Organizasyon", href: "/hizmetler/organizasyon" },
        { name: "Operasyonel Hizmetler", href: "/hizmetler/operasyonel" },
      ],
    },
    {
      name: "Referanslar & Portfolyo",
      items: [
        { name: "Güncel ve Geçmiş Referanslar", href: "/referanslar" },
        { name: "İşbirliklerimiz", href: "/isbirlikleri" },
        { name: "Portfolyomuz & İşbirliklerimiz", href: "/portfolyo" },
      ],
    },
    {
      name: "İçeriklerimiz",
      items: [
        { name: "Tüm İçerikler", href: "/icerikler" },
      ],
    },
    {
      name: "Etkinliklerimiz",
      items: [
        { name: "Tüm Etkinlikler", href: "/etkinlikler" },
        { name: "Yapı İnovasyon Günleri", href: "/etkinlikler/inovasyon-gunleri" },
        { name: "Lansmanlar & Yarışmalar", href: "/etkinlikler/lansmanlar" },
        { name: "Röportajlar & Diyalog", href: "/etkinlikler/roportajlar" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Loading Screen - Typewriter Effect with Logo Animation */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 1, y: 0 }}
              exit={{ 
                scale: 0.3, 
                y: "-45vh",
                x: "-42vw",
                transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }
              }}
              className="flex flex-col items-center"
            >
              {/* Logo Image - White version */}
              <motion.img
                src={dezintiLogo}
                alt="Dezinti"
                className="h-16 md:h-20 mb-8 brightness-0 invert"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
              
              {/* Typewriter Text */}
              <div className="text-white text-3xl md:text-5xl font-light tracking-tight text-center">
                <span>{typedText}</span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                  className="inline-block w-0.5 h-8 md:h-12 bg-white ml-1 align-middle"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header - Scroll-based Transparent to White */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          headerIsScrolled
            ? "backdrop-blur-xl bg-white/95 border-b border-gray-200/50 shadow-sm"
            : "backdrop-blur-sm bg-transparent border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src={dezintiLogo}
                alt="Dezinti"
                className="h-10 md:h-12"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) =>
                item.items ? (
                  <div key={item.name} className="relative group">
                    <button
                      className={`text-[15px] transition font-normal flex items-center gap-1 py-2 ${
                        headerIsScrolled
                          ? "text-gray-600 hover:text-[#4e134c]"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      {item.name}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {/* Dropdown */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-white backdrop-blur-xl rounded-2xl shadow-2xl p-4 min-w-[280px] border border-gray-100">
                        {item.items.map((subItem) => (
                          <Link
                            key={subItem.href}
                            to={subItem.href}
                            className="block px-4 py-3 text-[15px] text-gray-900 hover:bg-[#4e134c]/5 hover:text-[#4e134c] rounded-lg transition font-normal"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`text-[15px] transition font-normal ${
                      headerIsScrolled
                        ? "text-gray-600 hover:text-[#4e134c]"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              )}
            </nav>

            {/* CTA Button */}
            <Link
              to="/iletisim"
              className={`hidden lg:inline-flex items-center gap-2 px-6 py-2.5 rounded-full transition-all text-[15px] font-medium ${
                headerIsScrolled
                  ? "bg-[#4e134c] text-white hover:bg-[#7d1a7a] shadow-md hover:shadow-lg"
                  : "bg-white/90 text-[#4e134c] hover:bg-white"
              }`}
            >
              İletişim
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className={`w-6 h-6 ${headerIsScrolled ? "text-black" : "text-white"}`} />
              ) : (
                <Menu className={`w-6 h-6 ${headerIsScrolled ? "text-black" : "text-white"}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
              {navigation.map((item) =>
                item.items ? (
                  <div key={item.name}>
                    <div className="text-sm font-semibold text-black mb-2">
                      {item.name}
                    </div>
                    <div className="space-y-2 pl-4">
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.href}
                          to={subItem.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-[15px] text-gray-600 hover:text-[#4e134c] transition py-2"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-[15px] text-gray-600 hover:text-[#4e134c] transition py-2"
                  >
                    {item.name}
                  </Link>
                )
              )}
              <Link
                to="/iletisim"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 bg-[#4e134c] text-white px-6 py-3 rounded-full transition text-[15px] font-medium mt-4"
              >
                İletişim
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer - Apple Style */}
      <footer className="bg-[#f5f5f7] border-t-4 border-[#4e134c]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
            {/* Column 1 */}
            <div>
              <h3 className="font-semibold text-black text-sm mb-4">Kurumsal</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/hakkimizda"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Hakkımızda
                  </Link>
                </li>
                <li>
                  <Link
                    to="/ekibimiz"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Ekibimiz
                  </Link>
                </li>
                <li>
                  <Link
                    to="/uzmanlar"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Uzmanlar Heyeti
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="font-semibold text-black text-sm mb-4">Hizmetlerimiz</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/hizmetler/danismanlik"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Danışmanlık
                  </Link>
                </li>
                <li>
                  <Link
                    to="/hizmetler/organizasyon"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Organizasyon
                  </Link>
                </li>
                <li>
                  <Link
                    to="/hizmetler/operasyonel"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Operasyonel Hizmetler
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h3 className="font-semibold text-black text-sm mb-4">Referanslar</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/referanslar"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Tüm Referanslar
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolyo"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Portfolyo
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4 */}
            <div>
              <h3 className="font-semibold text-black text-sm mb-4">İçerikler</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/icerikler"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Tüm İçerikler
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 5 */}
            <div>
              <h3 className="font-semibold text-black text-sm mb-4">Etkinlikler</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/etkinlikler"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    Tüm Etkinlikler
                  </Link>
                </li>
                <li>
                  <Link
                    to="/etkinlikler/inovasyon-gunleri"
                    className="text-[13px] text-gray-600 hover:text-black transition"
                  >
                    İnovasyon Günleri
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-300 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Left - Copyright */}
              <div className="text-[13px] text-gray-600 order-2 md:order-1">
                © 2026 Dezinti Tasarım Danışmanlık. Tüm hakları saklıdır.
              </div>
              
              {/* Center - Social Media */}
              <div className="flex items-center gap-4 order-1 md:order-2">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200/50 hover:bg-[#e6a7e4] text-gray-600 hover:text-[#4e134c] transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200/50 hover:bg-[#e6a7e4] text-gray-600 hover:text-[#4e134c] transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200/50 hover:bg-[#e6a7e4] text-gray-600 hover:text-[#4e134c] transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200/50 hover:bg-[#e6a7e4] text-gray-600 hover:text-[#4e134c] transition-all duration-300"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
              
              {/* Right - Links */}
              <div className="flex gap-6 order-3">
                <a href="#" className="text-[13px] text-gray-600 hover:text-black transition">
                  Gizlilik
                </a>
                <a href="#" className="text-[13px] text-gray-600 hover:text-black transition">
                  Kullanım Şartları
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}