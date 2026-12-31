export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  sectionId?: string;
}

export const navLinks: NavLinkItem[] = [
  { id: "home", label: "Home", href: "/#home", sectionId: "home" },
  { id: "about", label: "About", href: "/#about", sectionId: "about" },
  { id: "research", label: "Research", href: "/#research", sectionId: "research" },
  { id: "projects", label: "Projects", href: "/#projects", sectionId: "projects" },
  { id: "skills", label: "Skills", href: "/#skills", sectionId: "skills" },
  { id: "education", label: "Education", href: "/#education", sectionId: "education" },
  { id: "contact", label: "Contact", href: "/#contact", sectionId: "contact" },
];
