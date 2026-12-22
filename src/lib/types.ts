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
  startingPrice: number | null;
  weekdayPrice: number | null;
  fridayPrice: number | null;
  saturdayPrice: number | null;
  sundayPrice: number | null;
  saturdayPeakMin: number | null;
  saturdayPeakMax: number | null;
  saturdayOffpeakMin: number | null;
  saturdayOffpeakMax: number | null;
  minGuests: number | null;
  maxGuests: number | null;
  includedHours: number | null;
  byoAlcohol: boolean | null;
  byoCatering: boolean | null;
  indoor: boolean | null;
  outdoor: boolean | null;
  featured: boolean;
  exclusiveCitySponsor: boolean;
  amenities: string[];
  contactEmail: string | null;
  contactPhone: string | null;
  website: string | null;
  pricingBasis: string | null;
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
  starting_price: number | null;
  weekday_price: number | null;
  friday_price: number | null;
  saturday_price: number | null;
  sunday_price: number | null;
  saturday_peak_min: number | null;
  saturday_peak_max: number | null;
  saturday_offpeak_min: number | null;
  saturday_offpeak_max: number | null;
  min_guests: number | null;
  max_guests: number | null;
  included_hours: number | null;
  byo_alcohol: boolean | null;
  byo_catering: boolean | null;
  indoor: boolean | null;
  outdoor: boolean | null;
  featured: boolean;
  exclusive_city_sponsor: boolean;
  amenities: string;
  contact_email: string | null;
  contact_phone: string | null;
  website: string | null;
  pricing_basis: string | null;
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
