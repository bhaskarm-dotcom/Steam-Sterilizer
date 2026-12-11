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
  /** Paragraphs that only appear on the About Us page */
  moreParagraphs: [
    "These are the plants and equipment not useful only in Textile Industry but also help the Government of India in this critical time in saving valuable foreign exchange.",
    "The association of Merchants (India), Mumbai, has added a feather to its cap by awarding a GOLD MEDAL for Import Substitution in manufacture of drum type Nylon Tow Washing machine.",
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

export const vision = [
  "JB Food processing Machinery in the field of export import from last 47 years. We believe in high proficiency and honesty in our dealings with the clients.",
  "We emphasis on educating our patrons on the potential of the Food Processing Machinery business. Our transparent & accountable practice and constant efforts to source the best for our customers us different from others.",
];

/** Verbatim. The live text mentions "bags" — flagged for client review (docs/implementation-plan.md). */
export const mission = [
  "Our company believes in practising the principles of good corporate cultures as a means of effective protection and enhancement of client & products value. The Company is a high believer in moral values, ethics and transparency in its operations.",
  "KB is targeting to offer solutions with new thinking and future looking directions. We donot want to manufacture only bags but we want to create effective solutions as per our client’s requirements.",
];

export const management =
  "The company has been maintaining a pacesetter for the future times. Companies main concentration is totally on the development of technical support quality product for the international and indian markets. Companies aim is to achive the goal of the nation and by taking our country to one of the most subsidised and industrailised zone. The company is also maintaining a total quality management programme.";

export const quality = {
  policy:
    "The companies Quality policy is to maintain an efficient and specified Total Quality Management Program developed and saturised in comparison with other management concepts, to see that the client’s product and quality requirements are maintained, and to obtain promising and persistance in the quality of products. Computer aided machineries and talented and experienced people, who has a constant watch on product and quality at each levels of manufacturing. It has its own testing laboratories which helps in dominating the performance to the prescribed standards applicable. Each and every step is taken to provide, maintain and establish and an tremendous and effective quality products which has been developed with other managerial concepts by judging the right principle’s of technique’s.",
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
  /** Live page ends "…mail us to :" with no address; completed with the company email (flagged). */
  mailLine: "For further details you can just mail us to:",
};

export const industries = [
  {
    id: "food",
    title: "Food Industry",
    icon: "/images/industries/salad.webp",
    image: "/images/industries/food-industry.webp",
    /** Derived from the live product range, not new claims */
    note: "Steam sterilizers, fumigation, mixing, drying and processing machinery for spices, herbs, seeds and food products.",
  },
  {
    id: "textile",
    title: "Textile Industry",
    icon: "/images/industries/textile.webp",
    image: "/images/gallery/strip-13.webp",
    /** From About Us */
    note: "Textile Processing and Woollen Machinery — including the drum type Nylon Tow washing machine and Continuous Bleaching Plant in Rope Form.",
  },
  {
    id: "fabrication",
    title: "Fabrication",
    icon: "/images/industries/fabrication.webp",
    image: "/images/banners/Infrastructure.webp",
    /** Derived from the live product range (S.S. machinery) — wording pending client approval */
    note: "Stainless steel fabrication of sterilizers, blenders, dryers and food processing machinery.",
  },
  {
    id: "chemical",
    title: "Chemical Vessel",
    icon: "/images/industries/chemical.webp",
    image: "/images/products/s-s_liquid_mixing.webp",
    /** Derived from the live product range (S.S. liquid mixing, centrifugal pump) — wording pending client approval */
    note: "Stainless steel liquid mixing equipment and centrifugal pumps.",
  },
] as const;

/** Client logos shown on the live homepage "Our Clients" strip (alt text = company name). */
export const clientLogos = [
  { name: "Bhagwati", src: "/images/clients/bhagwatilogo_loading-1_165e38bc231938d45610a210c03fe8c3.webp" },
  { name: "Dani Organics", src: "/images/clients/daniorganicsnewlogo.webp" },
  { name: "Geo Fresh Organic", src: "/images/clients/geo-fresh-organic-gujarat-india.webp" },
  { name: "ITC Spices", src: "/images/clients/itc-spices.webp" },
  { name: "Jayanti", src: "/images/clients/jayanti.webp" },
  { name: "Kitchen Xpress", src: "/images/clients/kitchen-xpress.webp" },
  { name: "Paras Spices", src: "/images/clients/parasspices-logo.webp" },
  { name: "Plant Lipids", src: "/images/clients/plant-lipids.webp" },
  { name: "Ramdev", src: "/images/clients/Ramdev-Logo.webp" },
  { name: "RC Enterprise", src: "/images/clients/rc-enterprise.webp" },
  { name: "Satnam Industries", src: "/images/clients/Satnam-Industries-Logo-square.webp" },
  { name: "Satvam", src: "/images/clients/satvam-gujarat-ahmedabad.webp" },
  { name: "Spices Board", src: "/images/clients/spiceboard.webp" },
  { name: "Suruchi", src: "/images/clients/suruchi-logo.webp" },
  { name: "Synthite", src: "/images/clients/synthite.webp" },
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

/**
 * FAQ for answer engines (AEO/GEO). Every answer restates facts published on the
 * live site (product pages, About Us, Export, Contact) — no new claims.
 * Source page noted per item for verification.
 */
export const faqs = [
  {
    q: "What does JB Brothers manufacture?",
    a: "JB Brothers manufactures food processing machinery: steam sterilizers (semi continuous, batch, continuous with dryer and retort), ETO sterilizers, MBR fumigation machines, ribbon paddle blenders, cone mixers, S.S. liquid mixing tanks, S.S. centrifugal pumps, vacuum, tray, conveyor and rotary dryers, bottle and pouch filling machines, cooking kettles, fruit and vegetable processing machines, conveyors and walk-in cold rooms.",
    source: "Products menu",
  },
  {
    q: "Where is JB Brothers located?",
    a: "JB Brothers is located at 432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad - 380 025, Gujarat, India.",
    source: "Contact Us",
  },
  {
    q: "When was JB Brothers established?",
    a: "The company was established in 1945 in Ahmedabad by its founder, Mr. Ramanlal K. Panchal.",
    source: "About Us — Company Profile",
  },
  {
    q: "What is a semi continuous steam sterilizer used for?",
    a: "The semi continuous steam sterilizer treats spices, herbs, ingredients, seeds and plants with natural steam — no chemical residue. It pre-heats and sterilizes the product in the same vessel, then cools it, with micro load reduction up to 5 logs. Capacities are 250 kg, 500 kg, 750 kg and 1000 kg per batch (0.5 bulk density), with a process time of about 30 minutes.",
    source: "Semi Continues Steam Sterllizer",
  },
  {
    q: "What capacities does the batch steam sterilizer come in?",
    a: "The batch steam sterilizer is available in 500, 1000, 1500, 2000, 2500 and 3000 kg per batch, with PLC controls and a stainless steel autoclave vessel.",
    source: "Batch Steam Sterilizer",
  },
  {
    q: "Does JB Brothers export its machinery?",
    a: "Yes. Export enquiries come from various parts of the world, and the company is focusing on exporting to European, African, Russian and other Asian countries.",
    source: "Export",
  },
  {
    q: "How can I send an enquiry to JB Brothers?",
    a: "Call +91 79 22200977, call or message +91 98250 09661 / +91 99099 23992, or email j.b.brothers@hotmail.com. You can also use the enquiry form on this page.",
    source: "Contact Us",
  },
] as const;
