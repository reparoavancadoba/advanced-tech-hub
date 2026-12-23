import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import WhatsAppFab from "@/components/WhatsAppFab";
import MobileBottomBar from "@/components/MobileBottomBar";
import { Helmet } from "react-helmet-async";

interface SiteLayoutProps {
  children: ReactNode;
  showFooter?: boolean;
  hideBottomBar?: boolean;
  whatsappHref?: string;
}

const SiteLayout = ({ children, showFooter = true, hideBottomBar = false, whatsappHref }: SiteLayoutProps) => {
  const location = useLocation();
  const barWhatsApp =
    whatsappHref ||
    `https://wa.me/5571991981437?text=${encodeURIComponent(`Olá, vim pelo site (${location.pathname}). Quero um orçamento para o meu aparelho. Modelo e defeito: `)}`;

  useEffect(() => {
    // Mede clique em WhatsApp, ligação e rota sem bloquear a navegação (beacon).
    const handleCtaClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!link || !link.href) return;
      const href = link.href;
      let eventName = "";
      if (href.includes("wa.me") || href.includes("whatsapp.com") || href.includes("/whatsapp")) eventName = "whatsapp_click";
      else if (href.startsWith("tel:")) eventName = "call_click";
      else if (/google\.com\/maps|maps\.google\.com|waze\.com/.test(href)) eventName = "route_click";
      if (!eventName) return;

      const path = location.pathname.replace(/\/$/, "") || "/";
      let pageType = "outros";
      let serviceName = "nenhum";
      if (path === "/") pageType = "home";
      else if (path.startsWith("/blog")) pageType = "blog";
      else if (path.startsWith("/assistencia-tecnica")) pageType = "servico-local";
      else if (path.startsWith("/informacoes")) pageType = "informacoes";
      else if (path.startsWith("/conserto/")) { pageType = "servico-local"; serviceName = path.split("/")[2] || "nenhum"; }
      else { pageType = "servico"; serviceName = path.split("/")[1] || "nenhum"; }

      const marked = link.closest("[data-cta]")?.getAttribute("data-cta");
      const ctaLocation = marked || (link.closest("[data-mobile-bar]") ? "barra_mobile" : link.closest("header,nav") ? "cabecalho" : link.closest("footer") ? "rodape" : link.className.includes("fixed") ? "botao_flutuante" : "conteudo");

      const gtag = (window as any).gtag;
      if (typeof gtag === "function") {
        gtag("event", eventName, {
          page_path: path,
          page_location: window.location.href,
          page_type: pageType,
          service_name: serviceName,
          cta_location: ctaLocation,
          ...(path.startsWith("/blog/") ? { article_slug: path.replace(/^\/blog\//, "") } : {}),
          transport_type: "beacon",
        });
      }
    };

    document.addEventListener("click", handleCtaClick, true);
    return () => document.removeEventListener("click", handleCtaClick, true);
  }, [location.pathname]);
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Reparo Avançado",
    "image": "https://site.reparoavancado.com.br/favicon.png",
    "telephone": "+5571991981437",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "R. Abelardo Andrade de Carvalho, 8",
      "addressLocality": "Salvador",
      "addressRegion": "BA",
      "postalCode": "41706-710",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -12.9777, // mesma coordenada do mapa do site (businessInfo)
      "longitude": -38.4413
    },
    "url": "https://site.reparoavancado.com.br",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "17:00"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      <Navbar />
      <main className={hideBottomBar ? "pt-16" : "pt-16 pb-20 md:pb-0"}>{children}</main>
      {showFooter && <FooterSection />}
      <WhatsAppFab />
      {!hideBottomBar && <MobileBottomBar whatsappHref={barWhatsApp} />}
    </div>
  );
};

export default SiteLayout;
