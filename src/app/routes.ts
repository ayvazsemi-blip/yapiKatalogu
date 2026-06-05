import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout";
import { Home } from "./pages/home";
import { About } from "./pages/about";
import { Team } from "./pages/team";
import { Catalog } from "./pages/catalog";
import { Services } from "./pages/services";
import { Consulting } from "./pages/services/consulting";
import { Organization } from "./pages/services/organization";
import { Operational } from "./pages/services/operational";
import { References } from "./pages/references";
import { Partnerships } from "./pages/partnerships";
import { Portfolio } from "./pages/portfolio";
import { Contents } from "./pages/contents";
import { EventsHub } from "./pages/events-hub";
import { EventDetail } from "./pages/event-detail";
import { InnovationDays } from "./pages/events/innovation-days";
import { Launches } from "./pages/events/launches";
import { Interviews } from "./pages/events/interviews";
import { Experts } from "./pages/experts";
import { Contact } from "./pages/contact";
import { ProjectDetail } from "./pages/project-detail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      // Kurumsal Bilgiler
      { path: "hakkimizda", Component: About },
      { path: "ekibimiz", Component: Team },
      { path: "uzmanlar", Component: Experts },
      { path: "yapi-katalogu", Component: Catalog },
      // Hizmetlerimiz
      { path: "hizmetler", Component: Services },
      { path: "hizmetler/danismanlik", Component: Consulting },
      { path: "hizmetler/organizasyon", Component: Organization },
      { path: "hizmetler/operasyonel", Component: Operational },
      // Referanslar & Portfolyo
      { path: "referanslar", Component: References },
      { path: "isbirlikleri", Component: Partnerships },
      { path: "portfolyo", Component: Portfolio },
      { path: "projeler/:id", Component: ProjectDetail },
      // İçeriklerimiz
      { path: "icerikler", Component: Contents },
      { path: "icerikler/yayinlar", Component: Contents },
      { path: "icerikler/multimedya", Component: Contents },
      // Etkinliklerimiz
      { path: "etkinlikler", Component: EventsHub },
      { path: "etkinlikler/:id", Component: EventDetail },
      { path: "etkinlikler/inovasyon-gunleri", Component: InnovationDays },
      { path: "etkinlikler/lansmanlar", Component: Launches },
      { path: "etkinlikler/roportajlar", Component: Interviews },
      { path: "iletisim", Component: Contact },
    ],
  },
]);