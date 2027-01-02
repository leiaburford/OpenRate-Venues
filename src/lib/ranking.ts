export type RankingFaq = {
  question: string;
  answer: string;
};

export type RankingGuide = {
  h1: string;
  heading: string;
  paragraphs: string[];
  faq: RankingFaq;
};

export type ContextLink = {
  href: string;
  anchor: string;
};

export const RANKING_GUIDES: Record<string, RankingGuide> = {
  "/states/arizona": {
    h1: "Affordable Wedding Venues & Venue Pricing in Arizona",
    heading: "How to Lower the Total Cost of an Arizona Wedding Venue",
    paragraphs: [
      "A lower starting price does not always mean a lower total wedding cost. When comparing affordable wedding venues in Arizona, ask each venue for the same estimate based on your guest count, preferred season, and ceremony and reception plans.",
      "Ask whether weekday, Sunday, or off-season dates have different rates, and whether the venue offers shorter rental periods. A smaller guest list can also reduce spending on catering, tables, and linens, but check for minimum food or beverage requirements.",
      "Arizona's climate makes timing and comfort important. For a Phoenix-area celebration in warmer months, ask whether outdoor ceremony spaces have shade, whether indoor air-conditioned space is available, and whether cooling equipment costs extra. For cooler desert evenings, ask about heating. Get written confirmation of any backup location in case of weather.",
      "Check which rentals are included. Tables, chairs, lighting, and sound equipment may be part of one venue's package and separate expenses at another. If outside catering or alcohol is allowed, ask about delivery, setup, and cleanup fees.",
      "Finally, compare taxes, service charges, deposits, cancellation terms, and overtime rates. Add those items to the advertised price before deciding which Arizona venue is the most economical for your event.",
    ],
    faq: {
      question: "How can I find a less expensive wedding date in Arizona?",
      answer:
        "Ask venues to quote several dates, including weekdays and dates outside their busiest periods. Compare the total cost for each date, including required rentals and seasonal heating or cooling.",
    },
  },
  "/states/colorado/brighton": {
    h1: "Event Venues in Brighton, CO",
    heading: "Planning an Event at a Brighton, Colorado Venue",
    paragraphs: [
      "When comparing an event venue in Brighton, start with the layout you need. A room's maximum capacity may differ for seated dinners, ceremonies, and receptions with a dance floor. Ask for the capacity under your planned setup, and request a floor plan if one is available.",
      "Brighton is northeast of Denver. If many guests will stay in Denver or arrive through Denver International Airport, include travel arrangements in your planning. Ask the venue about guest parking, accessible entrances, and space for shuttles or rideshare pickups.",
      "Colorado weather can change quickly, so ask what indoor backup is available for an outdoor ceremony or gathering. For winter events, check lighting, heating, and whether entrances and walkways are cleared. For summer events, ask about shade and cooling in any outdoor area.",
      "Confirm the full rental window. The time available for vendors to set up and for cleanup after guests leave may differ from the hours listed for the event itself. Ask about music or noise limits, required insurance, and whether the venue requires particular caterers or bartenders.",
      "If you are planning a meeting or smaller gathering rather than a wedding, ask whether the venue rents only part of the space or offers shorter bookings. Request those terms in writing before paying a deposit.",
    ],
    faq: {
      question: "What should I ask before booking a Brighton, CO event venue?",
      answer:
        "Ask about capacity for your layout, setup and cleanup hours, included furniture, catering rules, parking, noise limits, and the indoor backup plan for outdoor events.",
    },
  },
  "/states/tennessee/brentwood": {
    h1: "Event Space in Brentwood, TN for Weddings & Private Events",
    heading: "Booking Brentwood Event Space for Guests Visiting Nashville",
    paragraphs: [
      "Brentwood is south of Nashville in Williamson County. If you are booking event space there for a wedding reception or private gathering, decide early where most guests will stay. Guests lodging in Nashville will need to plan transportation to and from Brentwood, so ask the venue about shuttle access, pickup areas, and parking limits.",
      "Give each venue a draft timeline that includes vendor arrival, setup, the event itself, and cleanup. Ask which of those hours are included in the rental and what overtime costs. If the ceremony and reception will be held at the same location, ask whether the room needs to be reset between them and who handles that work.",
      "For a Nashville-area wedding reception, confirm rules for caterers, alcohol service, decorations, and amplified music. Some venues require vendors to provide certificates of insurance. Ask for those requirements before signing contracts with outside vendors.",
      "Check accessibility throughout the route guests will use, including parking, entrances, restrooms, and outdoor areas. If you need a space for a business meeting or a smaller private event, ask about audiovisual equipment, internet access, and room configurations.",
      "Compare cancellation and date-change policies as well as price. A detailed written agreement helps prevent misunderstandings about what the booking includes.",
    ],
    faq: {
      question: "Is Brentwood, TN a practical location for a wedding reception with Nashville guests?",
      answer:
        "It can be, especially if guests are given clear transportation and lodging information. Ask the venue about parking and shuttle arrangements, and allow extra travel time during busy periods.",
    },
  },
  "/states/georgia/savannah": {
    h1: "Affordable Wedding Venues in Savannah, GA",
    heading: "Budgeting for a Smaller Wedding in Savannah",
    paragraphs: [
      "A smaller wedding can reduce costs, but the savings depend on how a Savannah venue prices its space. Some venues charge a flat rental fee, while others set minimum guest counts or food and beverage spending. Ask for a quote based on your actual guest count before assuming a micro wedding will cost proportionally less.",
      "Consider simplifying the schedule by holding the ceremony and reception in one place. This can reduce transportation and setup costs. Another option is to ask about dates or times that the venue prices differently.",
      "Savannah's weather should be part of the budget. In warm, humid months, ask whether an outdoor space has shade or whether guests can move into an air-conditioned room. During periods when rain or tropical weather is possible, ask about the backup plan and whether using it changes the price.",
      "If guests are traveling from out of town, think about how they will reach the venue. A venue outside the historic center may involve different transportation needs from one within walking distance of hotels. Ask about parking and guest access.",
      "List every expected expense alongside the venue rental: catering, beverages, rentals, staffing, cleaning, taxes, and service charges. Check which items are mandatory. This gives you a realistic total and makes it easier to compare affordable wedding venues in Savannah.",
    ],
    faq: {
      question: "Does a micro wedding always cost less at a Savannah venue?",
      answer:
        "Not necessarily. Some venues have minimum rental fees or catering minimums. Ask for a complete quote for your guest count and compare it with other venues using the same assumptions.",
    },
  },
  "/venues/tampa-greenhouses-at-fallen-oak-farms": {
    h1: "Tampa GreenHouses at Fallen Oak Farms Wedding Venue in Valrico, FL",
    heading: "Comparing Packages at Tampa GreenHouses",
    paragraphs: [
      "Tampa GreenHouses at Fallen Oak Farms is listed as a greenhouse wedding venue in Valrico, Florida, outside Tampa. Its listing describes separate packages rather than different rates for each day of the week, so compare packages by what they include as well as by guest capacity.",
      "Ask the venue for a current written description of each package you are considering. Confirm the number of guests allowed, the hours included for setup and cleanup, furniture, and whether any planning or coordination services are provided. If a package covers more than one day, ask which spaces are available on each day.",
      "The listing describes the pricing as venue rental only. Build a separate budget for catering, beverages, rentals, lighting, and any other services not included, and ask which outside vendors are permitted.",
      "For a greenhouse event, ask how the space is cooled or heated and how guests are accommodated during rain. In the Tampa area, it is also useful to ask about the venue's policies for postponement or rescheduling because of severe weather.",
      "Send guests the Valrico location rather than simply referring to Tampa, and check parking and transportation details with the venue. Confirm all current terms directly before booking, since published packages can change.",
    ],
    faq: {
      question: "Where is Tampa GreenHouses at Fallen Oak Farms?",
      answer:
        "The venue is in Valrico, Florida, near Tampa. Check with the venue for arrival, parking, and transportation instructions before sending details to guests.",
    },
  },
  "/venues/ashley-river-hall-charleston": {
    h1: "Ashley River Hall: Charleston, SC Wedding Venue Prices",
    heading: "What to Confirm Before Booking Ashley River Hall",
    paragraphs: [
      "Ashley River Hall is listed as a Charleston wedding venue with an indoor chapel and a riverfront patio. If you are considering it for both a ceremony and a reception, ask how guests move between those spaces and whether the rental includes use of both areas for your full event.",
      "The listing shows different published rates depending on the day of the week. Request a quote for your specific date and ask whether it is treated as peak or off-peak. Confirm how many hours are included, when vendors may arrive, and when cleanup must be finished.",
      "Several policies on this listing, including catering and alcohol, are marked for confirmation with the venue. Ask whether you must use approved caterers, whether outside alcohol is allowed, and whether bartending or insurance requirements apply. Get the answers in writing.",
      "Tables and chairs are listed for the venue, but confirm which quantities and styles are included in your package and whether linens, lighting, or sound equipment require separate rental. If you plan to use the patio, ask how rain or other weather would affect that plan and whether there is an indoor alternative.",
      "Also request details on parking, accessibility, deposits, and cancellation terms. Use the final contract, rather than a directory listing, as the binding description of your booking.",
    ],
    faq: {
      question: "Can a ceremony and reception both take place at Ashley River Hall?",
      answer:
        "The listing describes an indoor chapel and a riverfront patio. Ask the venue to confirm which spaces your booking includes and whether both a ceremony and reception can be held during the same rental.",
    },
  },
  "/styles/barn-estate": {
    h1: "Barn & Estate Wedding Venue Prices",
    heading: "Extra Costs to Check When Pricing a Barn or Estate Wedding",
    paragraphs: [
      "Barn and estate venues can offer a distinctive setting, but the base rental may cover fewer services than a hotel or event center. Before comparing prices, ask each venue for a list of included furniture, equipment, and staff.",
      "For a barn wedding, check heating, air conditioning, ventilation, and restrooms. Outdoor ceremonies may require a tent or another covered backup area. Ask whether the venue supplies that backup, and when you would need to decide to use it.",
      "Power and catering facilities also vary. Ask whether the site has a kitchen or only a preparation area, and whether bands, DJs, and lighting can use existing electrical connections. If generators are needed, include them in the budget.",
      "Check access for guests and vendors. Rural or large estate properties may have unpaved parking or paths between the ceremony and reception. Ask how guests with limited mobility can move around the property, and what happens to parking after heavy rain.",
      "Review restrictions on decorations, open flames, confetti, and music, along with the time events must end. If the venue requires cleanup or allows the rental only during certain hours, include those costs and time limits in your comparison. Contact each listed venue directly for its current price; this page covers the venues specifically listed here and does not represent every venue with a similar style.",
    ],
    faq: {
      question: "Are catering and rentals included in barn wedding venue prices?",
      answer:
        "It depends on the venue. Some include tables and chairs, while others rent only the space. Ask for an itemized list of included services and required outside vendors.",
    },
  },
};

