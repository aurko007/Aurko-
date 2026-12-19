export type Language = 'en' | 'bn';

export type PageRoute =
  | 'home'
  | 'destinations'
  | 'journal'
  | 'stays-flights'
  | 'hosted-trips'
  | 'about'
  | 'contact';

export interface LocalizedText {
  en: string;
  bn: string;
}

export type RegionKey = 'bangladesh' | 'india' | 'international';

export interface Destination {
  id: string;
  slug: string;
  region: RegionKey;
  regionLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  country: LocalizedText;
  bestSeason: LocalizedText;
  idealDuration: LocalizedText;
  pace: LocalizedText;
  image?: string;
  plateVariant: 'sundarbans' | 'udaipur' | 'kyoto' | 'ladakh' | 'sylhet' | 'amalfi';
  accentColor: string;
  summary: LocalizedText;
  editorialNote: LocalizedText;
  considerations: LocalizedText;
  transportOptions: LocalizedText;
  responsibleTourism: LocalizedText;
  visitorInfo: LocalizedText;
  highlights: LocalizedText[];
  coordinates: string;
}

export interface JournalArticle {
  id: string;
  title: LocalizedText;
  kicker: LocalizedText;
  excerpt: LocalizedText;
  author: LocalizedText;
  publishedDate: LocalizedText;
  readTime: LocalizedText;
  location: LocalizedText;
  image?: string;
  plateVariant: 'sundarbans' | 'udaipur' | 'kyoto' | 'sylhet';
  pullQuote: LocalizedText;
  marginNote: LocalizedText;
  body: { en: string[]; bn: string[] };
}

export interface StayProperty {
  id: string;
  name: LocalizedText;
  location: LocalizedText;
  region: RegionKey;
  architecturalStyle: LocalizedText;
  seasonality: LocalizedText;
  scaleNote: LocalizedText;
  description: LocalizedText;
  planningNote: LocalizedText;
  image?: string;
  plateVariant: 'udaipur' | 'kyoto' | 'sundarbans' | 'ladakh' | 'sylhet' | 'amalfi';
}

export interface FlightCorridor {
  id: string;
  corridorName: LocalizedText;
  originHubs: string;
  destinationCode: string;
  destinationCity: LocalizedText;
  typicalRouting: LocalizedText;
  seasonalWindow: LocalizedText;
  advisoryNote: LocalizedText;
  transitNote: LocalizedText;
}

export interface HostedTrip {
  id: string;
  title: LocalizedText;
  season: LocalizedText;
  duration: LocalizedText;
  groupFormat: LocalizedText;
  statusNote: LocalizedText;
  region: RegionKey;
  hostApproach: LocalizedText;
  image?: string;
  plateVariant: 'ladakh' | 'sundarbans' | 'kyoto';
  overview: LocalizedText;
  inclusions: LocalizedText[];
  exclusions: LocalizedText[];
  practicalNotes: LocalizedText;
  itinerary: {
    day: LocalizedText;
    title: LocalizedText;
    detail: LocalizedText;
  }[];
}

export interface VideoCredit {
  id: string;
  chapterLabel: LocalizedText;
  title: string;
  creator: string;
  creatorVerified: boolean;
  sourcePlatform: string;
  sourceUrl: string;
  license: string;
  attributionText: string;
  locationNote: LocalizedText;
  localFile: string;
}

export interface EnquiryPreload {
  subject?: string;
  destinationOrTrip?: string;
}
