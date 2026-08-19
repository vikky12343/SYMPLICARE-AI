export interface TeamMember {
  id: string;
  name: string;
  /** Omitted when the person's title has not been supplied. */
  role?: string;
  /** Omitted when no bio has been supplied. */
  bio?: string;
  /** The original photo as supplied, used at full size on the About page cards. */
  photoUrl: string;
  /**
   * Square, face-normalised crop of the same photo, used for the small circular avatars
   * in the homepage strip. The originals are framed very differently (seated waist-up,
   * standing half-body, passport headshot), which reads as misalignment once they are
   * shrunk into a row of circles; scripts/generate-team-avatars.py crops each around the
   * face so every head lands at the same size and height. Add a new person's face metrics
   * there, re-run it, and point this at the output.
   */
  avatarUrl: string;
  /** Years of experience. Only set where the figure is known — the badge is hidden otherwise. */
  yearsExp?: number;
  expertiseAreas: string[];
  linkedinUrl: string;
}

/** Ordered by seniority: CEO, board-level director, C-suite, department heads, then leads. */
export const teamData: TeamMember[] = [
  {
    id: "founder",
    name: "Aman Sharma",
    role: "Founder & CEO",
    bio: "Building the future of connected healthcare through responsible AI and human-centred innovation.",
    photoUrl: "/images/team/aman-sharma.jpg",
    avatarUrl: "/images/team/aman-sharma-avatar.jpg",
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
    id: "director",
    name: "Dr. Joe Datt",
    role: "Director & Clinical Advisor",
    bio: "Consultant Paediatrician and Neonatologist across NHS practice and pharmaceutical research, providing the clinical, regulatory, and business leadership behind compliant AI.",
    photoUrl: "/images/team/joe-datt.png",
    avatarUrl: "/images/team/joe-datt-avatar.jpg",
    yearsExp: 20,
    expertiseAreas: [
      "Clinical Strategy",
      "Clinical Governance",
      "Medical Innovation",
      "Regulatory Affairs",
      "Business Strategy",
    ],
    linkedinUrl: "https://www.linkedin.com/in/dr-joe-d-a5559654/",
  },
  {
    id: "cto",
    name: "Vikky Kumar",
    role: "Chief Technology Officer",
    bio: "Building scalable AI-powered healthcare solutions with expertise in full-stack development, cloud architecture, and AI & ML.",
    photoUrl: "/images/team/vikky-kumar.jpg",
    avatarUrl: "/images/team/vikky-kumar-avatar.jpg",
    expertiseAreas: ["AI Solutions", "Full-Stack", "Cloud & DevOps", "Architecture", "Tech Strategy"],
    linkedinUrl: "https://www.linkedin.com/in/vikky-kumar-16b44a164/",
  },
  {
    id: "devraj",
    name: "Dr. Devraj Bikash Das",
    role: "Head of Research and Innovation",
    bio: "Driving research at the intersection of public health, policy, and AI, translating evidence and data into smarter, preventive approaches to healthcare.",
    photoUrl: "/images/team/devraj-bikash-das.jpg",
    avatarUrl: "/images/team/devraj-bikash-das-avatar.jpg",
    expertiseAreas: [
      "Public Health",
      "Research",
      "Health Policy",
      "AI & Innovation",
      "Data Analytics",
    ],
    linkedinUrl: "https://www.linkedin.com/in/dr-devraj-bikash-das-246718211/",
  },
  {
    id: "operations",
    name: "Marriel Johnson",
    role: "Head of Operations",
    bio: "Healthcare project and programme strategist specialising in operational excellence, product strategy, and strategic partnerships that accelerate healthcare innovation.",
    photoUrl: "/images/team/marriel-johnson.jpg",
    avatarUrl: "/images/team/marriel-johnson-avatar.jpg",
    expertiseAreas: ["Operations", "Strategy", "Partnerships", "HealthTech"],
    linkedinUrl: "https://www.linkedin.com/in/marriel-johnson/",
  },
  {
    id: "lead-engineer",
    name: "Sudhanshu Pandey",
    role: "Lead Software Engineer",
    bio: "Building scalable web and mobile platforms with expertise in full-stack development, architecture, and cloud solutions.",
    photoUrl: "/images/team/sudhanshu-pandey.jpg",
    avatarUrl: "/images/team/sudhanshu-pandey-avatar.jpg",
    expertiseAreas: ["Full-Stack", "React & Node.js", "Mobile Apps", "Cloud & DevOps"],
    linkedinUrl: "https://www.linkedin.com/in/psudhanshu7/",
  },
];
