/** The catalogue. Each entry is one exhibit; its number is its position in this list. */
export type Category = "Natural" | "Historical" | "Religious";

export interface Exhibit {
  slug: string;
  name: string;
  location: string;
  category: Category;
  period: string; // when it was formed, built or founded
  caption: string; // short museum-label text
  description: string;
  facts: string[];
  visiting: string;
  contact: string;
  image: string;
}

export const categories: Category[] = ["Natural", "Historical", "Religious"];

export const exhibits: Exhibit[] = [
  {
    slug: "hundred-islands",
    name: "Hundred Islands National Park",
    location: "Lucap, Alaminos City",
    category: "Natural",
    period: "Declared a national park in 1940",
    caption: "A scattered archipelago of 124 limestone islands in the Lingayen Gulf.",
    description:
      "Shaped over thousands of years from ancient coral reefs, the 124 islands (counted at high tide) rise from the Lingayen Gulf off Alaminos. The area became the Philippines' first national park in 1940. Boats leave from Lucap Wharf for the most visited islands: Governor's, Quezon and Children's Island.",
    facts: ["124 islands at high tide", "Former coral reefs lifted above the sea", "Island hopping, snorkeling, kayaking"],
    visiting: "Dry season, November to May. Book a boat at Lucap Wharf.",
    contact: "Hundred Islands National Park office, Lucap Wharf",
    image: "/images/hundred-islands.webp",
  },
  {
    slug: "lingayen-gulf-landing",
    name: "Lingayen Gulf Landing Beach",
    location: "Lingayen Beach, Lingayen",
    category: "Historical",
    period: "9 January 1945",
    caption: "Where Allied forces came ashore to retake Luzon in the Second World War.",
    description:
      "On 9 January 1945, American and Filipino forces landed on the beaches of Lingayen Gulf at the start of the campaign to free Luzon. Landing ships ran onto the sand to unload troops and supplies. Today the beach beside the Capitol Complex is a quiet public shore, and the nearby Veterans Memorial Park remembers the landing.",
    facts: ["Start of the Luzon campaign", "Landing ships unloaded on the sand", "Next to the Capitol Complex"],
    visiting: "Late afternoon, for the sunset over the gulf.",
    contact: "Lingayen Municipal Tourism Office",
    image: "/images/lingayen-gulf-landing.webp",
  },
  {
    slug: "binmaley-church",
    name: "Binmaley Church",
    location: "Poblacion, Binmaley",
    category: "Religious",
    period: "Spanish colonial period",
    caption: "A white church front beside an old, weathered brick bell tower.",
    description:
      "The parish church of Our Lady of Purification stands at the centre of Binmaley. Its bright white facade was restored in recent years, while the tall brick bell tower beside it still shows its age. The churchyard is lined with statues of saints.",
    facts: ["Weathered brick bell tower", "Restored white facade", "Statues along the churchyard fence"],
    visiting: "Weekday mornings, outside Mass times.",
    contact: "Binmaley Municipal Tourism Office",
    image: "/images/binmaley-church.webp",
  },
  {
    slug: "manaoag-basilica",
    name: "Minor Basilica of Our Lady of Manaoag",
    location: "Poblacion, Manaoag",
    category: "Religious",
    period: "Marian devotion since the Spanish period",
    caption: "A pilgrimage church honouring Our Lady of the Rosary of Manaoag.",
    description:
      "The basilica keeps a centuries-old image of Our Lady of the Rosary, brought by Spanish missionaries. It is one of the most visited pilgrimage sites in the Philippines, with crowds of devotees during Holy Week and on weekends.",
    facts: ["Pilgrimage church", "Centuries-old Marian image", "Museum of devotional objects"],
    visiting: "Weekdays are calmer than weekends.",
    contact: "Basilica parish office, Manaoag",
    image: "/images/manaoag-basilica.webp",
  },
  {
    slug: "provincial-capitol",
    name: "Pangasinan Provincial Capitol",
    location: "Capitol Complex, Lingayen",
    category: "Historical",
    period: "Completed in 1918",
    caption: "The seat of the provincial government, in neoclassical style.",
    description:
      "Completed in 1918, the capitol is a neoclassical building of tall columns and a wide portico. It was heavily damaged in World War II and later restored. Its grounds open onto Lingayen Beach and host many provincial events.",
    facts: ["Neoclassical architecture", "Restored after World War II", "Grounds face Lingayen Beach"],
    visiting: "Evening, when the facade is lit.",
    contact: "Provincial Tourism and Cultural Affairs Office, Lingayen",
    image: "/images/provincial-capitol.webp",
  },
  {
    slug: "veterans-memorial",
    name: "Veterans Memorial Park",
    location: "Capitol Complex, Lingayen",
    category: "Historical",
    period: "Marks the landing of January 1945",
    caption: "A park honouring the veterans of the 1945 Lingayen Gulf landing.",
    description:
      "In January 1945, Allied forces landed on the shores of Lingayen Gulf to begin the liberation of Luzon. Veterans Memorial Park in Lingayen remembers the soldiers and civilians of that campaign, with markers and displays of the period.",
    facts: ["World War II site", "Memorial park by the beach", "Near the Provincial Capitol"],
    visiting: "Combine with a visit to the capitol grounds.",
    contact: "Provincial Tourism and Cultural Affairs Office, Lingayen",
    image: "/images/veterans-memorial.webp",
  },
  {
    slug: "patar-beach",
    name: "Patar White Beach",
    location: "Patar, Bolinao",
    category: "Natural",
    period: "Natural coastline",
    caption: "Fine white sand and clear water below the Bolinao lighthouse.",
    description:
      "Patar is Bolinao's best-known white-sand beach, a short ride from the Cape Bolinao Lighthouse. Small resorts line the shore, and the clear water is calm enough for swimming in the dry season.",
    facts: ["White-sand beach", "Near the Cape Bolinao Lighthouse", "Calm water in the dry season"],
    visiting: "March to May for calm seas.",
    contact: "Bolinao Municipal Tourism Office",
    image: "/images/patar-beach.webp",
  },
  {
    slug: "antong-falls",
    name: "Antong Falls",
    location: "Sison",
    category: "Natural",
    period: "Natural waterfall",
    caption: "A waterfall pouring through a rock opening into a cool green pool.",
    description:
      "In the upland town of Sison, Antong Falls drops through an opening in a rock wall into a clear, cold pool. A short trail leads to the falls, which locals visit to cool off during the hot months.",
    facts: ["Waterfall through a rock opening", "Cold, clear pool", "Short trail from the road"],
    visiting: "Dry season, when the trail is easier.",
    contact: "Sison Municipal Tourism Office",
    image: "/images/antong-falls.webp",
  },
  {
    slug: "bolinao-falls",
    name: "Bolinao Falls",
    location: "Samang Norte, Bolinao",
    category: "Natural",
    period: "Natural waterfalls",
    caption: "Turquoise falls and basins hidden in the Bolinao hills.",
    description:
      "Bolinao Falls is a series of falls with deep turquoise basins. The falls run strongest during the rainy season, while the dry months leave the basins calm and clear for swimming.",
    facts: ["Series of three falls", "Turquoise swimming basins", "Picnic cottages"],
    visiting: "Late rainy season for strong falls; summer for swimming.",
    contact: "Bolinao Municipal Tourism Office",
    image: "/images/bolinao-falls.webp",
  },
];

/** "No. 01", "No. 02"… — the catalogue number of an exhibit. */
export const catalogueNo = (slug: string) => `No. ${String(exhibits.findIndex((e) => e.slug === slug) + 1).padStart(2, "0")}`;