export const CONTEXT_LINKS: Record<string, ContextLink[]> = {
  "/": [
    { href: "/states/arizona", anchor: "affordable wedding venues in Arizona" },
    { href: "/states/colorado/brighton", anchor: "event venue in Brighton, CO" },
    { href: "/states/tennessee/brentwood", anchor: "event space in Brentwood, TN" },
    { href: "/states/georgia/savannah", anchor: "affordable wedding venues in Savannah, GA" },
    { href: "/styles/barn-estate", anchor: "barn wedding venue prices" },
  ],
  "/directory": [
    { href: "/states/arizona", anchor: "Arizona wedding venue prices" },
    { href: "/states/colorado/brighton", anchor: "Brighton, Colorado event venues" },
    { href: "/states/tennessee/brentwood", anchor: "Brentwood, Tennessee event spaces" },
    { href: "/states/georgia/savannah", anchor: "Savannah wedding venue prices" },
    { href: "/venues/tampa-greenhouses-at-fallen-oak-farms", anchor: "Tampa GreenHouses packages" },
    { href: "/venues/ashley-river-hall-charleston", anchor: "Ashley River Hall wedding venue" },
  ],
  "/states/colorado": [{ href: "/states/arizona", anchor: "compare Arizona wedding venue costs" }],
  "/states/colorado/denver": [{ href: "/states/colorado/brighton", anchor: "compare event venues in Brighton" }],
  "/states/colorado/broomfield": [{ href: "/states/colorado/brighton", anchor: "Brighton, CO wedding and event spaces" }],
  "/states/tennessee/spring-hill": [{ href: "/states/tennessee/brentwood", anchor: "event space near Brentwood" }],
  "/states/tennessee": [{ href: "/states/tennessee/brentwood", anchor: "Brentwood wedding reception venues" }],
  "/states/georgia/rincon": [{ href: "/states/georgia/savannah", anchor: "wedding venues in nearby Savannah" }],
  "/states/georgia": [{ href: "/states/georgia/savannah", anchor: "Savannah, GA wedding costs" }],
  "/styles/garden-vineyard": [
    { href: "/venues/tampa-greenhouses-at-fallen-oak-farms", anchor: "Tampa GreenHouses at Fallen Oak Farms" },
    { href: "/styles/barn-estate", anchor: "compare barn and estate wedding venue prices" },
  ],
  "/states/florida": [{ href: "/venues/tampa-greenhouses-at-fallen-oak-farms", anchor: "Tampa GreenHouses wedding venue in Valrico" }],
  "/venues/sunken-gardens-st-petersburg": [
    { href: "/venues/tampa-greenhouses-at-fallen-oak-farms", anchor: "compare Tampa GreenHouses near Tampa" },
  ],
  "/styles/waterfront": [{ href: "/venues/ashley-river-hall-charleston", anchor: "Ashley River Hall wedding venue in Charleston" }],
  "/states/south-carolina": [{ href: "/venues/ashley-river-hall-charleston", anchor: "Ashley River Hall Charleston prices" }],
  "/venues/the-island-house-johns-island": [
    { href: "/venues/ashley-river-hall-charleston", anchor: "compare Ashley River Hall in Charleston" },
  ],
  "/states/texas/fredericksburg": [
    { href: "/styles/barn-estate", anchor: "barn and estate wedding prices across locations" },
  ],
};

export function rankingGuide(path: string): RankingGuide | undefined {
  return RANKING_GUIDES[path];
}

export function contextLinks(path: string): ContextLink[] {
  return CONTEXT_LINKS[path] ?? [];
}

export function faqJsonLd(faq: RankingFaq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      },
    ],
  };
}
