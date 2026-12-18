import en from "../locales/en.json" with { type: "json" };

export const origin = "https://www.olympicparkpharmacy.ca";
export const servicePages = {
  "/services/prescription-transfer": "TransferPage",
  "/services/prescription-delivery": "DeliveryPage",
  "/services/travel-vaccines": "TravelPage",
  "/services/flu-shots": "FluShotPage",
  "/services/rsv-vaccine": "RsvPage",
  "/services/shingles-vaccine": "ShinglesPage",
  "/services/compounding": "CompoundingPage",
  "/services/blister-packs": "BlisterPage",
};

export const pages = {
  "/": {
    title: "Pharmacy in Calgary | Olympic Park Community Pharmacy",
    description: "Pharmacy in Calgary near Canada Olympic Park, open 7 days. Prescriptions, blister packs, travel vaccines, and free same-day delivery in Calgary and Airdrie.",
  },
  "/about": {
    title: "About Us | Olympic Park Community Pharmacy, Calgary",
    description: "Who we are at Olympic Park Community Pharmacy: a community pharmacy near Canada Olympic Park in Calgary, focused on personal care for local families.",
  },
  "/team": {
    title: "Our Team | Olympic Park Community Pharmacy, Calgary",
    description: "Meet the people behind the counter at Olympic Park Community Pharmacy in Calgary: your pharmacist, pharmacy technician and pharmacy assistant.",
  },
  "/services": {
    title: "Pharmacy Services Calgary | Olympic Park Community Pharmacy",
    description: "Prescriptions, blister packs, free same-day delivery, travel vaccines, medication reviews and compounding, arranged and delivered, from our Calgary pharmacy.",
  },
  "/contact": {
    title: "Contact Us | Olympic Park Community Pharmacy, Calgary",
    description: "Contact Olympic Park Community Pharmacy at 30 Canada Olympic Common SW, Calgary. Call (403) 900-5553 or send us a message. Open 7 days a week.",
  },
  "/complaint": {
    title: "Make a Complaint | Olympic Park Community Pharmacy",
    description: "Share a concern about our services, staff or your patient experience at Olympic Park Community Pharmacy in Calgary, using the complaint form on this page.",
  },
  "/license": {
    title: "Pharmacy Licence | Olympic Park Community Pharmacy",
    description: "Licence and regulatory details for Olympic Park Community Pharmacy in Calgary, licensed by the Alberta College of Pharmacy, with a link to verify it.",
  },
  "/careers": {
    title: "Careers | Olympic Park Community Pharmacy, Calgary",
    description: "Work at Olympic Park Community Pharmacy in Calgary. See our current openings for pharmacy professionals and apply online through our application form.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Olympic Park Community Pharmacy, Calgary",
    description: "How Olympic Park Community Pharmacy in Calgary collects, uses and protects your personal and health information when you use our pharmacy and website.",
  },
  ...Object.fromEntries(Object.entries(servicePages).map(([path, key]) => [
    path, { title: en[key].metaTitle, description: en[key].metaDescription },
  ])),
};

export const thankYou = {
  title: "Thank you | Olympic Park Community Pharmacy",
  description: "Learn more about Olympic Park Community Pharmacy, our mission, location, and commitment to quality healthcare.",
};
export const notFound = {
  title: "404 | Olympic Park Community Pharmacy",
  description: "Trusted pharmacy care, prescription services, and healthcare support in Calgary.",
};

const hours = (dayOfWeek, opens, closes) => ({
  "@type": "OpeningHoursSpecification", dayOfWeek, opens, closes,
});

export const pharmacy = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  "@id": origin + "/#pharmacy",
  name: "Olympic Park Community Pharmacy",
  url: origin + "/",
  telephone: "+1-403-900-5553",
  email: "info@olympicparkpharmacy.ca",
  sameAs: ["https://www.instagram.com/olympicparkpharmacy/"],
  logo: origin + "/logo.webp",
  address: {
    "@type": "PostalAddress",
    streetAddress: "30 Canada Olympic Common SW",
    addressLocality: "Calgary",
    addressRegion: "AB",
    postalCode: "T3H 6K4",
    addressCountry: "CA",
  },
  openingHoursSpecification: [
    hours(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "09:00", "19:00"),
    hours(["Saturday"], "10:00", "16:00"),
    hours(["Sunday"], "10:00", "14:00"),
  ],
};

export function serviceSchemas(copy, page) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: copy.title,
      provider: { "@id": pharmacy["@id"] },
      areaServed: (["TravelPage", "FluShotPage", "RsvPage", "ShinglesPage"].includes(page) ? ["Calgary"] : ["Calgary", "Airdrie"]).map(name => ({ "@type": "City", name })),
      ...(page === "DeliveryPage" && { offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" } }),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faqs.map(({ q, a }) => ({
        "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
}

export const servicesCollection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: origin + "/services",
  name: pages["/services"].title,
  publisher: { "@id": pharmacy["@id"] },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: en.HomePage.services.services.filter(service => service.link)
      .map((service, index) => ({
        "@type": "ListItem", position: index + 1, name: service.title, url: origin + service.link,
      })),
  },
};
