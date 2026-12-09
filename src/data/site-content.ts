/**
 * Company content copied from the live site (steamsterilizer.in).
 * Quoted paragraphs are verbatim except for whitespace/punctuation tidy-ups.
 * Spelling issues present on the live site are listed in docs/website-audit.md
 * and are intentionally NOT corrected until the client approves.
 */

export const company = {
  name: "JB Brothers",
  tagline: "Food Processing Machinery",
  siteTitle: "JB Brothers – Leading Food Processing Machinery Company",
  url: "https://www.steamsterilizer.in",
  established: 1945,
  founder: "Mr. Ramanlal K. Panchal",
  partners: [
    { name: "Mr. Bharat R. Panchal", qualification: "B.E. (Elec)" },
    { name: "Mr. Atul R. Panchal", qualification: "Diploma (Auto. Eng.)" },
  ],
  landAreaSqFt: 38000,
  constructedAreaSqFt: 18500,
  address: {
    lines: ["432-B, Opp. Sharda Estate, Nr. Anil Starch,", "Anil Road, Ahmedabad - 380 025."],
    region: "Gujarat, INDIA",
    street: "432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road",
    locality: "Ahmedabad",
    postalCode: "380025",
    state: "Gujarat",
    country: "IN",
  },
  phone: { display: "+91 - 79 - 22200977", href: "tel:+917922200977" },
  mobiles: [
    { display: "+91 - 98250 09661", href: "tel:+919825009661" },
    { display: "+91 - 99099 23992", href: "tel:+919909923992" },
  ],
  fax: "+91 - 79 - 22200593",
  /** Homepage/footer email on the live site */
  email: "j.b.brothers@hotmail.com",
  /** Email shown on the live Contact page — both kept until client confirms */
  emailAlt: "kbsons@hotmail.com",
} as const;

export const about = {
  intro:
    "With very merge and limited tools, the House of KARSANDAS BECHARDAS & SONS – KB floated the firm not one, not two but five decades ago in city of AHMEDABAD – former MANCHESTER OF INDIA.",
  paragraphs: [
    "Best workmanship and perfect business like attitude has screened it in, at an important place in the hearts of industrialists of distinctive understanding.",
    "With the step increase in its manufacturing program, it has now on its board, amongst other machines of equal importance, drum type Nylon Tow washing machine – the first of its kind in ASIA and the third in Globe, Continuous Bleaching Plant in Rope Form in 2 and 3 stages.",
    "The experienced and far sighted managerial personnel and enthusiastic skilled staff has brightened its name in every corner of country for manufacture of Textile Processing and Woollen Machinery.",
  ],
  achievements: [
    "Awarded a Bronze Shield Medal for development of Nylon Tow Washer by President of India.",
    "Awarded Gold Medal by Machinery Manufacturer Association of India for development of new product.",
    "GOLD MEDAL for Import Substitution in manufacture of drum type Nylon Tow Washing machine — The Association of Merchants (India), Mumbai.",
  ],
  infrastructure:
    "Our office is equipped with all modern infrastructures like computers, telephone line, fax machine and e-mail facility.",
};

export const mdsDesk = [
  "The promoters has played a stellar role in the growth of JB Food Processing Machinery and his efforts have helped make it one of the leading Specialist for Plasting for all type job.",
  "The promoter has played an integral role in building JB Food Processing Machinery in attaining its current global as well as domestic reputation. His vision for the future includes establishing the company as one of the best Specialist for Plasting for all type job (Food Procesing Machinery).",
  "His vision is evident from the active role he played in establishing development in Indian & overseas markets to provide high-end quality solutions to major & global corporate clients.",
];

export const quality = {
  objective:
    "Quality has played an important role in every surface of our business activity. The basic objective of the company’s team management is to get and supply only that quality products which can get the customer’s necessary & essential requirement as per international standards of performance, quality, & reliability.",
  labs: "Computer aided machineries and talented and experienced people, who has a constant watch on product and quality at each levels of manufacturing. It has its own testing laboratories which helps in dominating the performance to the prescribed standards applicable.",
  tqm: "The company is also maintaining a total quality management programme.",
};

