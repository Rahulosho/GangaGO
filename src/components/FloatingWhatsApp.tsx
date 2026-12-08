import { MessageCircle } from 'lucide-react';
import { waLink } from '@/data/destinations';

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink('Hello GangaGo! I would like to book a scooter ride in Rishikesh.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GangaGo on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-charcoal/30 hover:scale-105 active:scale-95 transition-transform"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" strokeWidth={0} />
    </a>
  );
}
