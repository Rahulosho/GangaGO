import { ArrowDown, MapPin, MessageCircle } from "lucide-react";
import { waLink } from "@/data/destinations";

import heroPhoto from "../public/images/hero.jpg";

const HERO_PHOTO = "/src/public/images/hero.jpg";

export default function Hero() {
  return (
    <header className="relative min-h-[100svh] flex flex-col text-cream-50">
      <img
        src={heroPhoto}
        alt="Riders on a mountain road in the Himalayas"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      {" "}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/45 to-charcoal/90" />
      <div className="relative flex-1 flex flex-col max-w-6xl w-full mx-auto px-5 sm:px-8 pt-6">
        <nav className="flex items-center justify-between">
          <a
            href="#top"
            className="font-display font-extrabold text-2xl tracking-tight"
          >
            GANGA<span className="text-forest-300">GO</span>
          </a>
          <a
            href="#destinations"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-cream-50/40 bg-charcoal/30 backdrop-blur px-5 py-2.5 text-sm font-semibold hover:bg-cream-50 hover:text-charcoal transition-colors"
          >
            <MapPin className="h-4 w-4" />
            Destinations &amp; Prices
          </a>
        </nav>

        <div className="flex-1 flex flex-col justify-center py-16">
          <p className="animate-fade-up inline-flex w-fit items-center gap-2 rounded-full bg-cream-50/15 backdrop-blur border border-cream-50/25 px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-forest-300" />
            Scooter rides with local riders · Rishikesh, India
          </p>

          <h1 className="animate-fade-up-delay-1 font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[1.1] mt-5 max-w-2xl">
            Explore Rishikesh on Two&nbsp;Wheels.
          </h1>

          <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-base sm:text-lg text-cream-50/90 leading-relaxed">
            Need a ride to a waterfall, temple or beautiful mountain viewpoint?
            Ride with us and explore Rishikesh with local friends.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#destinations"
              className="inline-flex items-center justify-center rounded-full bg-cream-50 px-8 py-4 font-display font-bold text-sm tracking-wide text-charcoal hover:bg-cream-200 transition-colors"
            >
              EXPLORE DESTINATIONS
            </a>
            <a
              href={waLink(
                "Hello GangaGo! I would like to book a scooter ride in Rishikesh.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-500 px-8 py-4 font-display font-bold text-sm tracking-wide text-cream-50 border border-forest-400 hover:bg-forest-600 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              BOOK YOUR RIDE
            </a>
          </div>
        </div>

        <div className="relative pb-8 flex flex-col items-center gap-1 text-cream-50/70">
          <span className="text-xs font-medium tracking-widest uppercase">
            Not a rental — we ride with you
          </span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>
    </header>
  );
}
