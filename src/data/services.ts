export type Faq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  eventType: string;
  teluguName?: string;
  h1: string;
  summary: string;
  metaDescription: string;
  heroAlt: string;
  heroImage?: string;
  imageCredit?: string;
  whatsappMessage: string;
  galleryFilter: string;
  possibleElements: string[];
  faqs: Faq[];
  relatedServices: string[];
  homeVsHall: string;
};

export const services: Service[] = [
  {
    slug: "wedding-decor",
    title: "Wedding Decor",
    shortTitle: "Wedding",
    eventType: "Wedding",
    h1: "Wedding Decor in Hyderabad & Karimnagar",
    summary:
      "Traditional Telugu wedding decoration for halls, lawns and homes. Kalamkari-inspired backdrops we create, brass deepams, marigold, banana leaf and jasmine - with your name, in Telugu, on the board.",
    metaDescription:
      "Traditional Telugu wedding decor for Hyderabad and Karimnagar halls, lawns and homes. Kalamkari backdrops, brass, marigold and personalised name boards. Check your date on WhatsApp.",
    heroAlt: "Traditional wedding setup with Kalamkari-inspired backdrop, florals and brass accents",
    heroImage: "/images/services/wedding-mandap.webp",
    imageCredit: "Photo: Wikilover90 / CC BY-SA 4.0 / resized",
    whatsappMessage:
      "Hi Samyoga, I need wedding decor in [Hyderabad/Karimnagar] on [date]. Please share packages.",
    galleryFilter: "wedding",
    possibleElements: [
      "Kalamkari-inspired backdrop panels",
      "Marigold and jasmine florals",
      "Brass deepams",
      "Banana leaf and mango leaves",
      "Personalised name board in English and Telugu script",
      "Traditional throne or seating accents",
    ],
    faqs: [
      {
        question: "Can you create a Kalamkari or custom theme?",
        answer:
          "Yes - Kalamkari-inspired backdrops we create, and custom themes can be discussed. Send your photos, venue and theme; Samyoga will confirm what can be made and any lead time.",
      },
      {
        question: "Do you decorate halls and homes?",
        answer:
          "Samyoga serves hall, lawn and home functions. Send a photo of your venue or room for an exact quote.",
      },
      {
        question: "Do you travel to Karimnagar? Is there a travel charge?",
        answer:
          "Samyoga serves both Hyderabad and Karimnagar. Any travel charge or conditions are confirmed in your quote.",
      },
      {
        question: "Can I see more photos of wedding setups?",
        answer:
          "See the filtered gallery, or send more photos and what you liked on WhatsApp.",
      },
    ],
    relatedServices: ["haldi-mangala-snanam-decor", "pellikoduku-pellikuthuru-decor", "sangeet-decor"],
    homeVsHall: "For home functions, send a room photo and available space. For halls and lawns, share dimensions, ceiling height, lighting and the function schedule.",
  },
  {
    slug: "haldi-mangala-snanam-decor",
    title: "Haldi & Mangala Snanam Decor",
    shortTitle: "Haldi",
    eventType: "Haldi",
    h1: "Haldi & Mangala Snanam Decor in Hyderabad & Karimnagar",
    summary:
      "Grand morning-function decoration with marigold, brass urlis, yellow, white and peach accents, banana leaf and personalised welcome boards. Haldi and Mangala Snanam are Samyoga signature territory.",
    metaDescription:
      "Haldi and Mangala Snanam decoration in Hyderabad and Karimnagar. Marigold strings, brass urlis, banana leaf, personalised name boards and family-function styling.",
    heroAlt: "Haldi or Mangala Snanam setup with marigold, brass accents and banana leaf",
    heroImage: "/images/instagram-scraped/haldi-mangala-snanam-kalamkari-backdrop.webp",
    whatsappMessage:
      "Hi Samyoga, I need Haldi / Mangala Snanam decor in [city] on [date]. Please share price.",
    galleryFilter: "haldi",
    possibleElements: [
      "Marigold strings",
      "Marigold floral backdrops",
      "Brass urlis",
      "Yellow, white and peach accents",
      "Banana leaf",
      "Mango leaves",
      "Personalised welcome board in English and Telugu script",
      "Flower baskets",
    ],
    faqs: [
      {
        question: "What is the difference between Haldi and Mangala Snanam?",
        answer:
          "Both are morning functions. Haldi uses yellow and marigold styling with brass accents; Mangala Snanam has its own welcome rituals and name-board traditions. Samyoga prepares the decor your family's rituals need.",
      },
      {
        question: "Can the welcome board have my name in Telugu?",
        answer:
          "Yes - your name, in Telugu, on the board. Confirm the spelling when your quote is prepared.",
      },
      {
        question: "Can this be done on a lawn or at home?",
        answer:
          "Yes - home and lawn functions are Samyoga territory. Send a room, lawn or venue photo for a fixed quote.",
      },
      {
        question: "Which flowers are used?",
        answer:
          "Marigold is the lead; jasmine, banana leaf and mango leaves are also named in Samyoga setups. Fresh vs artificial flowers is confirmed in your quote.",
      },
    ],
    relatedServices: ["wedding-decor", "pellikoduku-pellikuthuru-decor", "home-function-decor"],
    homeVsHall: "At home, check entrance access, shade, floor type and where families will sit. At a hall or lawn, check space, lighting and whether outside decoration is allowed.",
  },
  {
    slug: "pellikoduku-pellikuthuru-decor",
    title: "Pellikoduku / Pellikuthuru Decor",
    shortTitle: "Pellikoduku",
    eventType: "Pellikoduku",
    h1: "Pellikoduku / Pellikuthuru Decor in Hyderabad & Karimnagar",
    summary:
      "Traditional Telugu bride- and groom-making ceremonies done grand. Telugu name boards, brass deepams, mridangam, marigold, banana stem, mango leaves, coconut, flower baskets, jasmine and kolam.",
    metaDescription:
      "Pellikoduku and Pellikuthuru decoration in Hyderabad and Karimnagar. Telugu name boards, brass deepams, mridangam, marigold, banana leaf, mango leaves, jasmine and kolam.",
    heroAlt: "Pellikoduku setup with Telugu name board, brass deepams, marigold and banana accents",
    heroImage: "/images/instagram-scraped/pellikoduku-backdrop.webp",
    whatsappMessage:
      "Hi Samyoga, I need Pellikoduku / Pellikuthuru decor in [city] on [date]. Please share price and what is included.",
    galleryFilter: "pellikoduku",
    possibleElements: [
      "Personalised Telugu name board",
      "Tall brass deepam stands",
      "Mridangam",
      "Marigold",
      "Banana stem",
      "Mango leaves",
      "Coconut",
      "Flower baskets",
      "Jasmine pillars",
      "White kolam",
    ],
    faqs: [
      {
        question: "What is Pellikoduku / Pellikuthuru?",
        answer:
          "These are Telugu bride- and groom-making ceremonies. Samyoga prepares ritually correct, grand decoration for the family's actual rituals.",
      },
      {
        question: "Can this be done at home?",
        answer:
          "Pellikoduku at home is verified Samyoga territory. Send a room photo, entrance details and available space for a fixed quote.",
      },
      {
        question: "Can the name board be in Telugu?",
        answer:
          "Yes - personalised signage in English and Telugu script. Confirm the name spelling before printing.",
      },
      {
        question: "Which ritual objects are named?",
        answer:
          "Brass deepams, mridangam, banana stem, mango leaves, coconut, flower baskets, kolam, jasmine and marigold. Confirm what is included in your quote.",
      },
    ],
    relatedServices: ["wedding-decor", "haldi-mangala-snanam-decor", "home-function-decor"],
    homeVsHall: "At home, check room access, ceiling height, electrical points and floor protection. At a venue, check whether floor kolam, jasmine pillars and sound accents are permitted.",
  },
  {
    slug: "sangeet-decor",
    title: "Sangeet Decor",
    shortTitle: "Sangeet",
    eventType: "Sangeet",
    h1: "Sangeet Decor in Hyderabad & Karimnagar",
    summary:
      "A grand evening-function stage without letting the modern side lead the brand. Traditional accents can meet contemporary Sangeet styling; neon tunnel and starry signage work exists, while Kalamkari-led tradition remains Samyoga's signature.",
    metaDescription:
      "Sangeet decoration in Hyderabad and Karimnagar. Traditional Telugu styling with modern stage accents, lighting, backdrops and personalised details.",
    heroAlt: "Sangeet stage with evening lighting, backdrop and celebratory accents",
    heroImage: "/images/instagram-scraped/sangeet-neon-arches.webp",
    whatsappMessage:
      "Hi Samyoga, I need Sangeet decor in [city] on [date]. Please share themes and price.",
    galleryFilter: "sangeet",
    possibleElements: [
      "Stage backdrop",
      "Evening lighting accents",
      "Floral framing",
      "Personalised signage in English and Telugu script",
      "Seating accents",
      "Traditional or contemporary theme accents",
    ],
    faqs: [
      {
        question: "Can Sangeet combine traditional and modern styling?",
        answer:
          "Yes, Sangeet can show Samyoga's modern side while traditional Telugu work leads the brand. Share your theme and photos; exact styling is confirmed in your quote.",
      },
      {
        question: "Is lighting included?",
        answer:
          "Ask which lighting, backdrop and signage elements are included. Samyoga will itemise what your quote covers and what your venue provides.",
      },
      {
        question: "Can the setup include a name board?",
        answer:
          "Your name, in Telugu, on the board. Confirm wording and spelling when planning your Sangeet stage.",
      },
      {
        question: "Do you need a full wedding booking?",
        answer:
          "Sangeet can be discussed as part of a wedding or separately. Samyoga will state the real scope and any package conditions.",
      },
    ],
    relatedServices: ["wedding-decor", "haldi-mangala-snanam-decor", "half-saree-function-decor"],
    homeVsHall: "For halls, check ceiling height, rigging rules, power access and stage size. For homes, check room lighting, wall space and cleanup access.",
  },
  {
    slug: "half-saree-function-decor",
    title: "Half-Saree Function Decor",
    shortTitle: "Half-Saree",
    eventType: "Half-Saree",
    h1: "Half-Saree Function Decor in Hyderabad & Karimnagar",
    summary:
      "A high-intent family celebration in both cities, combining traditional Telugu styling, personalised name-board work, marigold, brass, banana leaf and florals appropriate to your home or hall.",
    metaDescription:
      "Half-saree function decoration in Hyderabad and Karimnagar. Traditional family styling, personalised name boards, marigold, brass, florals, home and hall setups.",
    heroAlt: "Half-saree function setup with traditional accents, florals and a personalised name board",
    heroImage: "/images/instagram-scraped/mangala-snanam-marigold-welcome.webp",
    whatsappMessage:
      "Hi Samyoga, I need half-saree function decor in [city] on [date]. Please share price.",
    galleryFilter: "half-saree",
    possibleElements: [
      "Personalised name board in English and Telugu script",
      "Marigold florals",
      "Banana leaf",
      "Brass accents",
      "Traditional backdrop",
      "Seating accents",
      "Flower baskets",
    ],
    faqs: [
      {
        question: "What is included in a half-saree function?",
        answer:
          "Your quote will itemise backdrop, florals, name board, lighting and other accents. What is included depends on your venue and theme.",
      },
      {
        question: "Can the board name the half-saree girl in Telugu?",
        answer:
          "Your name, in Telugu, on the board. Confirm spelling and any additional wording before printing.",
      },
      {
        question: "Do you serve Karimnagar?",
        answer:
          "Yes, Samyoga serves Hyderabad and Karimnagar. Travel and any extra charges are confirmed in your quote.",
      },
      {
        question: "Can you match our family colours?",
        answer:
          "Share your colours, family traditions and venue photos. Samyoga will suggest what can work within your venue and confirm availability.",
      },
    ],
    relatedServices: ["pellikoduku-pellikuthuru-decor", "haldi-mangala-snanam-decor", "home-function-decor"],
    homeVsHall: "At home, check space, entrance, seating and parking. At a hall, check hall rules, lighting, wall space and setup timing.",
  },
  {
    slug: "birthday-party-decor",
    title: "Birthdays & Parties",
    shortTitle: "Birthday",
    eventType: "Birthday",
    h1: "Birthday & Party Decor in Hyderabad & Karimnagar",
    summary:
      "From first birthdays and milestone parties to anniversaries - custom balloon styling, florals, lighting, personalised backdrops, and themed accents.",
    metaDescription:
      "Birthday and party decoration in Hyderabad and Karimnagar. Balloons, florals, backdrops, name boards, lighting and personalised celebration styling.",
    heroAlt: "Birthday or party setup with florals, lighting and celebratory accents",
    heroImage: "/images/instagram-scraped/sangeet-starry-entrance.webp",
    whatsappMessage:
      "Hi Samyoga, I need birthday decor in [city] on [date]. Please share packages.",
    galleryFilter: "birthday",
    possibleElements: [
      "Balloon styling",
      "Floral backdrop",
      "Personalised name board",
      "Lighting accents",
      "Cake table accents",
      "Seating accents",
      "Custom theme accents",
    ],
    faqs: [
      {
        question: "What birthday themes can you make?",
        answer:
          "Share the age, colours, theme, guest count and venue. Samyoga will suggest a practical style and confirm what can be made.",
      },
      {
        question: "Are balloons included?",
        answer:
          "Ask which balloons, florals, backdrop and lighting are included. Your quote will state what is supplied and what you provide.",
      },
      {
        question: "Can you decorate at home?",
        answer:
          "Home birthdays are welcome. Send a room photo, available space and your theme for an exact quote.",
      },
      {
        question: "Can I get repeat family contact for future celebrations?",
        answer:
          "Families often return for birthdays, half-saree, wedding and other celebrations. Tell Samyoga what comes next on WhatsApp.",
      },
    ],
    relatedServices: ["half-saree-function-decor", "home-function-decor", "wedding-decor"],
    homeVsHall: "At home, check ceiling height, wall space, electrical points and cleanup. At a hall, check rules on balloons, outside florals, sound and setup time.",
  },
  {
    slug: "home-function-decor",
    title: "Home Functions",
    shortTitle: "Home Functions",
    eventType: "Other",
    h1: "Home Function Decor in Hyderabad & Karimnagar",
    summary:
      "Haldi, Mangala Snanam, half-saree, birthday, Pellikoduku at home and other family functions - space, setup time, cleaning and ritual correctness handled, with a room photo enough to begin.",
    metaDescription:
      "Home function decoration in Hyderabad and Karimnagar. Haldi, Mangala Snanam, Pellikoduku, half-saree and birthday setups. Send a room photo for a fixed quote.",
    heroAlt: "Family function decoration in a home living room or lawn",
    heroImage: "/images/instagram-scraped/pellikoduku-marigold-brass.webp",
    whatsappMessage:
      "Hi Samyoga, I want decor for a function at my home in [city]. I will send a photo of the room - please give me a fixed quote.",
    galleryFilter: "home-functions",
    possibleElements: [
      "Space-aware styling",
      "Floor protection consideration",
      "Setup-time planning",
      "Cleaning-aware accents",
      "Personalised name board",
      "Marigold and floral accents",
      "Brass accents",
      "Banana leaf",
    ],
    faqs: [
      {
        question: "Do you do functions at home?",
        answer:
          "Yes - home functions are a specialism; send a room photo for a fixed quote.",
      },
      {
        question: "What should I send for a fixed quote?",
        answer:
          "Send a photo of your room or lawn, function type, date, city, approximate guests, preferred colours and any ritual requirements.",
      },
      {
        question: "What about space, setup time and cleaning?",
        answer:
          "Samyoga checks available space and setup needs. What setup and takedown time are included, and what cleaning responsibilities apply, are confirmed in your quote.",
      },
      {
        question: "Can you decorate both Hyderabad and Karimnagar homes?",
        answer:
          "Yes, Samyoga serves homes and halls across Hyderabad and Karimnagar. Travel and any extra charges are confirmed in your quote.",
      },
    ],
    relatedServices: ["haldi-mangala-snanam-decor", "pellikoduku-pellikuthuru-decor", "half-saree-function-decor"],
    homeVsHall: "Home functions depend on room size, entrance access, floor protection, lighting and cleanup. Send a photo and available space rather than choosing a hall-scale package.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const eventTypes = [
  "Wedding",
  "Haldi",
  "Mangala Snanam",
  "Pellikoduku",
  "Pellikuthuru",
  "Sangeet",
  "Half-Saree",
  "Birthday",
  "Other",
];

export const cities = ["Hyderabad", "Karimnagar", "Other"];

export type GalleryItem = {
  id: string;
  functionName: string;
  filters: string[];
  city: string;
  venueType: string;
  caption: string;
  alt: string;
  filename: string;
  src?: string;
  serviceSlug?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "haldi-mangala-snanam-kalamkari-backdrop",
    functionName: "Haldi or Mangala Snanam",
    filters: ["haldi", "mangala-snanam", "haldi-mangala-snanam-decor"],
    city: "",
    venueType: "",
    caption: "Haldi or Mangala Snanam - Kalamkari backdrop with soft colours and floral details",
    alt: "Kalamkari backdrop with soft colours and floral details",
    filename: "haldi-mangala-snanam-kalamkari-backdrop.webp",
    src: "/images/instagram-scraped/haldi-mangala-snanam-kalamkari-backdrop.webp",
    serviceSlug: "haldi-mangala-snanam-decor",
  },
  {
    id: "mangala-snanam-marigold-welcome",
    functionName: "Mangala Snanam",
    filters: ["mangala-snanam", "haldi", "haldi-mangala-snanam-decor"],
    city: "",
    venueType: "",
    caption: "Mangala Snanam - fresh florals, marigold strings and traditional welcome",
    alt: "Mangala Snanam welcome styling with florals and marigold strings",
    filename: "mangala-snanam-marigold-welcome.webp",
    src: "/images/instagram-scraped/mangala-snanam-marigold-welcome.webp",
    serviceSlug: "haldi-mangala-snanam-decor",
  },
  {
    id: "pellikoduku-marigold-brass",
    functionName: "Pellikoduku",
    filters: ["pellikoduku", "pellikuthuru", "pellikoduku-pellikuthuru-decor"],
    city: "",
    venueType: "",
    caption: "Pellikoduku - marigold and brass accents",
    alt: "Pellikoduku setup with marigold and brass accents",
    filename: "pellikoduku-marigold-brass.webp",
    src: "/images/instagram-scraped/pellikoduku-marigold-brass.webp",
    serviceSlug: "pellikoduku-pellikuthuru-decor",
  },
  {
    id: "pellikoduku-backdrop",
    functionName: "Pellikoduku / Pellikuthuru",
    filters: ["pellikoduku", "pellikuthuru", "pellikoduku-pellikuthuru-decor"],
    city: "",
    venueType: "",
    caption: "Pellikoduku backdrop",
    alt: "Pellikoduku backdrop",
    filename: "pellikoduku-backdrop.webp",
    src: "/images/instagram-scraped/pellikoduku-backdrop.webp",
    serviceSlug: "pellikoduku-pellikuthuru-decor",
  },
  {
    id: "traditional-kalamkari-floral-details",
    functionName: "Traditional Kalamkari",
    filters: ["wedding"],
    city: "",
    venueType: "",
    caption: "Traditional Kalamkari floral details",
    alt: "Traditional Kalamkari floral details",
    filename: "traditional-kalamkari-floral-details.webp",
    src: "/images/instagram-scraped/traditional-kalamkari-floral-details.webp",
  },
  {
    id: "traditional-event-details",
    functionName: "Traditional event details",
    filters: ["all"],
    city: "",
    venueType: "",
    caption: "Traditional event details",
    alt: "Traditional event details",
    filename: "traditional-event-details.webp",
    src: "/images/instagram-scraped/traditional-event-details.webp",
  },
  {
    id: "sangeet-neon-arches",
    functionName: "Sangeet",
    filters: ["sangeet", "sangeet-decor"],
    city: "",
    venueType: "",
    caption: "Sangeet - clean geometric neon arches, red floral accents and printed aisle",
    alt: "Sangeet clean geometric neon arches, red floral accents and printed aisle",
    filename: "sangeet-neon-arches.webp",
    src: "/images/instagram-scraped/sangeet-neon-arches.webp",
    serviceSlug: "sangeet-decor",
  },
  {
    id: "sangeet-starry-entrance",
    functionName: "Sangeet",
    filters: ["sangeet", "sangeet-decor"],
    city: "",
    venueType: "",
    caption: "Sangeet - starry entrance and simple styling",
    alt: "Sangeet starry entrance and simple styling",
    filename: "sangeet-starry-entrance.webp",
    src: "/images/instagram-scraped/sangeet-starry-entrance.webp",
    serviceSlug: "sangeet-decor",
  },
  {
    id: "wedding-mandap",
    functionName: "Wedding",
    filters: ["wedding", "wedding-decor"],
    city: "",
    venueType: "",
    caption: "Traditional wedding mandap",
    alt: "Traditional wedding mandap",
    filename: "wedding-mandap.webp",
    src: "/images/services/wedding-mandap.webp",
    serviceSlug: "wedding-decor",
  },
];

