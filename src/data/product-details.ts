/**
 * Product detail content — transcribed from each live product page on
 * https://www.steamsterilizer.in. Wording, spelling and units are kept as
 * published. Presentation-only changes:
 *  - "LABEL :- value" lines are shown as specification table rows
 *    (labels converted from ALL CAPS to sentence case);
 *  - lines the old site broke mid-sentence are rejoined;
 *  - stray characters removed: "s2 m x 2 m x 4 m" → "2 m x 2 m x 4 m" (MBR),
 *    "ompartmental" → "Compartmental" (conveyor dryer), "0c" → "°C";
 *  - ALL-CAPS note on the continuous sterilizer page set in sentence case
 *    ("LASO" → "also").
 * Nothing is added: products whose live page says "Coming Soon" stay that way.
 */

export interface SpecRow {
  label: string;
  value: string;
}

export type DetailSection =
  | { kind: "list"; title: string; items: string[] }
  | { kind: "specs"; title: string; intro?: string; rows: SpecRow[] }
  | { kind: "text"; title: string; paragraphs: string[] };

export interface DetailImage {
  src: string;
  alt: string;
}

export interface ProductDetail {
  /** Lead paragraph(s) shown under the title */
  overview?: string[];
  sections: DetailSection[];
  gallery: DetailImage[];
  diagram?: { title: string; image: DetailImage; legend?: string[] };
  /** Live page embeds the company video */
  video?: boolean;
}

const P = "/images/products/";

