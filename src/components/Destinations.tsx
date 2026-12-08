import { Clock, Map as MapIcon, MapPin, MessageCircle } from 'lucide-react';
import {
  DESTINATIONS,
  destinationBookingMessage,
  formatINR,
  returnTotal,
  waLink,
} from '@/data/destinations';

function DestinationCard({
  name,
  description,
  photo,
  oneWay,
  mapsUrl,
}: (typeof DESTINATIONS)[number]) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-charcoal/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative h-44 overflow-hidden">
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-4 right-4 rounded-full bg-cream-50/95 px-3.5 py-1.5 font-display text-sm font-bold text-charcoal shadow-sm">
          {formatINR(oneWay)}
          <span className="ml-1 text-[10px] font-semibold text-charcoal-light">ONE-WAY</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display font-bold text-lg sm:text-xl text-charcoal">{name}</h3>
        <p className="mt-1.5 text-sm text-charcoal-light leading-relaxed">{description}</p>

        <div className="mt-4 rounded-2xl bg-forest-50 px-4 py-3 ring-1 ring-forest-100">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-forest-700">One-way</span>
            <span className="font-display font-bold text-charcoal">{formatINR(oneWay)}</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-forest-700">With return journey</span>
            <span className="font-display font-bold text-forest-600">
              {formatINR(returnTotal(oneWay))}
              <span className="ml-1 text-[10px] font-semibold">TOTAL</span>
            </span>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-2.5 pt-5">
          <a
            href={waLink(destinationBookingMessage(name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-600 px-5 py-3 font-display font-bold text-sm text-cream-50 hover:bg-forest-700 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            BOOK ON WHATSAPP
          </a>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-charcoal/15 px-5 py-3 font-display font-semibold text-sm text-charcoal hover:bg-cream-100 transition-colors"
          >
            <MapPin className="h-4 w-4" />
            VIEW LOCATION
          </a>
        </div>
      </div>
    </article>
  );
}

export const MAPS_LIST_URL = 'https://maps.app.goo.gl/Ay9CwFSKcxSJdW2G7';

export default function Destinations() {
  return (
    <section id="destinations" className="bg-cream-100 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-forest-600">
            POPULAR DESTINATIONS &amp; PRICING
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 leading-tight text-charcoal">
            Where Would You Like To Go?
          </h2>
          <p className="mt-3 text-charcoal-light leading-relaxed">
            Choose your destination, check the price and explore Rishikesh with us. Prices are per
            passenger, one way.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d) => (
            <DestinationCard key={d.id} {...d} />
          ))}
        </div>

        <div
          id="maps-list"
          className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4 rounded-3xl bg-forest-800 text-cream-50 p-6 sm:p-7"
        >
          <div className="flex-1">
            <h3 className="font-display font-bold text-lg">Explore All Destinations on Map</h3>
            <p className="mt-1.5 text-sm text-cream-50/85 leading-relaxed">
              Discover all our destinations, explore their locations and plan your Rishikesh
              journey.
            </p>
          </div>
          <a
            href={MAPS_LIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-cream-50 px-7 py-3.5 font-display font-bold text-sm text-charcoal hover:bg-cream-200 transition-colors"
          >
            <MapIcon className="h-4 w-4" />
            EXPLORE ALL DESTINATIONS ON MAP
          </a>
        </div>

        <div
          id="waiting-policy"
          className="mt-12 flex flex-col sm:flex-row items-start gap-4 rounded-3xl bg-white ring-1 ring-earth-300/50 p-6 sm:p-7"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-50">
            <Clock className="h-6 w-6 text-forest-600" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-charcoal">
              Want to Explore the Place?
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-charcoal-light leading-relaxed">
              Your first hour of waiting at the destination is <strong className="text-forest-700">FREE</strong>.
              After that, an additional ₹100 per hour applies.
            </p>
            <p className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700 ring-1 ring-forest-100">
                First hour: FREE
              </span>
              <span className="rounded-full bg-earth-100 px-3 py-1 text-xs font-semibold text-earth-700 ring-1 ring-earth-300/50">
                Every additional hour: ₹100
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
