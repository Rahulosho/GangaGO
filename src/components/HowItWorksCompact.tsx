import { CalendarCheck, MessageCircle, Mountain } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: CalendarCheck,
    title: 'CHOOSE YOUR DESTINATION',
    text: 'Browse our destinations, explore photographs and check scooter ride prices.',
  },
  {
    num: '02',
    icon: MessageCircle,
    title: 'CONTACT US',
    text: 'Contact us through WhatsApp to discuss your ride, availability and booking.',
  },
  {
    num: '03',
    icon: Mountain,
    title: 'ENJOY THE JOURNEY',
    text: 'Meet your local rider and explore Rishikesh on two wheels.',
  },
];

export default function HowItWorksCompact() {
  return (
    <section className="bg-cream-50 border-b border-charcoal/5 py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {STEPS.map((s) => (
            <div
              key={s.num}
              className="flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-charcoal/5 shadow-sm"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50">
                <s.icon className="h-5 w-5 text-forest-600" />
              </div>
              <div>
                <span className="font-display text-xs font-bold text-forest-300">{s.num}</span>
                <h3 className="font-display font-bold text-sm sm:text-base tracking-wide text-charcoal">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-charcoal-light leading-relaxed">
                  {s.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
