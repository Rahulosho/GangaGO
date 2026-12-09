import { ArrowRight, Flag, MapIcon, Mountain } from 'lucide-react';
import { MAPS_LIST_URL } from './Destinations';

const SERVICES = [
  {
    icon: Flag,
    image:
      'https://images.pexels.com/photos/10921167/pexels-photo-10921167.jpeg?auto=compress&cs=tinysrgb&h=420&w=640',
    imageAlt: 'Rider on a scooter on an Indian street',
    label: 'SCOOTER DROP SERVICE',
    title: 'Get Dropped Anywhere.',
    description:
      'Need a ride to a tourist attraction, temple, waterfall or hotel? We’ll take you there on our scooter with a local rider.',
    points: [
      'One-way destination drops',
      'Return ride options',
      'Hotel pickup and drop',
      'Bus stand pickup and drop',
      'Railway station pickup and drop',
      'Custom destination requests',
    ],
  },
  {
    icon: Mountain,
    image:
      'https://images.pexels.com/photos/17225157/pexels-photo-17225157.jpeg?auto=compress&cs=tinysrgb&h=420&w=640',
    imageAlt: 'Two riders on a green mountain road',
    label: 'SCOOTER SIGHTSEEING',
    title: 'Explore Rishikesh With Locals.',
    description:
      'Discover beautiful places, hidden attractions and scenic mountain routes while exploring Rishikesh with local riders.',
    points: [
      'Waterfall exploration',
      'Temple visits',
      'Scenic viewpoints',
      'Spiritual places',
      'Local sightseeing',
      'Customised exploration',
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cream-50 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-forest-600">OUR SERVICES</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 leading-tight text-charcoal">
            We ride. You enjoy the view.
          </h2>
          <p className="mt-3 text-charcoal-light leading-relaxed">
            Every ride is on our own scooter or motorcycle with one of our local riders — you
            travel together, pillion style. No rentals, no maps, no stress.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-charcoal/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 rounded-full bg-charcoal/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-widest text-cream-50">
                  {s.label}
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-charcoal">{s.title}</h3>
                <p className="mt-2 text-sm sm:text-base text-charcoal-light leading-relaxed">
                  {s.description}
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-charcoal-soft">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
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


        <div className="mt-10 flex justify-center">
          <a
            href="#destinations"
            className="inline-flex items-center gap-2 font-display font-semibold text-forest-600 hover:text-forest-800 transition-colors"
          >
            See destinations and prices
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
