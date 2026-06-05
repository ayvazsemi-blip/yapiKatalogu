import { X, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface RelatedEvent {
  id: string;
  title: string;
  date: string;
  type: "physical" | "digital" | "podcast";
  image: string;
}

interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  sector: string;
  website?: string;
  relatedEvents: RelatedEvent[];
}

interface CompanyDrawerProps {
  company: Company | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CompanyDrawer({ company, isOpen, onClose }: CompanyDrawerProps) {
  if (!company) return null;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 bottom-0 w-full md:w-[500px] bg-white shadow-2xl z-50 transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-br from-[#4e134c] to-[#6b1868] text-white p-6 z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-lg p-2 flex items-center justify-center">
                <ImageWithFallback
                  src={company.logo}
                  alt={company.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{company.name}</h2>
                <p className="text-[#e6a7e4] text-sm">{company.sector}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#e6a7e4] hover:text-white transition flex items-center gap-1"
            >
              Web Sitesi
              <ArrowRight className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Firma Hakkında
            </h3>
            <p className="text-gray-600 leading-relaxed">{company.description}</p>
          </div>

          {/* Related Events */}
          {company.relatedEvents.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                İlgili Etkinlikler ({company.relatedEvents.length})
              </h3>
              <div className="space-y-4">
                {company.relatedEvents.map((event) => (
                  <Link
                    key={event.id}
                    to={`/etkinlikler/${event.id}`}
                    className="block bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition group"
                  >
                    <div className="flex gap-4">
                      <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                        <ImageWithFallback
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-[#4e134c] transition">
                          {event.title}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span>{event.date}</span>
                          <span>•</span>
                          <span
                            className={`px-2 py-0.5 rounded text-xs ${
                              event.type === "physical"
                                ? "bg-blue-100 text-blue-700"
                                : event.type === "digital"
                                ? "bg-green-100 text-green-700"
                                : "bg-purple-100 text-purple-700"
                            }`}
                          >
                            {event.type === "physical"
                              ? "Fiziksel"
                              : event.type === "digital"
                              ? "Dijital"
                              : "Podcast"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              
              <Link
                to="/etkinlikler"
                className="mt-6 flex items-center justify-center gap-2 w-full bg-[#4e134c] text-white px-6 py-3 rounded-lg hover:bg-[#e6a7e4] hover:text-[#4e134c] transition font-semibold"
              >
                Tüm Etkinlikleri Gör
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
