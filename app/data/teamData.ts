export interface TeamMember {
  id: string;
  name: string;
  /** Omitted when the person's title has not been supplied. */
  role?: string;
  /** Omitted when no bio has been supplied. */
  bio?: string;
  photoUrl: string;
  /** Years of experience. Only set where the figure is known — the badge is hidden otherwise. */
  yearsExp?: number;
  expertiseAreas: string[];
  linkedinUrl: string;
}

export const teamData: TeamMember[] = [
  {
    id: "founder",
    name: "Aman Sharma",
    role: "Founder & CEO",
    bio: "Building the future of connected healthcare through responsible AI and human-centred innovation.",
    photoUrl: "/images/team/aman-sharma.jpg",
    expertiseAreas: [
      "Healthcare Technology",
      "Strategy",
      "Product Vision",
      "Healthcare Innovation",
      "Business Development",
    ],
    linkedinUrl: "https://www.linkedin.com/in/aman-s-b225bb155/",
  },
  {
    id: "operations",
    name: "Marriel Johnson",
    role: "Head of Operations",
    bio: "Healthcare project and programme strategist specialising in operational excellence, product strategy, and strategic partnerships that accelerate healthcare innovation.",
    photoUrl: "/images/team/marriel-johnson.jpg",
    expertiseAreas: ["Operations", "Strategy", "Partnerships", "HealthTech"],
    linkedinUrl: "https://www.linkedin.com/in/marriel-johnson/",
  },
  {
    // Role, bio, and expertise areas were not provided in the source document.
    id: "devraj",
    name: "Dr. Devraj Bikash Das",
    photoUrl: "/images/team/devraj-bikash-das.jpg",
    expertiseAreas: [],
    linkedinUrl: "https://www.linkedin.com/in/dr-devraj-bikash-das-246718211/",
  },
  {
    id: "cto",
    name: "Vikky Kumar",
    role: "Chief Technology Officer",
    bio: "Building scalable AI-powered healthcare solutions with expertise in full-stack development, cloud architecture, and AI & ML.",
    photoUrl: "/images/team/vikky-kumar.jpg",
    expertiseAreas: ["AI Solutions", "Full-Stack", "Cloud & DevOps", "Architecture", "Tech Strategy"],
    linkedinUrl: "https://www.linkedin.com/in/vikky-kumar-16b44a164/",
  },
  {
    id: "lead-engineer",
    name: "Sudhanshu Pandey",
    role: "Lead Software Engineer",
    bio: "Building scalable web and mobile platforms with expertise in full-stack development, architecture, and cloud solutions.",
    photoUrl: "/images/team/sudhanshu-pandey.jpg",
    expertiseAreas: ["Full-Stack", "React & Node.js", "Mobile Apps", "Cloud & DevOps"],
    linkedinUrl: "https://www.linkedin.com/in/psudhanshu7/",
  },
];