export const galleryFilters = [
  { label: "All", value: "all" },
  { label: "Wedding", value: "wedding" },
  { label: "Haldi", value: "haldi" },
  { label: "Mangala Snanam", value: "mangala-snanam" },
  { label: "Pellikoduku / Pellikuthuru", value: "pellikoduku" },
  { label: "Sangeet", value: "sangeet" },
  { label: "Half-Saree", value: "half-saree" },
  { label: "Birthday", value: "birthday" },
  { label: "Home Functions", value: "home-functions" },
];

export const workStories = [
  {
    title: "Kalamkari backdrop work",
    image: "/images/instagram-scraped/haldi-mangala-snanam-kalamkari-backdrop.webp",
    alt: "Kalamkari backdrop with soft colours and floral details",
    body:
      "A traditional Kalamkari-stage setup can feature an orange Tree-of-Life panel, red peacock-and-couple artwork, dense red-orange florals and brass accents. Families can choose a simpler version or add complementary accents to suit their venue.",
  },
  {
    title: "Mangala Snanam at a lawn",
    image: "/images/instagram-scraped/mangala-snanam-marigold-welcome.webp",
    alt: "Mangala Snanam welcome styling with florals and marigold strings",
    body:
      "An outdoor-lawn Mangala Snanam setup can carry marigold strings, banana leaf, mango leaves, coconut and flower baskets, with a personalised orange welcome board. Personalised name boards can include your family's name in English and Telugu, with spelling confirmed before printing.",
  },
  {
    title: "Pellikoduku at home",
    image: "/images/instagram-scraped/pellikoduku-marigold-brass.webp",
    alt: "Pellikoduku setup with marigold and brass accents",
    body:
      "A Pellikoduku at home can include a Telugu name board, tall brass deepam stands, marigold, mridangam, banana stem, mango leaves, coconut and flower baskets. Families can choose which accents to include for their rituals and space.",
  },
];
