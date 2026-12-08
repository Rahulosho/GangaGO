import { MapPin, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, waLink } from '@/data/destinations';

export default function Contact() {
  return (
    <footer id="contact" className="bg-charcoal text-cream-50 py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="font-display font-extrabold text-3xl tracking-tight">
          GANGA<span className="text-forest-300">GO</span>
        </p>
        <p className="mt-2 text-cream-50/70 text-sm sm:text-base">
          Explore More. Experience Rishikesh.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 text-left">
          <div className="rounded-2xl bg-charcoal-soft/60 ring-1 ring-cream-50/10 p-5">
            <div className="flex items-center gap-2 text-forest-300">
              <MapPin className="h-4 w-4" />
              <span className="text-xs font-semibold tracking-widest">LOCATION</span>
            </div>
            <p className="mt-2 text-sm text-cream-50/90 leading-relaxed">
              Rishikesh, Uttarakhand, India
            </p>
          </div>

          <div className="rounded-2xl bg-charcoal-soft/60 ring-1 ring-cream-50/10 p-5">
            <div className="flex items-center gap-2 text-forest-300">
              <MessageCircle className="h-4 w-4" />
              <span className="text-xs font-semibold tracking-widest">WHATSAPP</span>
            </div>
            <a
              href={waLink('Hello GangaGo!')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-sm text-cream-50/90 hover:text-forest-300 transition-colors"
            >
              {WHATSAPP_NUMBER}
            </a>
          </div>
        </div>

        <p className="mt-10 text-xs text-cream-50/40">
          © {new Date().getFullYear()} GangaGo · Your Ride. Your Guide. Your Rishikesh.
        </p>
      </div>
    </footer>
  );
}
