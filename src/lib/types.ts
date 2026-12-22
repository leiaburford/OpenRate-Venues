export const STYLES = [
  { slug: "barn-estate", name: "Barn & Estate", short: "Barn" },
  { slug: "modern-loft", name: "Modern Loft", short: "Loft" },
  { slug: "garden-vineyard", name: "Garden & Vineyard", short: "Garden" },
  { slug: "historic-ballroom", name: "Historic Ballroom", short: "Ballroom" },
  { slug: "hotel-resort", name: "Hotel & Resort", short: "Hotel" },
  { slug: "waterfront", name: "Waterfront", short: "Waterfront" },
] as const;

export type StyleSlug = (typeof STYLES)[number]["slug"];

export type Venue = {
  id: string;
  slug: string;
  name: string;
  city: string;
  citySlug: string;
  state: string;
  stateCode: string;
  stateSlug: string;
  style: string;
  styleSlug: string;
  tagline: string;
  description: string;
  startingPrice: number;
  weekdayPrice: number;
  fridayPrice: number;
  saturdayPrice: number;
  sundayPrice: number;
  saturdayPeakMin: number;
  saturdayPeakMax: number;
  saturdayOffpeakMin: number;
  saturdayOffpeakMax: number;
  minGuests: number;
  maxGuests: number;
  includedHours: number;
  byoAlcohol: boolean;
  byoCatering: boolean;
  indoor: boolean;
  outdoor: boolean;
  featured: boolean;
  exclusiveCitySponsor: boolean;
  amenities: string[];
  contactEmail: string;
  contactPhone: string;
  website: string | null;
  isSample: boolean;
};

export type VenueRow = {
  id: string;
  slug: string;
  name: string;
  city: string;
  city_slug: string;
  state: string;
  state_code: string;
  state_slug: string;
  style: string;
  style_slug: string;
  tagline: string;
  description: string;
  starting_price: number;
  weekday_price: number;
  friday_price: number;
  saturday_price: number;
  sunday_price: number;
  saturday_peak_min: number;
  saturday_peak_max: number;
  saturday_offpeak_min: number;
  saturday_offpeak_max: number;
  min_guests: number;
  max_guests: number;
  included_hours: number;
  byo_alcohol: boolean;
  byo_catering: boolean;
  indoor: boolean;
  outdoor: boolean;
  featured: boolean;
  exclusive_city_sponsor: boolean;
  amenities: string;
  contact_email: string;
  contact_phone: string;
  website: string | null;
  is_sample: boolean;
};

export type Inquiry = {
  id: string;
  venueId: string;
  venueSlug: string;
  venueName: string;
  name: string;
  email: string;
  phone: string | null;
  eventDate: string | null;
  guestCount: number | null;
  eventType: string | null;
  message: string | null;
  status: string;
  createdAt: string;
};

export type DirectoryFilters = {
  q?: string;
  state?: string;
  city?: string;
  style?: string;
  maxBudget?: number;
  guests?: number;
  byo?: boolean;
};

export type CostBreakdown = {
  count: number;
  avgStarting: number;
  avgSaturday: number;
  avgPeakMin: number;
  avgPeakMax: number;
  minStarting: number;
  maxStarting: number;
};
