import { slugify } from "@/lib/format";
import { STYLES, type StyleSlug } from "@/lib/types";

export type VenueSeed = {
  id: string;
  slug: string;
  name: string;
  city: string;
  citySlug: string;
  state: string;
  stateCode: string;
  stateSlug: string;
  style: string;
  styleSlug: StyleSlug;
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
  isSample: true;
};

type Draft = {
  name: string;
  city: string;
  state: string;
  stateCode: string;
  styleSlug: StyleSlug;
  tagline: string;
  description: string;
  weekday: number;
  friday: number;
  saturday: number;
  sunday: number;
  peak: [number, number];
  offpeak: [number, number];
  guests: [number, number];
  hours: number;
  byoAlcohol: boolean;
  byoCatering: boolean;
  indoor: boolean;
  outdoor: boolean;
  featured?: boolean;
  sponsor?: boolean;
  amenities: string[];
};

const STYLE_NAME = Object.fromEntries(STYLES.map((s) => [s.slug, s.name])) as Record<StyleSlug, string>;

function draft(d: Draft, index: number): VenueSeed {
  const slug = slugify(d.name.replace(/^Sample:\s*/, ""));
  return {
    id: `sample-${String(index + 1).padStart(3, "0")}`,
    slug,
    name: d.name.startsWith("Sample:") ? d.name : `Sample: ${d.name}`,
    city: d.city,
    citySlug: slugify(d.city),
    state: d.state,
    stateCode: d.stateCode,
    stateSlug: slugify(d.state),
    style: STYLE_NAME[d.styleSlug],
    styleSlug: d.styleSlug,
    tagline: d.tagline,
    description: d.description,
    startingPrice: Math.min(d.weekday, d.friday, d.saturday, d.sunday),
    weekdayPrice: d.weekday,
    fridayPrice: d.friday,
    saturdayPrice: d.saturday,
    sundayPrice: d.sunday,
    saturdayPeakMin: d.peak[0],
    saturdayPeakMax: d.peak[1],
    saturdayOffpeakMin: d.offpeak[0],
    saturdayOffpeakMax: d.offpeak[1],
    minGuests: d.guests[0],
    maxGuests: d.guests[1],
    includedHours: d.hours,
    byoAlcohol: d.byoAlcohol,
    byoCatering: d.byoCatering,
    indoor: d.indoor,
    outdoor: d.outdoor,
    featured: Boolean(d.featured || d.sponsor),
    exclusiveCitySponsor: Boolean(d.sponsor),
    amenities: d.amenities,
    contactEmail: `hello@${slug}.sample.openratevenues.com`,
    contactPhone: `(555) 01${String(index + 10).padStart(2, "0")}-${String(1200 + index).slice(-4)}`,
    website: null,
    isSample: true,
  };
}

