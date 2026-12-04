import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/weddingData';
import { buildWhatsAppUrl } from '../services/api';

export const MobileBottomBar: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Namaste Lucknow Wedding Planner! I would like to enquire about wedding planning & entry services.'
  );

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#C6A66B]/30 bg-[#151515]/95 px-3 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 gap-2">
        <a
          href={`tel:${BRAND_INFO.whatsappRaw}`}
          className="col-span-2 flex items-center justify-center gap-2 border border-[#D9CCB8]/35 bg-[#1F1E1C] px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F8F5EF] active:scale-[0.99]"
        >
          <Phone className="h-3.5 w-3.5 text-[#C6A66B]" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-3 flex items-center justify-center gap-2 bg-[#C6A66B] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#151515] active:scale-[0.99]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>
    </div>
  );
};