export const productDetails: Record<string, ProductDetail> = {
  "semi-continues-steam-sterllizer": {
    overview: ["For spices, Herbs, Ingredients, seeds, plants. Semi Continuous Process."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "Uniform treatment through gentle movement of product.",
          "Pre-Heating and Sterilization of product in same vessel, followed by cooling.",
          "Every single particle is treated at same parameter.",
          "Natural treatment, No chemical Residual contamination.",
          "Easy to Operate.",
          "Short time process.",
          "Labor saving.",
          "Low running cost.",
          "Safety Devices.",
          "Computerized controls with data saver.",
          "Repeat accuracy.",
          "Micro load reduction up to 5 logs.",
          "Disinfection, Pasteurization and Sterilization.",
        ],
      },
      {
        kind: "specs",
        title: "Technical Specifications",
        rows: [
          { label: "Capacity / Batch", value: "250 kg, 500 Kg, 750 Kg, 1000 Kg (0.5 Bulk Density)" },
          { label: "Process Time", value: "About 30 minutes" },
        ],
      },
    ],
    gallery: [
      { src: `${P}769A5317-photo.webp`, alt: "Semi continuous steam sterilizer on steel platform with control panels" },
      { src: "/images/hero/semi-continuous-steam-sterilizer-plant.webp", alt: "Semi continuous steam sterilizer installed at a processing plant" },
      { src: `${P}semi-continuous-steam-sterilizer.webp`, alt: "Semi continuous steam sterilizer vessels" },
      { src: `${P}semi-continuous-control-panel.webp`, alt: "Computerized control panel of the semi continuous steam sterilizer" },
    ],
    diagram: {
      title: "Sterilizer Flow Diagram",
      image: { src: `${P}sterilizer-flow-diagram.webp`, alt: "Semi continuous steam sterilizer flow diagram with numbered parts" },
      legend: [
        "Hopper with load cell",
        "Valve",
        "Pre-Heating & Sterilize",
        "Stirrer",
        "Manhole",
        "Product Cooler (Vacuum)",
        "Stirrer",
        "Sterile Product Container",
        "Clean Room",
        "Steam In",
        "Vacuum Line",
        "Condensate",
        "Water Outlet",
        "Chill Water Supply",
      ],
    },
    video: true,
  },

  "batch-steam-sterilizer-2": {
    overview: ["Value Addition in Food Product by Natural Treatment (Steam & Water Natural Source)."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "Sterilization with disinfestations Process.",
          "Microbiological safe food kills micro organisms.",
          "Each Food Partical Steriled.",
          "Internationally Consumers Demand and acceptance.",
          "Hygiene Process, Process under No Oxygen.",
          "M.O.C. Stainless Steel.",
          "Auto clave vessel remains clean during Process.",
          "Precise Controls by PLC. with repeat Accuracy.",
          "Clean Air Room at Packaging. After Sterilization Products Packed in Sterile Room.",
          "Steam Applied Pharmaceutical grade.",
          "Color, Volatile oil, Flavor Preserves.",
          "Preserves Food Product Properly.",
          "TPC, Yeast, Mould, Entero bad, E.Coli, Staph qureus comes to value – internationally accepted. Salmonella, Larvae, Eggs inactivates.",
        ],
      },
      {
        kind: "specs",
        title: "Technical Specifications",
        rows: [
          {
            label: "Capacity",
            value: "500 Kg./Batch, 1000 Kg./Batch, 1500 Kg./Batch, 2000 Kg./Batch, 2500 Kg./Batch & 3000 Kg./Batch",
          },
        ],
      },
    ],
    gallery: [
      { src: `${P}batch-steam-sterilizer-operator.webp`, alt: "Batch steam sterilizer with loaded trays and operator" },
      { src: `${P}batch-steam-sterilizer.webp`, alt: "Batch steam sterilizer chamber with loading trolley" },
      { src: `${P}batch-steam-sterilizer-3.webp`, alt: "Batch steam sterilizer" },
      { src: `${P}batch-steam-sterilizer-2.webp`, alt: "Batch steam sterilizer autoclave" },
    ],
    diagram: {
      title: "Plant Layout",
      image: { src: `${P}batch-steam-sterilizer-plan.webp`, alt: "Batch steam sterilizer plant layout: non sterile loading room, sterilizer and sterile packing room" },
    },
  },

  "continuous-steam-sterilizer-with-dryer": {
    overview: ["For Sterilization of Spices, Herbs, Seeds etc."],
    sections: [
      {
        kind: "specs",
        title: "Production",
        rows: [{ label: "Production", value: "About 500 kg / hr / 1000 kg / hr / 1500 kg / hr" }],
      },
      {
        kind: "list",
        title: "Sterilizer",
        items: [
          "S.S. Cylindrical Horizontal vessel with pressure lock hinged door S.S. leg.",
          "Vessel designee pressure 40 PSIG.",
          "S.S. Sieve oscillating Beg to convey material with Variable speed selection.",
          "Oscillating mechanism inside vessel with sealing arrangement.",
          "Oscillating variable drive outside vessel.",
          "Material feeding hopper with Steam resisting rotary pressure valve with drive.",
          "Hot water cleaning spray system.",
          "Material outlet steam resisting rotary pressure valve with drive.",
        ],
      },
      {
        kind: "text",
        title: "Also Available",
        paragraphs: ["Batch type steam sterilizer of 500 kgs, 750 kgs capacity per hour are also available."],
      },
    ],
    gallery: [
      { src: `${P}continuous-steam-sterilizer-3.webp`, alt: "Continuous steam sterilizer autoclave with door open" },
      { src: `${P}continuous-steam-sterilizer-4.webp`, alt: "Continuous fluid bed dryer" },
      { src: `${P}continuous-steam-sterilizer-333.webp`, alt: "Continuous steam sterilizer with dryer" },
      { src: `${P}continuous-steam-sterilizer-2.webp`, alt: "Continuous steam sterilizer installation" },
    ],
    diagram: {
      title: "Process Diagram",
      image: {
        src: `${P}continuous-steam-sterilizer.webp`,
        alt: "Continuous steam sterilizer with dryer process diagram: bucket conveyor, screw conveyor, steam resist valve, sterilizer, heater, continuous fluid bed dryer",
      },
    },
  },

  "retort-steam-sterilizer": {
    overview: [
      "Retort Steam Sterilizer Stainless Steel Auto Clave is suitable to sterilize packed prepared food products.",
    ],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "To reduce microbiological load, and increase life span of material.",
          "Modular cylindrical construction.",
          "Pouch loading trolleys and Truck.",
          "PLC based controls.",
          "It is available in different size.",
          "The process is carried out in vessel, operating pressure 2 kgs / cm2.",
          "It is having heavy duty door with radial locking system.",
          "The machine will have Automatic Control Panel with digital temperature controller, temperature indicator printer, Timer controller, Pressure control etc.",
          "With FO value print out.",
          "Automatic water cooling system.",
        ],
      },
    ],
    gallery: [
      { src: `${P}retort-steam-sterilizer-large.webp`, alt: "Retort steam sterilizer with radial locking door" },
      { src: `${P}steam-sterilizer.webp`, alt: "Retort steam sterilizer stainless steel autoclave" },
      { src: `${P}steam-sterilizer-1.webp`, alt: "Retort steam sterilizer vessel" },
    ],
  },

  "eto-sterilizer": {
    overview: ["To reduce microbiological load; and increase life span of material."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "Modular construction of chamber.",
          "Door locking vacuum and pressure seal.",
          "Easy to operate.",
          "Fully Automatic / Manual operation version.",
          "Heating facility (Electrical / Diesel / Kerosene / Gas) incorporated.",
          "Steam generation and injection system.",
          "90 % / 10 % Ethylene can be used in a same machine.",
          "Material loading trolley with truck (optional).",
          "Water ring type vacuum pump.",
          "Residual discharge gas will form Ethylene glycol liquid.",
          "Electric control panel with Audio – visual signals.",
        ],
      },
      {
        kind: "specs",
        title: "Technical Specifications",
        rows: [
          {
            label: "Standard Size of Chamber",
            value: "2 x 2 x 4 met. · 1 x 1 x 2 met. · 1.55 x 1.5 x 3 met. · 0.5 x 0.5 x 1 met. · 1.22 x 1.22 x 2.5 met.",
          },
          { label: "Process Time", value: "About 8 hrs." },
        ],
      },
      {
        kind: "text",
        title: "Applications",
        paragraphs: [
          "It is useful prevention of micro biological contamination retairing flavour useful for treatment of spices; dried nuts; Foods Packed cereals etc.",
        ],
      },
    ],
    gallery: [
      { src: `${P}eto-chamber-wide.webp`, alt: "ETO sterilizer chambers with loaded material trolley" },
      { src: `${P}eto.webp`, alt: "ETO sterilizer" },
    ],
  },

  "mbr-fumigation-machine": {
    overview: ["Useful in fumigation of seeds, spices, herbs, food grains etc."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "To Fumigate raw material.",
          "Modular construction of Chamber (Cylindrical or Cubical Models) with Vacuum Lock Door.",
          "Water ring vacuum pump.",
          "Water separator device.",
          "Mbr. Measure gauge glass device for dozing.",
          "Vacuum indication.",
          "Material Loading trolley with truck (optional).",
        ],
      },
      {
        kind: "specs",
        title: "Standard Size — Cylindrical",
        rows: [
          { label: "Size 1", value: "2 m dia x 4 m length" },
          { label: "Size 2", value: "1.5 m dia x 3 m length" },
          { label: "Size 3", value: "1.22 m dia x 2.5 m length" },
          { label: "Size 4", value: "1 m dia x 2 m length" },
        ],
      },
      {
        kind: "specs",
        title: "Standard Size — Cubical",
        rows: [
          { label: "Size 1", value: "2 m x 2 m x 4 m" },
          { label: "Size 2", value: "1.5 m x 1.5 m x 3 m" },
          { label: "Size 3", value: "1.22 m x 1.22 m x 2.5 m" },
          { label: "Size 4", value: "1 m x 1 m x 2 m length" },
        ],
      },
      {
        kind: "specs",
        title: "Process",
        rows: [{ label: "Process Time", value: "About 8 hrs." }],
      },
    ],
    gallery: [{ src: `${P}mbr.webp`, alt: "MBR fumigation machine chamber" }],
  },

  "mass-ribben-paddle-blender": {
    overview: ["Suitable to mix powder – powder, powder – liquid."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "Contact Parts S.S. 304Q. (316Q. Optional)",
          "Easy to clean.",
          "Paddle type ribbons with apposite threading mixing blades.",
          "Mixing process by lifting, tilting and To & Fro motion of Material particles.",
          "Material loading from top. Unloading through Bottom sliding valve for 2,000 Ltr. & below capacity having tilting vessel arrangement.",
          "Top lid of Aluminum / S. S.",
          "Jacket system for Heating / Cooling of food material.",
          "Heating through Thermic fluid oil, with Diesel / Electrical / Gas Heating system (Optional)",
          "Normal mixing time about 20 minutes.",
        ],
      },
      {
        kind: "specs",
        title: "Standard Sizes",
        intro: "Standard Size: 500 Ltrs. to 5,000 Ltrs.",
        rows: [
          { label: "5000 ltr", value: "20 HP A.C. Motor" },
          { label: "3500 Ltr", value: "15 HP A.C. Motor" },
          { label: "2000 Ltr.", value: "10 HP A.C. Motor" },
          { label: "1000 Ltr.", value: "7.5 HP A.C. Motor" },
          { label: "500 Ltr.", value: "3.5 HP A.C. Motor" },
          { label: "100 Ltr.", value: "1.0 HP A.C. Motor" },
        ],
      },
    ],
    gallery: [{ src: `${P}ribbon-paddle-blender.webp`, alt: "Mass ribben paddle blender" }],
  },

  "cone-mixuture": {
    overview: ["Suitable to mix powder – powder ; powder- liquid ; powder – solid particles."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "Gentle mixing.",
          "Contact parts S.S. 304 Q. (316 Q. Optional)",
          "Double cone back to back slant modular construction.",
          "Liquid spray system with rotary joint arrangement (Optional)",
          "Material Feeding and outlet doors / valves with sealing arrangement.",
          "Indirect Heating / cooling Jacket with inlet – outlet connections (Optional)",
        ],
      },
      {
        kind: "specs",
        title: "Technical Specifications",
        rows: [
          { label: "Drive", value: "Motor ; Gear Box ; V- Belt." },
          { label: "Normal Mixing Time", value: "20 minutes" },
          { label: "Standard Size", value: "5000 ltrs., 3000 ltrs., 2000 ltrs., 1000 ltrs., 500 ltrs., 100 ltrs. Volume" },
        ],
      },
    ],
    gallery: [{ src: `${P}cone-mixture.webp`, alt: "Cone mixuture double cone blender" }],
  },

  "s-s-liquid-mixing": {
    sections: [
      {
        kind: "specs",
        title: "Features",
        rows: [
          { label: "Capacity", value: "500 Ltrs. to 2,000 Ltrs." },
          { label: "M.O.C.", value: "S. S. 316Q." },
          { label: "Jacket", value: "S. S. 304Q. – Optional." },
          { label: "Drive", value: "Motor + Gear Box." },
          { label: "Blade", value: "S.S. Anchore type and Scraper." },
          { label: "Top Cover", value: "S. S. 316Q." },
        ],
      },
    ],
    gallery: [{ src: `${P}s-s_liquid_mixing.webp`, alt: "S.S. liquid mixing tank" }],
  },

  "s-s-centrifugal-pump": {
    overview: ["It is made from Food grade S.S. Sheets used in Dairy Industry, Pharmaceuticals Industry."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: ["Easy to clean.", "Mechanical seal.", "Flange / Triclover / SMS Unicon Inlet-Outlet Connections."],
      },
      {
        kind: "specs",
        title: "Technical Specifications",
        rows: [
          { label: "Size", value: "1 HP; 2HP; 5HP; 10HP." },
          { label: "Floor Rate", value: "2,500 Ltrs./Hrs. to 30,000 Ltrs./Hrs." },
          { label: "Pump available", value: "Monoblock / Coupled." },
        ],
      },
    ],
    gallery: [{ src: `${P}s-s_configural_pump.webp`, alt: "S.S. centrifugal pump" }],
  },

  "vacuum-dryer": {
    overview: ["Suitable to Dry Met material loaded in trays."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "Drying under vacuum condition to avoid oxidation.",
          "Each tray having bottom heated radiator by circulating heated fluid like water/oil.",
          "Easy to operate & clean.",
        ],
      },
      {
        kind: "specs",
        title: "Technical Specifications",
        rows: [{ label: "Capacity", value: "6 Trays to 96 Trays (Each tray of 800x400x30 mm size)" }],
      },
    ],
    gallery: [{ src: `${P}vaccum-dryer-1.webp`, alt: "Vacuum dryer with tray chamber" }],
  },

  "continuous-conveyor-dryer": {
    overview: ["Suitable to dry wet material loaded on Tray Conveyor."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "Drying through Hot air circulation.",
          "Compartmental cubical insulated body with conveyor path.",
          "Conveyor speed variable.",
          "Heating through Steam / Thermic Fluid / Hot Air Generator / Electrical.",
          "Temperature controlling system.",
          "Centrifugal Blowers with motor.",
          "Fresh Air inlet & Moisture air exhaust valves.",
          "Automatic periodical exhaust valve opening system. (Optional)",
          "Motor with double reduction gear box with chain & sprocket drive.",
        ],
      },
      {
        kind: "specs",
        title: "Technical Specifications",
        rows: [
          { label: "Temperature", value: "Up to 100 °C" },
          { label: "Contact Parts", value: "S. S. 304Q. (S. S. 316Q Optional)" },
          { label: "Each compartment capacity", value: "To dry 50 Kgs. / Hrs. (Initial moisture about 12 %)" },
          { label: "Standard Size", value: "3 Compartments to 5 Compartments." },
        ],
      },
    ],
    gallery: [{ src: `${P}conveyor-dryer.webp`, alt: "Continuous conveyor dryer" }],
  },

  "tray-dryer": { sections: [], gallery: [] },

  "bottle-pouch-filling-machine": {
    sections: [
      {
        kind: "specs",
        title: "Features",
        rows: [
          { label: "Capacity", value: "50 gm to 500 gm. & 500 gm to 1,000 gm." },
          { label: "MOC", value: "S.S. 316 q." },
          { label: "Operation", value: "Pneumatically operated cylinder type with photo sensing device." },
          { label: "Hopper", value: "25 Ltr. Capacity, 40 Ltr. Capacity." },
        ],
      },
    ],
    gallery: [{ src: `${P}bottle_pouch.webp`, alt: "Bottle pouch filling machine" }],
  },

  "fruits-vegetable-cutting-machine": { sections: [], gallery: [] },

  "chatni-cooking-kettle": {
    sections: [
      {
        kind: "specs",
        title: "Features",
        rows: [
          { label: "Capacity", value: "200 ltr. To 1,000 ltr." },
          { label: "MOC", value: "S.S. 316 q." },
          { label: "Jacket", value: "180 ltr." },
          { label: "Structure", value: "S.S. 316 q." },
          { label: "Out let", value: "Tilting mechanism." },
          { label: "Size", value: "200 Ltrs. to 1000 Ltrs." },
          { label: "Optional", value: "Stirrer with scraper blade." },
        ],
      },
    ],
    gallery: [{ src: `${P}chatni-cooking.webp`, alt: "Chatni cooking kettle with tilting mechanism" }],
  },

  "pineapple-skin-remover": {
    sections: [
      {
        kind: "specs",
        title: "Features",
        rows: [
          { label: "M.O.C.", value: "Stainless Steel, Structure." },
          { label: "Blade", value: "Special grade Stainless Steel." },
          { label: "Base", value: "Food grade plastics." },
          { label: "Operation", value: "Manual." },
          { label: "Production", value: "About 80 Pcs. Per Hour. (depends on operator skills)" },
          { label: "Mounting", value: "Table Top. (without table)" },
        ],
      },
    ],
    gallery: [{ src: `${P}pineaple-skin-remover.webp`, alt: "Pineapple skin remover" }],
  },

  "cont-fruit-veg-washer": {
    overview: ["The machine consists of:"],
    sections: [
      {
        kind: "specs",
        title: "a) Preparation Table",
        rows: [
          { label: "Purpose", value: "For Primary cleaning and ends cutting." },
          { label: "M.O.C.", value: "S.S. 316" },
          { label: "Structure", value: "S.S. 316 with 4 No. wheels." },
          { label: "Sink", value: "1 No. with drain." },
          { label: "Size", value: "4 ft x 2 ½ ft." },
        ],
      },
      {
        kind: "specs",
        title: "b) Feed Conveyor",
        rows: [
          { label: "Belt", value: "Sandwich Belt." },
          { label: "Structure", value: "S.S. 316 q. with 4 No. wheels." },
          { label: "Feed Hopper", value: "S.S. 316 q. at inlet side." },
          { label: "Belt tightening", value: "Feeding side" },
          { label: "Drive", value: "Geared Motor at Delivery side." },
        ],
      },
      {
        kind: "specs",
        title: "c) Wash Bath",
        rows: [
          { label: "MOC", value: "S.S. 316 q." },
          { label: "Capacity", value: "200 ltr., 400 ltr., 600 ltr., wash Tank." },
          { label: "Self", value: "Ht. Adjustable Perforated" },
          { label: "Connection", value: "Pump water inlet, Drain water outlet over flow outlet. Pressurized air inlet." },
        ],
      },
      {
        kind: "specs",
        title: "d) Pump",
        intro: "S.S. 316 q. Hygiene pump with motor & Flow control value.",
        rows: [
          { label: "Filter", value: "S.S. 316 q. sieve filter basket." },
          { label: "Water collection", value: "S.S. 316 tank." },
          {
            label: "Control valves",
            value: "For water inlet to wash bath from pump for. For water correction Tank. For Drain. For Air line.",
          },
        ],
      },
      {
        kind: "specs",
        title: "e) Pneumatics",
        intro: "Pressure Regulating valve, Filter, gauge.",
        rows: [
          {
            label: "Water Separate",
            value: "S.S. Perforated conveying sheet with water collector tank. It will be attached to a wash bath.",
          },
          { label: "MOC", value: "S.S. 316 q." },
          { label: "Electrics", value: "Control panel board." },
        ],
      },
    ],
    gallery: [
      { src: `${P}cont-fruit-vegetable-washer-1.webp`, alt: "Continuous fruit and vegetable washer" },
      { src: `${P}cont-fruit-vegetable-washer.webp`, alt: "Continuous fruit and vegetable washer with feed conveyor" },
    ],
  },

  "materials-packing-conveyers": {
    overview: ["Belt Conveyor suitable to convey material / for packaging line."],
    sections: [
      {
        kind: "list",
        title: "The Machine Consists Of",
        items: [
          "Belt material Nylon Sandwich / Rubber / Cotton.",
          "Belt width and length as per customer’s requirements.",
          "Drive; motor Gear box chain & Sprockets.",
          "Heavy Duty driving and driven rollers.",
          "Belt tightening arrangement.",
          "Inter mediate guide rollers with bearings.",
          "Metal bottom below Belt.",
          "In case of packing convey line both side laminated S.S. work table near Belt.",
          "In case of material conveyer can be slant or horizontal as required.",
        ],
      },
      {
        kind: "specs",
        title: "Technical Specifications",
        rows: [{ label: "Standard Size", value: "1 feet width Belt, 1.5 feet width Belt, 2 feet width Belt." }],
      },
    ],
    gallery: [{ src: `${P}material_converyours_packag.webp`, alt: "Materials and packing conveyer belt line" }],
  },

  "walk-in-cold-room": {
    overview: ["The machine consists of:"],
    sections: [
      {
        kind: "specs",
        title: "Cold Room",
        rows: [
          { label: "Cold room size", value: "From 200 CFT to 2200 CFT." },
          { label: "Temperature", value: "+ 5 °C to 8 °C & 8 °C to – 24 °C" },
          { label: "Refregeration", value: "Of suitable watts." },
          { label: "Insulation", value: "PUF 60mm thick & 120 mm thick." },
        ],
      },
      {
        kind: "specs",
        title: "PUF Panel Specifications",
        rows: [
          { label: "PUF insulation core thichness", value: "60mm / 120 mm" },
          { label: "PUF insulation density", value: "38-40 Kgs./M3" },
          { label: "Outer skin of the panels", value: "0.6mm G.1 Colour coated sheets." },
          { label: "Inner skin of the panels", value: "0.6mm G.1 Colour coated sheets." },
          { label: "Jointing (panel to panel)", value: "Cam lock." },
          { label: "Sealing", value: "Silicon sealent by pressure gun." },
          {
            label: "Flooring",
            value: "PUF slabs with damp proofing and water proofing Marine Plywood and Top having Chequard Alumin sheet.",
          },
        ],
      },
      {
        kind: "specs",
        title: "Technical Specification",
        rows: [
          { label: "Refrigeration Unit", value: "Mono block / Split." },
          { label: "Gas", value: "R – 22, 310, R – 404." },
          { label: "Compressor", value: "Hermetic / Semi open / Open / Without." },
          { label: "Evaporating coil", value: "Aluminum fin copper tube with built in Defrost heater." },
          { label: "Condenser coil", value: "Aluminum fin copper tube." },
          {
            label: "Temperature Controller",
            value: "Microprocessor base electronic controller with Temp. and defrost functions cum indicator.",
          },
        ],
      },
    ],
    gallery: [{ src: `${P}cold_room.webp`, alt: "Walk in cold room with PUF panels" }],
  },

  "continues-rotary-dryer": {
    overview: ["Economical process. Continuous Process."],
    sections: [
      {
        kind: "list",
        title: "Features",
        items: [
          "Heating Direct or Indirect.",
          "Direct Heating by LPGas, Natural Gas, CN Gas.",
          "Rapid moisture evaporation.",
          "Incase of Gas heating – Burner control Automatic.",
          "Easy to operate.",
          "Negligible maintenance.",
          "Low Electric power & Fuel consumption.",
          "Electric control panel with VFD, Temperature Controller, Temperature Indicator, PLC optional.",
          "M.O.C S.S.316/304 contact parts ORM.s.",
          "Insulated to prevent heat losses.",
        ],
      },
    ],
    gallery: [{ src: `${P}rotary-dryer.webp`, alt: "Continues rotary dryer" }],
  },
};

export function getProductDetail(slug: string): ProductDetail | undefined {
  return productDetails[slug];
}
