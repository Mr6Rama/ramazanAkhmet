export type NavigationLink = { label: string; href: string; external?: boolean };

export const person = {
  name: "Ramazan Akhmet",
  location: "Kazakhstan",
  email: "ramazan2909.com@gmail.com",
  github: "https://github.com/Mr6Rama",
  linkedin: "https://www.linkedin.com/in/ramazan-a-97a686334/",
  description: "Product builder and founder from Kazakhstan, working across AI, engineering, and technology communities.",
};

export const indexGroups: readonly (readonly NavigationLink[])[] = [
  [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Lab", href: "/lab" },
    { label: "Now", href: "/now" },
    { label: "Recognition", href: "/recognition" },
    { label: "Résumé", href: "/resume" },
  ],
  [
    { label: "GitHub", href: person.github, external: true },
    { label: "LinkedIn", href: person.linkedin, external: true },
    { label: "Email", href: "mailto:" + person.email, external: true },
  ],
];

export type Project = {
  slug: string;
  title: string;
  category: "work" | "lab";
  role: string;
  period: string;
  summary: string;
  details: string[];
  contribution: string[];
  recognition?: string[];
  links?: NavigationLink[];
};

export const projects: Project[] = [
  {
    slug: "neuralese",
    title: "Neuralese",
    category: "work",
    role: "Co-founder & COO",
    period: "2026 — Present",
    summary: "A visual, no-code platform for learning artificial intelligence by building and testing neural networks.",
    details: [
      "Students assemble datasets, design neural networks layer by layer, train models, and test their performance in a visual environment.",
      "The project explores how hands-on experimentation can make machine learning more accessible, including offline learning for schools with unreliable internet access.",
    ],
    contribution: [
      "Co-founded the project and lead operations, go-to-market strategy, and school partnerships.",
      "Work with the engineering team on translating educational needs into product decisions.",
    ],
    recognition: [
      "Gold Medal — InfoMatrix AI Project Competition",
      "Regeneron ISEF Special Award",
      "Gold Medal — Republican Science & Engineering Project Competition",
    ],
  },
  {
    slug: "society",
    title: "Society Association",
    category: "work",
    role: "Founder & CEO",
    period: "2025 — Present",
    summary: "A student-led innovation community connecting young people with entrepreneurship, technology, and project-based learning.",
    details: [
      "Society brings students together with founders, researchers, investors, and technology organizations through events and collaborative projects.",
      "The initiative has organized events including the Astana Innovation Forum, a FIRST robotics scrimmage, and GenerativeX.",
    ],
    contribution: [
      "Founded the organization and lead strategy, partnerships, and cross-functional team operations.",
      "Built relationships with ecosystem organizations and helped coordinate large-scale innovation events.",
    ],
    links: [
      { label: "Society on Instagram", href: "https://www.instagram.com/society.association/", external: true },
      { label: "Astana Innovation Forum", href: "https://www.instagram.com/astanainnovationforum/", external: true },
    ],
  },
  {
    slug: "korso",
    title: "KORSO",
    category: "work",
    role: "Co-founder & Head of Strategy",
    period: "2024 — 2025",
    summary: "An autonomous drone platform concept for sustainable agriculture and pasture monitoring.",
    details: [
      "The project combined drone systems, computer vision, GPS tracking, and vegetation analysis to investigate livestock and pasture conditions.",
      "The team conducted field research with farmers and livestock owners and tested prototypes on farms.",
    ],
    contribution: [
      "Worked on product strategy, customer development, market research, and commercial planning.",
      "Helped align the technical concept with the practical needs of farmers.",
    ],
    recognition: [
      "Third place — Fibonacci International Olympiad",
      "First place — PRO.NRG.FEST ML Challenge",
    ],
  },
  {
    slug: "autonomous-boat",
    title: "Autonomous Waste-Collection Boat",
    category: "lab",
    role: "Robotics team member",
    period: "2024 — 2025",
    summary: "A robotics prototype exploring autonomous collection of floating waste.",
    details: [
      "The concept combines a physical boat platform with computer vision and autonomous navigation to detect floating waste.",
      "Developed as part of a collaborative robotics project at Fizmat Robotics.",
    ],
    contribution: [
      "Worked on team-based prototyping and technical development.",
    ],
    links: [
      { label: "Fizmat Robotics", href: "https://www.instagram.com/fizmat.robotics.fll/", external: true },
    ],
  },
  {
    slug: "skylink",
    title: "Skylink Control CubeSat",
    category: "lab",
    role: "Team project",
    period: "2025",
    summary: "A satellite system concept exploring uninterrupted connectivity for drones.",
    details: [
      "The concept investigates lightweight satellite communication infrastructure for use cases where local network access is limited.",
      "The design used a lightweight nylon-carbon body and explored a dedicated data-transfer protocol.",
    ],
    contribution: [
      "Contributed to the team project exploring satellite-enabled drone connectivity.",
    ],
    recognition: [
      "First place — Kazrockets Satellite Design Tournament",
      "First place — World Space Olympiad: Investors",
    ],
  },
];

export const recognition = [
  { title: "Regeneron ISEF Special Award", context: "Neuralese" },
  { title: "InfoMatrix — Gold Medal", context: "Neuralese" },
  { title: "Republican Science & Engineering Project Competition — Gold Medal", context: "Neuralese" },
  { title: "Kazrockets Satellite Design Tournament — First Place", context: "Skylink Control CubeSat" },
  { title: "Fibonacci International Olympiad — Third Place", context: "KORSO" },
  { title: "PRO.NRG.FEST ML Challenge — First Place", context: "KORSO" },
  { title: "FIRST LEGO League Central Asia — Perseverance Award", context: "Robotics" },
  { title: "Pride of the National School of Physics & Mathematics", context: "School recognition" },
];
