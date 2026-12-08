import { CalendarCheck, ShieldOff } from 'lucide-react';

const BOOKING = [
  'A small advance payment is required to confirm a booking.',
  'The advance amount will be communicated before confirmation.',
  'A booking is confirmed only after receiving the advance payment.',
  'The remaining balance is payable as agreed before or after the ride.',
];

const CANCELLATION = [
  'Once a booking is confirmed, the advance payment is non-refundable if the customer cancels.',
  'The non-refundable amount applies only to the advance payment.',
  'The remaining unpaid balance is not charged for a cancelled ride.',
];

export default function Policy() {
  return (
    <section id="policy" className="bg-cream-100 py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-semibold tracking-widest text-forest-600">
          BOOKING &amp; CANCELLATION POLICY
        </p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 leading-tight text-charcoal">
          Good to know before you book.
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 sm:p-7 ring-1 ring-charcoal/5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50">
                <CalendarCheck className="h-5 w-5 text-forest-600" />
              </div>
              <h3 className="font-display font-bold text-lg text-charcoal">Booking Policy</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {BOOKING.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-charcoal-soft leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-6 sm:p-7 ring-1 ring-charcoal/5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-earth-100">
                <ShieldOff className="h-5 w-5 text-earth-700" />
              </div>
              <h3 className="font-display font-bold text-lg text-charcoal">Cancellation Policy</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {CANCELLATION.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-charcoal-soft leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
