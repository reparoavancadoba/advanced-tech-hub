import { MessageCircle, Phone, MapPin } from "lucide-react";

const PHONE_LINK = "tel:+5571991981437";
const MAPS_LINK =
  "https://www.google.com/maps/dir//Reparo+Avan%C3%A7ado+-+Conserto+de+Celulares+em+Salvador,+R.+Abelardo+Andrade+de+Carvalho,+8+-+Boca+do+Rio,+Salvador+-+BA,+41706-710";

interface MobileBottomBarProps {
  whatsappHref: string;
}

// Barra fixa do celular: WhatsApp (principal), Ligar e Rota. Fica fora do conteúdo
// porque o <main> ganha padding inferior no celular (ver SiteLayout).
const MobileBottomBar = ({ whatsappHref }: MobileBottomBarProps) => (
  <div
    data-mobile-bar="true"
    className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 flex items-stretch gap-2 p-2 shadow-[0_-4px_10px_rgba(0,0,0,0.08)]"
  >
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 flex items-center justify-center gap-2 bg-whatsapp text-white rounded-xl py-3 text-sm font-bold"
    >
      <MessageCircle className="w-5 h-5" />
      Orçamento no WhatsApp
    </a>
    <a
      href={PHONE_LINK}
      aria-label="Ligar para a Reparo Avançado"
      className="flex flex-col items-center justify-center px-3 rounded-xl border border-gray-200 text-gray-800"
    >
      <Phone className="w-5 h-5" />
      <span className="text-[10px] font-semibold">Ligar</span>
    </a>
    <a
      href={MAPS_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Como chegar na Reparo Avançado"
      className="flex flex-col items-center justify-center px-3 rounded-xl border border-gray-200 text-gray-800"
    >
      <MapPin className="w-5 h-5" />
      <span className="text-[10px] font-semibold">Rota</span>
    </a>
  </div>
);

export default MobileBottomBar;