const DRAFTS: Draft[] = [
  {
    name: "Willow & Oak Estate",
    city: "Napa",
    state: "California",
    stateCode: "CA",
    styleSlug: "garden-vineyard",
    tagline: "Vineyard ceremony lawn with a published Saturday rate card.",
    description:
      "A sample Napa estate listing with olive groves, a stone terrace, and a transparent rental that includes tables, chairs, and a getting-ready suite. Peak Saturdays in harvest season sit at the top of the published range.",
    weekday: 6200, friday: 9800, saturday: 12800, sunday: 8900,
    peak: [12800, 16400], offpeak: [9800, 12800], guests: [40, 180], hours: 10,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    sponsor: true,
    amenities: ["Ceremony lawn", "Bridal suite", "On-site parking", "Tables and chairs"],
  },
  {
    name: "Sonoma Barn Collective",
    city: "Sonoma",
    state: "California",
    stateCode: "CA",
    styleSlug: "barn-estate",
    tagline: "Restored hay barn with BYO catering and a rain plan.",
    description:
      "Sample barn listing on a working ranch road. The posted rental covers 12 hours, farm tables, and string lighting. Couples may bring a licensed caterer; bar service is in-house.",
    weekday: 4100, friday: 6900, saturday: 8600, sunday: 6400,
    peak: [8600, 11200], offpeak: [6900, 8600], guests: [50, 160], hours: 12,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Farm tables", "String lighting", "Rain tent pad", "Groom suite"],
  },
  {
    name: "Cliffside House Santa Barbara",
    city: "Santa Barbara",
    state: "California",
    stateCode: "CA",
    styleSlug: "waterfront",
    tagline: "Ocean-view terrace with weekday and Sunday pricing listed.",
    description:
      "Sample waterfront house above the channel. Ceremony capacity is capped for the bluff lawn; reception moves indoors if wind rises. Saturday peak includes a coordinator for the rental window.",
    weekday: 7800, friday: 11200, saturday: 14600, sunday: 10800,
    peak: [14600, 18200], offpeak: [11200, 14600], guests: [30, 120], hours: 8,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Ocean terrace", "Indoor salon", "Valet loop", "Getting-ready rooms"],
  },
  {
    name: "Arts District Atrium",
    city: "Los Angeles",
    state: "California",
    stateCode: "CA",
    styleSlug: "modern-loft",
    tagline: "Daylit warehouse loft with a flat Saturday rental.",
    description:
      "Sample downtown loft with polished concrete, a mezzanine, and a loading dock for vendors. The rate card lists weekday through Sunday prices and notes that outside catering is welcome.",
    weekday: 3800, friday: 6200, saturday: 7900, sunday: 5400,
    peak: [7900, 9800], offpeak: [6200, 7900], guests: [40, 220], hours: 10,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: false,
    amenities: ["Mezzanine", "Loading dock", "House sound", "Green room"],
  },
  {
    name: "Hill Country Cedar Hall",
    city: "Austin",
    state: "Texas",
    stateCode: "TX",
    styleSlug: "barn-estate",
    tagline: "Cedar hall and oak grove with posted peak ranges.",
    description:
      "Sample Austin-area hall on a limestone ridge. The listing shows Saturday peak versus off-peak ranges, guest minimums, and a BYO bar policy for licensed bartenders.",
    weekday: 3600, friday: 6400, saturday: 8200, sunday: 5800,
    peak: [8200, 10800], offpeak: [6400, 8200], guests: [60, 200], hours: 12,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    sponsor: true,
    amenities: ["Oak grove", "Covered patio", "Prep kitchen", "Fire pit"],
  },
  {
    name: "Fredericksburg Stone Chapel",
    city: "Fredericksburg",
    state: "Texas",
    stateCode: "TX",
    styleSlug: "historic-ballroom",
    tagline: "Limestone chapel and reception hall with Sunday rates.",
    description:
      "Sample historic chapel listing in the Hill Country. Ceremony and reception can be booked together; the published card separates chapel-only and full-day rentals.",
    weekday: 2900, friday: 5100, saturday: 6800, sunday: 4700,
    peak: [6800, 8900], offpeak: [5100, 6800], guests: [40, 150], hours: 9,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Chapel pews", "Reception hall", "Courtyard", "On-site lodging hold"],
  },
  {
    name: "Buffalo Bayou Pavilion",
    city: "Houston",
    state: "Texas",
    stateCode: "TX",
    styleSlug: "waterfront",
    tagline: "Bayou pavilion with indoor backup and listed bar rules.",
    description:
      "Sample Houston waterfront pavilion. Outdoor ceremony lawn, glass reception room, and a posted policy that beer and wine may be brought in with a licensed server.",
    weekday: 3400, friday: 5900, saturday: 7600, sunday: 5200,
    peak: [7600, 9900], offpeak: [5900, 7600], guests: [50, 180], hours: 8,
    byoAlcohol: true, byoCatering: false, indoor: true, outdoor: true,
    amenities: ["Bayou lawn", "Glass hall", "Catering kitchen", "Covered dock"],
  },
  {
    name: "Design District Foundry",
    city: "Dallas",
    state: "Texas",
    stateCode: "TX",
    styleSlug: "modern-loft",
    tagline: "Industrial foundry with a clear guest-capacity band.",
    description:
      "Sample Dallas loft in a converted foundry. High ceilings, a freight elevator, and a rate card that lists included hours and overtime at a posted hourly add-on.",
    weekday: 3200, friday: 5600, saturday: 7400, sunday: 4900,
    peak: [7400, 9600], offpeak: [5600, 7400], guests: [50, 250], hours: 10,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: false,
    amenities: ["Freight elevator", "House lighting", "Green rooms", "Street parking"],
  },
  {
    name: "Hudson Orchard House",
    city: "Hudson Valley",
    state: "New York",
    stateCode: "NY",
    styleSlug: "barn-estate",
    tagline: "Orchard barn with harvest-season peak pricing.",
    description:
      "Sample Hudson Valley barn among apple rows. The listing publishes Saturday peak for May–October and a lower off-peak band for winter weekends.",
    weekday: 4500, friday: 7800, saturday: 9900, sunday: 7200,
    peak: [9900, 13200], offpeak: [7200, 9900], guests: [40, 170], hours: 12,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Orchard aisle", "Heated barn", "Fire tables", "Cottage suite"],
  },
  {
    name: "Brooklyn Lantern Loft",
    city: "Brooklyn",
    state: "New York",
    stateCode: "NY",
    styleSlug: "modern-loft",
    tagline: "Warehouse loft with skyline windows and BYO catering.",
    description:
      "Sample Brooklyn loft with factory windows and a roof terrace. Couples may bring caterers; alcohol must be served by a licensed bartender named on the rental.",
    weekday: 4200, friday: 7400, saturday: 9600, sunday: 6800,
    peak: [9600, 12400], offpeak: [7400, 9600], guests: [40, 160], hours: 8,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    sponsor: true,
    amenities: ["Roof terrace", "Factory windows", "Prep pantry", "Sound permit assist"],
  },
  {
    name: "Finger Lakes Boathouse",
    city: "Finger Lakes",
    state: "New York",
    stateCode: "NY",
    styleSlug: "waterfront",
    tagline: "Lake boathouse with dock ceremony pricing.",
    description:
      "Sample Finger Lakes boathouse. Dock ceremony, lakeside dinner, and a published rain plan that moves dinner into the timber hall at no extra rental fee.",
    weekday: 3900, friday: 6700, saturday: 8800, sunday: 6100,
    peak: [8800, 11400], offpeak: [6700, 8800], guests: [30, 140], hours: 10,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Private dock", "Timber hall", "Boat arrival", "Lakeside lawn"],
  },
  {
    name: "RiNo Glasshouse",
    city: "Denver",
    state: "Colorado",
    stateCode: "CO",
    styleSlug: "modern-loft",
    tagline: "Glasshouse loft with mountain light and listed hours.",
    description:
      "Sample Denver glasshouse. The rate card includes 10 hours, house tables, and a note that outside catering is allowed with a kitchen walkthrough.",
    weekday: 3100, friday: 5400, saturday: 7100, sunday: 4800,
    peak: [7100, 9200], offpeak: [5400, 7100], guests: [40, 190], hours: 10,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Glass walls", "Courtyard", "House tables", "Vendor load-in"],
  },
  {
    name: "Boulder Creek Lodge",
    city: "Boulder",
    state: "Colorado",
    stateCode: "CO",
    styleSlug: "barn-estate",
    tagline: "Creek-side lodge with indoor and meadow options.",
    description:
      "Sample Boulder lodge. Meadow ceremony, timber reception room, and Saturday peak pricing that includes chairs, linens credit, and a day-of coordinator.",
    weekday: 4800, friday: 7900, saturday: 10400, sunday: 7600,
    peak: [10400, 13600], offpeak: [7900, 10400], guests: [40, 150], hours: 10,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Creek meadow", "Timber hall", "Lodge suites", "Shuttle loop"],
  },
  {
    name: "Aspen Meadow House",
    city: "Aspen",
    state: "Colorado",
    stateCode: "CO",
    styleSlug: "hotel-resort",
    tagline: "Mountain resort house with published holiday peaks.",
    description:
      "Sample Aspen resort house. Holiday and summer Saturdays sit at the top of the peak range; shoulder Sundays are listed separately so planners can compare.",
    weekday: 9200, friday: 14800, saturday: 18600, sunday: 13900,
    peak: [18600, 24000], offpeak: [13900, 18600], guests: [20, 110], hours: 8,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Mountain terrace", "In-house catering", "Guest rooms", "Heated tent option"],
  },
  {
    name: "Music Row Conservatory",
    city: "Nashville",
    state: "Tennessee",
    stateCode: "TN",
    styleSlug: "historic-ballroom",
    tagline: "Restored conservatory with a public Saturday card.",
    description:
      "Sample Nashville conservatory. Stained glass, a sprung floor, and a listing that shows Friday and Sunday discounts against the Saturday peak.",
    weekday: 3500, friday: 6100, saturday: 8400, sunday: 5600,
    peak: [8400, 10900], offpeak: [6100, 8400], guests: [50, 210], hours: 8,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    sponsor: true,
    amenities: ["Sprung floor", "Garden court", "Stage", "Bridal parlor"],
  },
  {
    name: "Riverfront Terminal Hall",
    city: "Chattanooga",
    state: "Tennessee",
    stateCode: "TN",
    styleSlug: "waterfront",
    tagline: "River terminal hall with BYO catering allowed.",
    description:
      "Sample Chattanooga riverfront hall. Wide doors open to a terrace; the posted rental includes indoor climate control and a rain-proof ceremony option.",
    weekday: 2800, friday: 4900, saturday: 6500, sunday: 4400,
    peak: [6500, 8400], offpeak: [4900, 6500], guests: [40, 200], hours: 9,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["River terrace", "Terminal hall", "Loading bay", "Public garage nearby"],
  },
  {
    name: "Savannah Lantern House",
    city: "Savannah",
    state: "Georgia",
    stateCode: "GA",
    styleSlug: "historic-ballroom",
    tagline: "Townhouse ballroom with courtyard ceremony rates.",
    description:
      "Sample Savannah townhouse. Courtyard ceremony, upstairs ballroom, and a published policy that outside cakes and caterers are welcome.",
    weekday: 3300, friday: 5800, saturday: 7700, sunday: 5300,
    peak: [7700, 10100], offpeak: [5800, 7700], guests: [30, 130], hours: 8,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Courtyard", "Ballroom", "Parlor suite", "Street permit notes"],
  },
  {
    name: "Atlanta Conservancy Hall",
    city: "Atlanta",
    state: "Georgia",
    stateCode: "GA",
    styleSlug: "garden-vineyard",
    tagline: "Garden hall with weekday pricing under Saturday peak.",
    description:
      "Sample Atlanta garden hall. Camellia walk, glass pavilion, and a rate card that lists included hours and a guest-count band for seated dinners.",
    weekday: 3700, friday: 6300, saturday: 8100, sunday: 5700,
    peak: [8100, 10600], offpeak: [6300, 8100], guests: [40, 180], hours: 9,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Camellia walk", "Glass pavilion", "Prep kitchen", "Valet circle"],
  },
  {
    name: "Blue Ridge Timber Barn",
    city: "Asheville",
    state: "North Carolina",
    stateCode: "NC",
    styleSlug: "barn-estate",
    tagline: "Mountain barn with leaf-season peak ranges.",
    description:
      "Sample Asheville barn. October Saturdays sit at the top of the peak range; the listing also shows January–March off-peak Saturdays.",
    weekday: 3200, friday: 5700, saturday: 7500, sunday: 5100,
    peak: [7500, 10200], offpeak: [5400, 7500], guests: [40, 160], hours: 12,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Mountain overlook", "Timber barn", "Fire circle", "Cabin suite"],
  },
  {
    name: "Willamette Barn & Grove",
    city: "Willamette Valley",
    state: "Oregon",
    stateCode: "OR",
    styleSlug: "garden-vineyard",
    tagline: "Hazelnut grove and barn with BYO bar allowed.",
    description:
      "Sample Willamette Valley listing. Grove ceremony, barn dinner, and a published rule that couples may bring wine with a licensed server.",
    weekday: 3400, friday: 5900, saturday: 7800, sunday: 5400,
    peak: [7800, 9900], offpeak: [5900, 7800], guests: [40, 170], hours: 12,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    sponsor: true,
    amenities: ["Hazelnut grove", "Reception barn", "Farm stay hold", "String lights"],
  },
  {
    name: "Pearl District Kiln",
    city: "Portland",
    state: "Oregon",
    stateCode: "OR",
    styleSlug: "modern-loft",
    tagline: "Brick kiln loft with a simple four-day rate card.",
    description:
      "Sample Portland loft in a former kiln. The listing shows weekday, Friday, Saturday, and Sunday starting prices plus a 200-guest maximum.",
    weekday: 2900, friday: 5100, saturday: 6800, sunday: 4600,
    peak: [6800, 8600], offpeak: [5100, 6800], guests: [40, 200], hours: 9,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: false,
    amenities: ["Brick walls", "Skylights", "Prep kitchen", "Bike valet"],
  },
  {
    name: "Elliott Bay Hall",
    city: "Seattle",
    state: "Washington",
    stateCode: "WA",
    styleSlug: "waterfront",
    tagline: "Bay hall with ferry-view ceremony pricing.",
    description:
      "Sample Seattle waterfront hall. Indoor ceremony and reception, outdoor toast deck, and Saturday peak that includes chairs and a house sound system.",
    weekday: 4100, friday: 6900, saturday: 8900, sunday: 6400,
    peak: [8900, 11600], offpeak: [6900, 8900], guests: [40, 180], hours: 8,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Toast deck", "Bay windows", "House sound", "Green room"],
  },
  {
    name: "Walla Walla Vineyard Barn",
    city: "Walla Walla",
    state: "Washington",
    stateCode: "WA",
    styleSlug: "garden-vineyard",
    tagline: "Vineyard barn with harvest peak and winter off-peak.",
    description:
      "Sample Walla Walla vineyard barn. The card separates harvest Saturdays from winter off-peak and notes that estate wine service is optional.",
    weekday: 3000, friday: 5300, saturday: 7200, sunday: 4900,
    peak: [7200, 9400], offpeak: [5300, 7200], guests: [30, 150], hours: 10,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Vineyard aisle", "Barrel room", "Barn hall", "Picnic lawn"],
  },
  {
    name: "West Loop Printworks",
    city: "Chicago",
    state: "Illinois",
    stateCode: "IL",
    styleSlug: "modern-loft",
    tagline: "Printworks loft with posted overtime and capacity.",
    description:
      "Sample Chicago loft. The listing publishes Saturday starting price, guest maximum, and a BYO catering flag so couples can compare without a sales call.",
    weekday: 3600, friday: 6400, saturday: 8500, sunday: 5900,
    peak: [8500, 11200], offpeak: [6400, 8500], guests: [50, 230], hours: 8,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: false,
    sponsor: true,
    amenities: ["Column hall", "Mezzanine bar", "Freight access", "Coat check"],
  },
  {
    name: "Berkshire Mill House",
    city: "Berkshires",
    state: "Massachusetts",
    stateCode: "MA",
    styleSlug: "barn-estate",
    tagline: "Mill house and meadow with foliage peak pricing.",
    description:
      "Sample Berkshires mill house. Meadow ceremony, mill reception, and foliage-season Saturday peak listed beside a quieter spring band.",
    weekday: 4300, friday: 7400, saturday: 9700, sunday: 6900,
    peak: [9700, 12800], offpeak: [7400, 9700], guests: [40, 160], hours: 12,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Mill hall", "Meadow aisle", "Mill pond", "Guest cottage"],
  },
  {
    name: "Boston Harbor Conservatory",
    city: "Boston",
    state: "Massachusetts",
    stateCode: "MA",
    styleSlug: "historic-ballroom",
    tagline: "Harbor conservatory with Sunday brunch rates.",
    description:
      "Sample Boston conservatory. Glass roof, harbor terrace, and a card that lists Sunday brunch receptions below Saturday dinner pricing.",
    weekday: 5200, friday: 8600, saturday: 11400, sunday: 7900,
    peak: [11400, 14800], offpeak: [8600, 11400], guests: [40, 190], hours: 8,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: true,
    amenities: ["Glass roof", "Harbor terrace", "In-house catering", "Coat room"],
  },
  {
    name: "Sonoran Courtyard Resort",
    city: "Scottsdale",
    state: "Arizona",
    stateCode: "AZ",
    styleSlug: "hotel-resort",
    tagline: "Desert resort courtyard with published room-block notes.",
    description:
      "Sample Scottsdale resort. Courtyard ceremony, ballroom reception, and a rate card that separates venue rental from optional room-block minimums.",
    weekday: 6400, friday: 9800, saturday: 13200, sunday: 9100,
    peak: [13200, 17200], offpeak: [9800, 13200], guests: [40, 240], hours: 8,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Courtyard", "Ballroom", "Guest rooms", "Spa hold"],
  },
  {
    name: "Tucson Adobe Garden",
    city: "Tucson",
    state: "Arizona",
    stateCode: "AZ",
    styleSlug: "garden-vineyard",
    tagline: "Adobe garden with monsoon-season rain plan pricing.",
    description:
      "Sample Tucson adobe garden. Outdoor dinner under palo verde trees; indoor sala is the rain plan at the same rental price.",
    weekday: 2700, friday: 4600, saturday: 6100, sunday: 4200,
    peak: [6100, 7900], offpeak: [4600, 6100], guests: [30, 140], hours: 9,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Adobe sala", "Garden dinner", "Fountain court", "Shade ramada"],
  },
  {
    name: "Charleston Lantern Hall",
    city: "Charleston",
    state: "South Carolina",
    stateCode: "SC",
    styleSlug: "historic-ballroom",
    tagline: "Historic hall with courtyard ceremony and listed fees.",
    description:
      "Sample Charleston hall. Courtyard ceremony, upstairs ballroom, and a published Saturday peak that includes tables, chairs, and a day porter.",
    weekday: 3900, friday: 6800, saturday: 9100, sunday: 6300,
    peak: [9100, 11900], offpeak: [6800, 9100], guests: [40, 170], hours: 8,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    sponsor: true,
    amenities: ["Courtyard", "Ballroom", "Piazza", "Carriage notes"],
  },
  {
    name: "Charlottesville Orchard Estate",
    city: "Charlottesville",
    state: "Virginia",
    stateCode: "VA",
    styleSlug: "barn-estate",
    tagline: "Orchard estate with Blue Ridge views and BYO catering.",
    description:
      "Sample Charlottesville estate. Orchard aisle, bank barn, and a listing that shows guest minimums for Saturday peak weekends.",
    weekday: 3800, friday: 6600, saturday: 8700, sunday: 6100,
    peak: [8700, 11300], offpeak: [6600, 8700], guests: [50, 180], hours: 12,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Orchard aisle", "Bank barn", "Ridge view", "Farmhouse suite"],
  },
  {
    name: "Biscayne Glass Pavilion",
    city: "Miami",
    state: "Florida",
    stateCode: "FL",
    styleSlug: "waterfront",
    tagline: "Bay pavilion with indoor climate control and peak rates.",
    description:
      "Sample Miami bay pavilion. The card lists Saturday peak, Sunday brunch pricing, and a no-BYO alcohol policy with in-house bar packages starting separately.",
    weekday: 7100, friday: 10800, saturday: 14200, sunday: 9900,
    peak: [14200, 18400], offpeak: [10800, 14200], guests: [40, 200], hours: 8,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: true,
    featured: true,
    amenities: ["Bay terrace", "Glass pavilion", "Valet", "Getting-ready suites"],
  },
  {
    name: "St. Augustine Courtyard House",
    city: "St. Augustine",
    state: "Florida",
    stateCode: "FL",
    styleSlug: "historic-ballroom",
    tagline: "Coquina courtyard house with weekday elopement rates.",
    description:
      "Sample St. Augustine courtyard house. Weekday elopements start well below Saturday peak; the listing shows both so couples can compare.",
    weekday: 2400, friday: 4500, saturday: 6200, sunday: 4100,
    peak: [6200, 8100], offpeak: [4500, 6200], guests: [20, 110], hours: 7,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Coquina courtyard", "Loggia", "Parlor", "Garden gate"],
  },
  {
    name: "Park City Timber Lodge",
    city: "Park City",
    state: "Utah",
    stateCode: "UT",
    styleSlug: "hotel-resort",
    tagline: "Ski-town lodge with winter peak and summer off-peak.",
    description:
      "Sample Park City lodge. Winter Saturdays sit at the top of the peak range; summer Sundays are listed in the off-peak band.",
    weekday: 6800, friday: 11200, saturday: 14900, sunday: 10400,
    peak: [14900, 19800], offpeak: [10400, 14900], guests: [30, 160], hours: 8,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: true,
    amenities: ["Lodge hall", "Alpine terrace", "Guest rooms", "Heated tent"],
  },
  {
    name: "Napa Stone Cellar",
    city: "Napa",
    state: "California",
    stateCode: "CA",
    styleSlug: "garden-vineyard",
    tagline: "Working cellar with a smaller guest cap and posted rates.",
    description:
      "Sample Napa cellar room for intimate weddings. The listing is clear about the 90-guest maximum and the Saturday starting price.",
    weekday: 4800, friday: 7600, saturday: 9900, sunday: 7100,
    peak: [9900, 12600], offpeak: [7600, 9900], guests: [20, 90], hours: 8,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Barrel room", "Crush pad", "Garden terrace", "Tasting salon"],
  },
  {
    name: "Austin Warehouse Chapel",
    city: "Austin",
    state: "Texas",
    stateCode: "TX",
    styleSlug: "modern-loft",
    tagline: "East-side warehouse with chapel light and BYO bar.",
    description:
      "Sample Austin warehouse. Tall windows, a side yard, and a published policy that licensed bartenders may pour client-provided beer and wine.",
    weekday: 2800, friday: 4900, saturday: 6700, sunday: 4500,
    peak: [6700, 8600], offpeak: [4900, 6700], guests: [40, 180], hours: 10,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Side yard", "Tall windows", "Prep kitchen", "Street parking"],
  },
  {
    name: "Hudson Ballroom Rooms",
    city: "Hudson Valley",
    state: "New York",
    stateCode: "NY",
    styleSlug: "historic-ballroom",
    tagline: "Inn ballroom with lodging hold and Sunday rates.",
    description:
      "Sample Hudson inn ballroom. The rental card lists Sunday pricing and notes that a room block is optional, not required to see the venue fee.",
    weekday: 4100, friday: 6900, saturday: 9200, sunday: 6400,
    peak: [9200, 11800], offpeak: [6900, 9200], guests: [30, 140], hours: 9,
    byoAlcohol: false, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Inn ballroom", "Porch", "Guest rooms", "Garden stair"],
  },
  {
    name: "Denver Union Atrium",
    city: "Denver",
    state: "Colorado",
    stateCode: "CO",
    styleSlug: "historic-ballroom",
    tagline: "Station atrium with a public capacity and price band.",
    description:
      "Sample Denver atrium. The listing shows Saturday peak, weekday starting price, and a 260-guest maximum for standing receptions.",
    weekday: 5400, friday: 8800, saturday: 11600, sunday: 8100,
    peak: [11600, 14900], offpeak: [8800, 11600], guests: [60, 260], hours: 7,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: false,
    amenities: ["Atrium hall", "House catering", "Transit access", "Balcony"],
  },
  {
    name: "Nashville Garden Estate",
    city: "Nashville",
    state: "Tennessee",
    stateCode: "TN",
    styleSlug: "garden-vineyard",
    tagline: "Garden estate with boxwood aisle and listed hours.",
    description:
      "Sample Nashville garden estate. Boxwood aisle, glass tent option, and Saturday peak that includes 10 hours and a rain tent pad.",
    weekday: 4400, friday: 7200, saturday: 9500, sunday: 6800,
    peak: [9500, 12400], offpeak: [7200, 9500], guests: [40, 190], hours: 10,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Boxwood aisle", "Glass tent pad", "Garden rooms", "Fountain lawn"],
  },
  {
    name: "Savannah River House",
    city: "Savannah",
    state: "Georgia",
    stateCode: "GA",
    styleSlug: "waterfront",
    tagline: "River house with dock ceremony and indoor salon.",
    description:
      "Sample Savannah river house. Dock ceremony, salon reception, and a published BYO catering flag for couples who already have a chef.",
    weekday: 3600, friday: 6200, saturday: 8300, sunday: 5700,
    peak: [8300, 10800], offpeak: [6200, 8300], guests: [30, 120], hours: 8,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["River dock", "Salon", "Porch dinner", "Garden gate"],
  },
  {
    name: "Asheville Glass Conservatory",
    city: "Asheville",
    state: "North Carolina",
    stateCode: "NC",
    styleSlug: "garden-vineyard",
    tagline: "Mountain conservatory with weekday starting prices.",
    description:
      "Sample Asheville conservatory. The card lists weekday starting price beside Saturday peak so smaller parties can compare.",
    weekday: 2900, friday: 5200, saturday: 6900, sunday: 4700,
    peak: [6900, 8800], offpeak: [5200, 6900], guests: [24, 120], hours: 8,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Conservatory", "Fern garden", "Stone terrace", "Prep pantry"],
  },
  {
    name: "Portland River Lodge",
    city: "Portland",
    state: "Oregon",
    stateCode: "OR",
    styleSlug: "hotel-resort",
    tagline: "River lodge with room block optional and rates posted.",
    description:
      "Sample Portland river lodge. Venue rental is listed separately from optional guest rooms so couples can see the event cost first.",
    weekday: 4700, friday: 7600, saturday: 10100, sunday: 7200,
    peak: [10100, 13200], offpeak: [7600, 10100], guests: [40, 200], hours: 8,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: true,
    amenities: ["River lawn", "Lodge hall", "Guest rooms", "In-house catering"],
  },
  {
    name: "Seattle Foundry Chapel",
    city: "Seattle",
    state: "Washington",
    stateCode: "WA",
    styleSlug: "modern-loft",
    tagline: "Foundry chapel with a rain-proof indoor ceremony.",
    description:
      "Sample Seattle foundry. Indoor ceremony and dinner, a published Saturday starting price, and BYO catering allowed after a kitchen walkthrough.",
    weekday: 3300, friday: 5800, saturday: 7600, sunday: 5300,
    peak: [7600, 9700], offpeak: [5800, 7600], guests: [40, 170], hours: 9,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: false,
    amenities: ["Foundry nave", "Steel windows", "Prep kitchen", "Green room"],
  },
  {
    name: "Chicago River Ballroom",
    city: "Chicago",
    state: "Illinois",
    stateCode: "IL",
    styleSlug: "hotel-resort",
    tagline: "River hotel ballroom with Sunday pricing listed.",
    description:
      "Sample Chicago hotel ballroom. The listing shows Sunday rates below Saturday peak and notes that in-house catering is required.",
    weekday: 6100, friday: 9800, saturday: 12900, sunday: 8900,
    peak: [12900, 16800], offpeak: [9800, 12900], guests: [50, 280], hours: 7,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: false,
    featured: true,
    amenities: ["River ballroom", "Pre-function", "Guest rooms", "Valet"],
  },
  {
    name: "Berkshires Lake House",
    city: "Berkshires",
    state: "Massachusetts",
    stateCode: "MA",
    styleSlug: "waterfront",
    tagline: "Lake house with dock ceremony and barn dinner.",
    description:
      "Sample Berkshires lake house. Dock ceremony, barn dinner, and a published off-peak Saturday band for April and November.",
    weekday: 4000, friday: 6900, saturday: 9100, sunday: 6400,
    peak: [9100, 11800], offpeak: [6900, 9100], guests: [30, 140], hours: 11,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Lake dock", "Dinner barn", "Boathouse", "Meadow parking"],
  },
  {
    name: "Scottsdale Loft Hall",
    city: "Scottsdale",
    state: "Arizona",
    stateCode: "AZ",
    styleSlug: "modern-loft",
    tagline: "Desert loft hall with a clear guest-count band.",
    description:
      "Sample Scottsdale loft. The listing publishes min and max guests, Saturday starting price, and a BYO catering flag.",
    weekday: 3000, friday: 5200, saturday: 6900, sunday: 4700,
    peak: [6900, 8800], offpeak: [5200, 6900], guests: [40, 180], hours: 9,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Courtyard", "Loft hall", "Shade sails", "Prep kitchen"],
  },
  {
    name: "Charleston Harbor Inn",
    city: "Charleston",
    state: "South Carolina",
    stateCode: "SC",
    styleSlug: "hotel-resort",
    tagline: "Harbor inn with published ceremony and reception fees.",
    description:
      "Sample Charleston harbor inn. Ceremony lawn and inn dining room are priced on the same card, with Saturday peak listed in full.",
    weekday: 5600, friday: 8900, saturday: 11800, sunday: 8200,
    peak: [11800, 15200], offpeak: [8900, 11800], guests: [30, 150], hours: 8,
    byoAlcohol: false, byoCatering: false, indoor: true, outdoor: true,
    amenities: ["Harbor lawn", "Inn dining", "Guest rooms", "Piazza"],
  },
  {
    name: "Park City Meadow Barn",
    city: "Park City",
    state: "Utah",
    stateCode: "UT",
    styleSlug: "barn-estate",
    tagline: "Meadow barn with summer peak and winter indoor rates.",
    description:
      "Sample Park City meadow barn. Summer Saturdays use the outdoor peak; winter receptions move indoors at the published indoor Saturday rate.",
    weekday: 4200, friday: 7100, saturday: 9400, sunday: 6600,
    peak: [9400, 12600], offpeak: [7100, 9400], guests: [40, 160], hours: 10,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Meadow aisle", "Timber barn", "Fire lounge", "Shuttle loop"],
  },
  {
    name: "Miami Design Loft",
    city: "Miami",
    state: "Florida",
    stateCode: "FL",
    styleSlug: "modern-loft",
    tagline: "Design-district loft with weekday starting prices.",
    description:
      "Sample Miami loft. The card lists weekday starting price, Saturday peak, and a BYO catering flag for couples bringing a chef.",
    weekday: 3500, friday: 6100, saturday: 8200, sunday: 5600,
    peak: [8200, 10600], offpeak: [6100, 8200], guests: [40, 190], hours: 8,
    byoAlcohol: true, byoCatering: true, indoor: true, outdoor: true,
    amenities: ["Courtyard", "Loft hall", "Loading dock", "Green room"],
  },
];

export const VENUE_SEEDS: VenueSeed[] = DRAFTS.map(draft);

export function seedStats() {
  const states = new Set(VENUE_SEEDS.map((v) => v.state));
  const cities = new Set(VENUE_SEEDS.map((v) => `${v.state}:${v.city}`));
  const styles = new Set(VENUE_SEEDS.map((v) => v.styleSlug));
  return { venues: VENUE_SEEDS.length, states: states.size, cities: cities.size, styles: styles.size };
}
