import { MessageCircle } from 'lucide-react';
import { CUSTOM_RIDE_MESSAGE, waLink } from '@/data/destinations';

export default function CustomDestination() {
  return (
    <section className="bg-forest-800 py-16 sm:py-20 text-cream-50">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight">
          Have Somewhere Else in Mind?
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-cream-50/85 leading-relaxed">
          Want to visit a place that isn’t on our list? No problem! Tell us your destination and
          we’ll discuss the ride and price with you.
        </p>
        <a
          href={waLink(CUSTOM_RIDE_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-cream-50 px-8 py-4 font-display font-bold text-sm tracking-wide text-charcoal hover:bg-cream-200 transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          DISCUSS YOUR RIDE ON WHATSAPP
        </a>
      </div>
    </section>
  );
}
