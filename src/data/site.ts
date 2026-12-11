const role = "Senior AI Engineer";

export const site = {
  name: "Enes Demirağ",
  role,
  title: `Enes Demirağ — ${role}`,
  description: "I'm a freelance AI engineer based in Istanbul. I build AI systems for clients and develop my own products.",
  email: "ensdmrg@gmail.com",
  calendar: "https://cal.com/enesdemirag/meet",
  location: "Istanbul, Türkiye",
  resume: "/documents/enesdemirag-resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/enesdemirag", icon: "/images/social-github.svg" },
    { label: "X", href: "https://x.com/ensdmrg", icon: "/images/social-x.svg" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/enesdemirag", icon: "/images/social-linkedin.svg" },
    { label: "YouTube", href: "https://www.youtube.com/@enes-demirag", icon: "/images/social-youtube.svg" },
    { label: "dedicode", href: "https://dedicode.enesdemirag.com", icon: "/images/social-dedicode.svg" },
  ],
} as const;
