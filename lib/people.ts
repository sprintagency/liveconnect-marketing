/** Sample directory data (fictional). One person per portrait, no repeats. */
export type Person = {
  face: string;
  name: string;
  role: string;
  company: string;
  industry: string;
};

export const people: Person[] = [
  { face: "/assets/face-1.png", name: "Maya Thompson", role: "VP Marketing", company: "Talbot Media", industry: "Marketing" },
  { face: "/assets/face-9.png", name: "Kevin Park", role: "Investment Partner", company: "Caldwell Partners", industry: "Finance" },
  { face: "/assets/face-3.png", name: "Aiko Tanaka", role: "Head of Product", company: "Harlow Software", industry: "Technology" },
  { face: "/assets/face-6.png", name: "Marcus Bell", role: "Sales Director", company: "Ellison Health", industry: "Healthcare" },
  { face: "/assets/face-5.png", name: "Susan Whitfield", role: "Board Advisor", company: "Whitfield Partners", industry: "Finance" },
  { face: "/assets/face-4.png", name: "Carlos Mendez", role: "Founder & CEO", company: "Cedar & Co.", industry: "Real Estate" },
  { face: "/assets/face-7.png", name: "Priya Nair", role: "Operations Lead", company: "Ridgeway Freight", industry: "Logistics" },
  { face: "/assets/face-8.png", name: "Omar Haddad", role: "Creative Director", company: "Marsh Creative", industry: "Marketing" },
  { face: "/assets/face-2.png", name: "David Cole", role: "Managing Director", company: "Continental Capital", industry: "Finance" },
];

/** Headcount used in every product mock, so the story stays consistent. */
export const ROOM_COUNT = 238;

export const eventTypes: string[] = [
  "Galas & fundraisers", "Founder meetups", "Investor days", "Alumni reunions",
  "Networking breakfasts", "Product launches", "Award ceremonies",
  "Career fairs", "Community meetups",
];

export const cities: string[] = [
  "Dallas", "Austin", "Houston", "Nashville", "Denver",
  "Atlanta", "Phoenix", "Charlotte", "Chicago",
];