export const rnd =
  "The success of the company all these years has been marked by constant Research and Development and adherence to the stringent quality requirements of the Indian Standards. Focus of the company on quality and research and development is so high that the promoter, personally visits various countries & customers regularly to assess the effectiveness of the Research and Development and Quality. Consistent Research and Development has lead to the creation of new products and have also ensured improvements in the existing products.";

export const exportContent = {
  text: "Exports enquiries are generated from various parts of the world for the supply of wide range of Batch Steam Sterilizer, Retort Steam Sterilizer, ETO Sterilzer, Continuous Steam Sterilizer With Dryer, MBR Fumigation machine, Mass Ribben Paddle Blender, Cone Mixuture, S.S Liquid mixing, S.S Centrifugal Pump, Vacuum dryer, Continuous Conveyor Dryer, Tray dryer.",
  focus:
    "Right now the company is focussing to exports its products in countries like European, African, Russian, & other Asian Countries.",
  regions: ["European", "African", "Russian", "Other Asian Countries"],
};

export const industries = [
  {
    id: "food",
    title: "Food Industry",
    icon: "/images/industries/salad.png",
    image: "/images/industries/food-industry.jpg",
    /** Derived from the live product range, not new claims */
    note: "Steam sterilizers, fumigation, mixing, drying and processing machinery for spices, herbs, seeds and food products.",
  },
  {
    id: "textile",
    title: "Textile Industry",
    icon: "/images/industries/textile.png",
    image: "/images/gallery/strip-13.jpg",
    /** From About Us */
    note: "Textile Processing and Woollen Machinery — including the drum type Nylon Tow washing machine and Continuous Bleaching Plant in Rope Form.",
  },
  {
    id: "fabrication",
    title: "Fabrication",
    icon: "/images/industries/fabrication.png",
    image: "/images/banners/Infrastructure.jpg",
    note: null,
  },
  {
    id: "chemical",
    title: "Chemical Vessel",
    icon: "/images/industries/chemical.png",
    image: "/images/products/s-s_liquid_mixing.jpg",
    note: null,
  },
] as const;

/** Client logos shown on the live homepage "Our Clients" strip (alt text = company name). */
export const clientLogos = [
  { name: "Bhagwati", src: "/images/clients/bhagwatilogo_loading-1_165e38bc231938d45610a210c03fe8c3.png" },
  { name: "Dani Organics", src: "/images/clients/daniorganicsnewlogo.png" },
  { name: "Geo Fresh Organic", src: "/images/clients/geo-fresh-organic-gujarat-india.jpg" },
  { name: "ITC Spices", src: "/images/clients/itc-spices.png" },
  { name: "Jayanti", src: "/images/clients/jayanti.png" },
  { name: "Kitchen Xpress", src: "/images/clients/kitchen-xpress.png" },
  { name: "Paras Spices", src: "/images/clients/parasspices-logo.png" },
  { name: "Plant Lipids", src: "/images/clients/plant-lipids.png" },
  { name: "Ramdev", src: "/images/clients/Ramdev-Logo.png" },
  { name: "RC Enterprise", src: "/images/clients/rc-enterprise.png" },
  { name: "Satnam Industries", src: "/images/clients/Satnam-Industries-Logo-square.png" },
  { name: "Satvam", src: "/images/clients/satvam-gujarat-ahmedabad.jpg" },
  { name: "Spices Board", src: "/images/clients/spiceboard.jpg" },
  { name: "Suruchi", src: "/images/clients/suruchi-logo.png" },
  { name: "Synthite", src: "/images/clients/synthite.png" },
];

/** Count of entries on the live /our-clients/ list ("List of some of our valued clients"). */
export const listedClientCount = 105;

export const sampleTextileClients = [
  "M/s Arvind Mills Ltd.",
  "M/s Reliance Textile Mills Ltd.",
  "M/s Bombay Dyg. & Mfg. Co. Ltd.",
  "M/s Binny Ltd.",
  "M/s RSWM LTD. (LNJ Denim)",
  "M/s Himatsingka Linens",
];
