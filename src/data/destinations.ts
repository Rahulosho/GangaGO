import bharatMandir from './assets/images/bharat-mandir.jpg';


export const WHATSAPP_NUMBER = '+91 9315578877';

export const WHATSAPP_LINK = `https://wa.me/919315578877?text=Hello%2C+I+would+like+to+book+a+scooter+drop.+Please+share+the+details.&utm_source=chatgpt.com`;

export function waLink(message: string): string {
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}

export const CUSTOM_RIDE_MESSAGE =
  'Hello GangaGo! I want to travel to a destination that is not listed on your website. Can you please help me with the ride and pricing?';

export interface Destination {
  id: string;
  name: string;
  description: string;
  oneWay: number;
  photo: string;
  mapsUrl: string;
}

const PEXELS = (id: string, file: string) =>
  `https://images.pexels.com/photos/${id}/${file}?auto=compress&cs=tinysrgb&h=500&w=750`;

export const DESTINATIONS: Destination[] = [
  {
    id: 'bharat-mandir',
    name: 'Bharat Mandir',
    description: 'Rishikesh’s oldest temple, built by Adi Shankaracharya in the heart of the old town.',
    oneWay: 250,
    photo: bharatMandir,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bharat+Mandir+Rishikesh',
  },
  {
    id: 'neelkanth-temple',
    name: 'Neelkanth Temple',
    description: 'A revered Shiva temple set deep in the forested hills, surrounded by mountain views.',
    oneWay: 1000,
    photo: 'https://gangago.vercel.app/src/images/neelkanth.webp',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Neelkanth+Mahadev+Temple+Rishikesh',
  },
  {
    id: 'neer-garh-waterfall',
    name: 'Neer Garh Waterfall',
    description: 'A refreshing multi-tier waterfall with shallow pools, a short walk from the road.',
    oneWay: 500,
    photo: '/src/public/images/neer-waterfall.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Neer+Garh+Waterfall+Rishikesh',
  },
  {
    id: 'kyarki',
    name: 'Kyarki',
    description: 'A quiet countryside village near Rishikesh, perfect for a peaceful half-day escape.',
    oneWay: 700,
    photo: '/src/public/images/kyarki.webp',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kyarki+Uttarakhand',
  },
  {
    id: 'patna-waterfall',
    name: 'Patna Waterfall',
    description: 'A hidden cascade reached by a scenic forest trek, with views over the Ganga valley.',
    oneWay: 500,
    photo: '/src/public/images/patna-waterfall.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Patna+Waterfall+Rishikesh',
  },
  {
    id: 'secret-waterfall',
    name: 'Secret Waterfall',
    description: 'A local favourite tucked away from the crowds — our riders know exactly where to go.',
    oneWay: 500,
    photo: '/src/public/images/secret-waterfall.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Secret+Waterfall+Rishikesh',
  },
  {
    id: 'vashishta-gufa',
    name: 'Vashishta Gufa',
    description: 'A sacred riverside cave where ancient sages meditated, on the quiet road to Badrinath.',
    oneWay: 800,
    photo: '/src/public/images/vashishta-gufa.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vashishta+Gufa+Rishikesh',
  },
  {
    id: 'kunjapuri-temple',
    name: 'Kunjapuri Temple',
    description: 'A hilltop temple famous for sunrise views over the Himalayan peaks — go early!',
    oneWay: 1000,
    photo: '/src/public/images/kunjapuri.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kunjapuri+Temple+Uttarakhand',
  },
  {
    id: 'market-area',
    name: 'Market Area',
    description: 'The bustling main bazaar — street food, handicrafts and everything in between.',
    oneWay: 250,
    photo: '/src/public/images/market.webp',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rishikesh+Market',
  },
  {
    id: 'triveni-ghat',
    name: 'Triveni Ghat',
    description: 'Rishikesh’s most famous ghat — don’t miss the evening Ganga aarti by the river.',
    oneWay: 300,
    photo: '/src/public/images/triveni-ghat.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Triveni+Ghat+Rishikesh',
  },
  {
    id: 'rishikesh-isbt',
    name: 'Rishikesh ISBT',
    description: 'The main bus stand — we’ll pick you up or drop you right at the entrance.',
    oneWay: 100,
    photo: '/src/public/images/isbt.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rishikesh+ISBT+Bus+Stand',
  },
  {
    id: 'tapovan',
    name: 'Tapovan',
    description: 'The traveller hub — cafés, yoga schools and Laxman Jhula all within walking distance.',
    oneWay: 150,
    photo: PEXELS('36123985', 'pexels-photo-36123985.jpeg'),
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tapovan+Rishikesh',
  },
  {
    id: 'nepali-farm',
    name: 'Nepali Farm',
    description: 'A peaceful offbeat spot on the forest edge, loved for its calm and greenery.',
    oneWay: 700,
    photo: '/src/public/images/nepali.webp',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nepali+Farm+Rishikesh',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function returnTotal(oneWay: number): number {
  return oneWay + Math.round(oneWay * 0.5);
}

export function destinationBookingMessage(name: string): string {
  return `Hello GangaGo! I would like to book a scooter drop to ${name}. Please confirm availability.`;
}
